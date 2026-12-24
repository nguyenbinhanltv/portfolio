import type { PlaceName } from "../hall/buildings";
import { MAX_NODES } from "../hall/shaders";
import type { Heard } from "./heard";
export { silence } from "./heard";
import { beatOf, mixOf, noteOf, type Mix } from "./mix";
import { crackle, echoOf, hiss } from "./noise";
import { CHORD, ROOMS } from "./rooms";

/** Seconds between two looks at the hall. The ear does not need sixty a second, the sliders of a mixer neither. */
const LOOKS = 0.07;
/** Seconds a shape takes from the moment it fails until it hits the water. */
const FALLS = 0.35;
/** Light is faster than sound: seconds from the lightning to its thunder. */
const THUNDER = 0.55;

/** How loud each signal is on its own, set by measuring them, see docs/hall.md. */
const LEVEL = {
  note: 0.0095,
  hum: 0.006,
  water: 0.05,
  rain: 0.07,
  pour: 0.14,
  wind: 0.17,
  fire: 0.22,
  roar: 0.32,
  drop: 0.05,
  splash: 0.2,
  /** The note of a service on its way down, and when it is back. */
  call: 0.07,
  thunder: 0.62,
};

interface Voice {
  gain: GainNode;
  pan: StereoPannerNode;
  /** Two halves of one note. The space between them beats. */
  halves: [OscillatorNode, OscillatorNode];
}

/**
 * Everything that is heard, made on the spot: no file is loaded. It only listens to the hall, so it can be
 * left out. The graph runs in any audio context, also in one that writes to memory, for measuring.
 */
export class Sound {
  private readonly out: GainNode;
  private readonly under: BiquadFilterNode;
  /** What is heard straight from its source, and what goes to the walls first. */
  private readonly dry: GainNode;
  private readonly send: GainNode;
  private readonly tone: BiquadFilterNode;
  /** How close the lamps of the system are. */
  private readonly near: GainNode;
  private readonly voices: Voice[];
  private readonly glass: PeriodicWave;
  private readonly humming: { osc: OscillatorNode; gain: GainNode };
  private readonly water: GainNode;
  private readonly rain: GainNode;
  private readonly pour: GainNode;
  private readonly wind: { gain: GainNode; band: BiquadFilterNode };
  private readonly fire: GainNode;
  private readonly noise: AudioBuffer;
  private readonly echoes = new Map<PlaceName, AudioBuffer>();
  private echo: { place: PlaceName; gain: GainNode; node: ConvolverNode } | undefined;
  /** Where each slider stands. Only moves are sent on. */
  private readonly set = new Map<AudioParam, number>();
  private readonly mix = {} as Mix;
  private waits = 0;
  /** What was so when it last listened, to notice what happened since. */
  private was:
    { system: string | undefined; up: Float32Array; since: number; under: number } | undefined;

  constructor(
    private readonly ctx: BaseAudioContext,
    /** Decides when a drop falls. */
    private readonly random: () => number = Math.random,
  ) {
    const rate = ctx.sampleRate;
    // Two sounds at once must not hurt, whatever happens in the hall.
    const limiter = new DynamicsCompressorNode(ctx, {
      threshold: -14,
      knee: 8,
      ratio: 12,
      attack: 0.004,
      release: 0.25,
    });
    this.out = new GainNode(ctx, { gain: 0 });
    this.under = new BiquadFilterNode(ctx, { type: "lowpass", frequency: 18000, Q: 0.4 });
    this.dry = new GainNode(ctx);
    // The walls hear one sound and answer each ear in its own way. Two would cost twice as much.
    this.send = new GainNode(ctx, { gain: 0, channelCount: 1, channelCountMode: "explicit" });
    this.near = new GainNode(ctx);
    this.under.connect(this.out).connect(limiter).connect(ctx.destination);
    this.dry.connect(this.under);

    this.noise = this.buffer([hiss(rate * 5, 7), hiss(rate * 5, 8)]);
    const wash = new AudioBufferSourceNode(ctx, { buffer: this.noise, loop: true });
    wash.start();
    const layer = (filters: BiquadFilterOptions[], swell?: GainNode) => {
      const gain = new GainNode(ctx, { gain: 0 });
      let node: AudioNode = wash;
      for (const f of filters) node = node.connect(new BiquadFilterNode(ctx, f));
      if (swell) node = node.connect(swell);
      node.connect(gain);
      this.place(gain, 0.5);
      return gain;
    };
    this.water = layer(
      [
        { type: "bandpass", frequency: 380, Q: 0.6 },
        { type: "lowpass", frequency: 900 },
      ],
      this.swell(0.6, [0.13, 0.31]),
    );
    this.rain = layer([
      { type: "highpass", frequency: 1100 },
      { type: "lowpass", frequency: 6800, Q: 0.3 },
    ]);
    this.pour = layer([{ type: "bandpass", frequency: 340, Q: 0.45 }]);
    const band = new BiquadFilterNode(ctx, { type: "bandpass", frequency: 260, Q: 0.8 });
    const gain = new GainNode(ctx, { gain: 0 });
    wash
      .connect(band)
      .connect(this.swell(0.4, [0.09, 0.23]))
      .connect(gain);
    this.place(gain, 0.4);
    this.wind = { gain, band };

    const pops = new AudioBufferSourceNode(ctx, {
      buffer: this.buffer([crackle(7, rate, 11), crackle(7, rate, 12)]),
      loop: true,
    });
    pops.start();
    this.fire = new GainNode(ctx, { gain: 0 });
    pops.connect(new GainNode(ctx, { gain: LEVEL.fire })).connect(this.fire);
    wash
      .connect(new BiquadFilterNode(ctx, { type: "lowpass", frequency: 170 }))
      .connect(new GainNode(ctx, { gain: LEVEL.roar }))
      .connect(this.fire);
    this.place(this.fire, 0.5);

    // Mains hum, one octave up in most ears: 100 Hz and what a loose iron sheet adds to that.
    this.humming = {
      osc: new OscillatorNode(ctx, {
        periodicWave: this.wave([1, 0.6, 0.2, 0.28, 0.06, 0.1]),
        frequency: 100,
      }),
      gain: new GainNode(ctx, { gain: 0 }),
    };
    this.humming.osc.connect(this.humming.gain);
    this.humming.osc.start();
    this.place(this.humming.gain, 0.4);

    this.tone = new BiquadFilterNode(ctx, { type: "lowpass", frequency: 2600, Q: 0.3 });
    this.place(this.near, 0.6);
    this.tone.connect(this.near);
    // Small loudspeakers play nothing below 400 Hz. The ear fills in the ground from these overtones.
    this.glass = this.wave([1, 0.5, 0.42, 0.34, 0.24, 0.17, 0.12, 0.08]);
    const { glass } = this;
    this.voices = Array.from({ length: MAX_NODES }, () => {
      const gain = new GainNode(ctx, { gain: 0 });
      const pan = new StereoPannerNode(ctx);
      const half = () => new OscillatorNode(ctx, { periodicWave: glass, frequency: 98 });
      const halves: Voice["halves"] = [half(), half()];
      for (const osc of halves) {
        osc.connect(gain);
        osc.start();
      }
      gain.connect(pan).connect(this.tone);
      return { gain, pan, halves };
    });
  }

  /** Comes up or goes down, without a click. */
  fade(to: 0 | 1, seconds: number): void {
    const { gain } = this.out;
    const now = this.ctx.currentTime;
    gain.cancelScheduledValues(now);
    gain.setTargetAtTime(to, now, seconds / 4);
  }

  hear(heard: Heard, dt: number): void {
    this.waits -= dt;
    if (this.waits > 0) return;
    const passed = LOOKS - this.waits;
    this.waits = LOOKS;
    const { mix, voices } = this;
    const room = ROOMS[heard.place];
    mixOf(heard, mix);
    this.enter(heard.place);
    this.notice(heard);
    this.slide(this.under.frequency, mix.through, 0.05);
    this.slide(this.near.gain, mix.near, 0.3);
    this.slide(this.water.gain, mix.water * LEVEL.water, 0.4);
    this.slide(this.rain.gain, mix.rain * LEVEL.rain, 0.3);
    this.slide(this.pour.gain, mix.pour * LEVEL.pour, 0.3);
    this.slide(this.wind.gain.gain, mix.wind * LEVEL.wind, 0.18);
    this.slide(this.wind.band.frequency, mix.gust, 0.18);
    this.slide(this.humming.gain.gain, mix.hum * LEVEL.hum, 0.25);
    this.slide(this.humming.osc.frequency, 100 * mix.pitch, 0.2);
    this.slide(this.fire.gain, mix.fire, 0.5);
    voices.forEach(({ gain, pan, halves }, i) => {
      const note = room.root * CHORD[i % CHORD.length]! * mix.pitch;
      const beat = heard.system ? beatOf(heard.strain[i]!) : 0.18;
      // A lamp dies quickly and warms up slowly.
      const level = noteOf(heard, i) * LEVEL.note;
      this.slide(gain.gain, level, level < (this.set.get(gain.gain) ?? 0) ? 0.12 : 0.7);
      this.slide(pan.pan, heard.system ? heard.side[i]! : 0, 0.4);
      this.slide(halves[0].frequency, note - beat / 2, 0.35);
      this.slide(halves[1].frequency, note + beat / 2, 0.35);
    });
    if (this.random() < mix.drops * passed) this.drop();
  }

  /** A door leads to another echo. The old one still rings out. */
  private enter(place: PlaceName): void {
    const { ctx, echo } = this;
    if (echo?.place === place) return;
    const now = ctx.currentTime;
    const rooms = ROOMS[place];
    let buffer = this.echoes.get(place);
    if (!buffer) {
      buffer = this.buffer([echoOf(rooms, ctx.sampleRate, 21), echoOf(rooms, ctx.sampleRate, 22)]);
      this.echoes.set(place, buffer);
    }
    const node = new ConvolverNode(ctx, { buffer, disableNormalization: true });
    const gain = new GainNode(ctx, { gain: 0 });
    this.send.connect(node).connect(gain).connect(this.under);
    gain.gain.setTargetAtTime(rooms.wet, now, 0.12);
    this.send.gain.value = 1;
    if (echo) {
      echo.gain.gain.setTargetAtTime(0, now, 0.2);
      // Its tail has gone by then, and a convolver is the one part that costs something.
      const last = new ConstantSourceNode(ctx, { offset: 0 });
      last.onended = () => {
        this.send.disconnect(echo.node);
        echo.gain.disconnect();
      };
      last.connect(ctx.destination);
      last.start(now);
      last.stop(now + 1.6);
    }
    this.echo = { place, gain, node };
  }

  /** What has happened since the last look: a fall, somebody back, lightning, or a dive. */
  private notice(heard: Heard): void {
    const { was } = this;
    if (was) {
      if (heard.since < was.since && heard.since < 1) this.thunder(THUNDER);
      if (was.under < 0.5 && heard.under >= 0.5) this.splash(1.3, 0);
      const same = was.system === heard.system && heard.system !== undefined;
      // A whole system that comes down is a rumble, and not seven times as loud as one service.
      const falling = same ? was.up.filter((up, i) => up > 0 && heard.up[i] === 0).length : 0;
      let fallen = 0;
      for (let i = 0; same && i < heard.services; i++)
        if (was.up[i]! > 0 && heard.up[i]! === 0) {
          this.call(i, heard, "falls");
          this.splash(1 / Math.sqrt(falling), FALLS + 0.07 * fallen++, heard.side[i]);
        } else if (was.up[i]! === 0 && heard.up[i]! > 0 && heard.power > 0.5)
          this.call(i, heard, "returns");
    }
    this.was = {
      system: heard.system,
      up: was?.up ?? new Float32Array(MAX_NODES),
      since: heard.since,
      under: heard.under,
    };
    this.was.up.set(heard.up);
  }

  /** One drop: a bubble that rings higher while it closes. */
  private drop(): void {
    const { ctx, random } = this;
    const now = ctx.currentTime;
    const pitch = 520 + 900 * random();
    const osc = new OscillatorNode(ctx, { frequency: pitch });
    const gain = new GainNode(ctx, { gain: 0 });
    const pan = new StereoPannerNode(ctx, { pan: random() * 1.4 - 0.7 });
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 1.7, now + 0.07);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(LEVEL.drop * (0.35 + 0.65 * random()), now + 0.004);
    gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.16);
    osc.connect(gain).connect(pan);
    this.place(pan, 1.6);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  /** What a service has to say: its note sinks with it into the water, and is struck like a bell once it is back. */
  private call(i: number, heard: Heard, what: "falls" | "returns"): void {
    const { ctx } = this;
    const now = ctx.currentTime;
    const falls = what === "falls";
    const note = ROOMS[heard.place].root * CHORD[i % CHORD.length]! * (falls ? 2 : 4);
    const osc = new OscillatorNode(ctx, { periodicWave: this.glass, frequency: note });
    const gain = new GainNode(ctx, { gain: 0 });
    const pan = new StereoPannerNode(ctx, { pan: heard.side[i] ?? 0 });
    const long = falls ? FALLS + 0.25 : 2.6;
    osc.frequency.setValueAtTime(note, now);
    if (falls) osc.frequency.exponentialRampToValueAtTime(note / 3, now + long);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(LEVEL.call * (falls ? 1 : 0.6), now + (falls ? 0.03 : 0.008));
    gain.gain.exponentialRampToValueAtTime(1e-4, now + long);
    osc.connect(gain).connect(pan).connect(this.tone);
    osc.start(now);
    osc.stop(now + long);
  }

  /** Something heavy meets the water. */
  private splash(size: number, after: number, side = 0): void {
    const { ctx } = this;
    const at = ctx.currentTime + after;
    const pan = new StereoPannerNode(ctx, { pan: side });
    this.place(pan, 0.8);
    const spray = this.burst(at, 1.1);
    const filter = new BiquadFilterNode(ctx, { type: "lowpass", frequency: 2600, Q: 0.4 });
    filter.frequency.setValueAtTime(2600, at);
    filter.frequency.exponentialRampToValueAtTime(320, at + 0.8);
    const gain = new GainNode(ctx, { gain: 0 });
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(LEVEL.splash * 1.1 * size, at + 0.018);
    gain.gain.exponentialRampToValueAtTime(1e-4, at + 1);
    spray.connect(filter).connect(gain).connect(pan);
    // Its weight.
    const osc = new OscillatorNode(ctx, { frequency: 120 });
    osc.frequency.setValueAtTime(120, at);
    osc.frequency.exponentialRampToValueAtTime(44, at + 0.22);
    const thud = new GainNode(ctx, { gain: 0 });
    thud.gain.setValueAtTime(0, at);
    thud.gain.linearRampToValueAtTime(LEVEL.splash * size, at + 0.01);
    thud.gain.exponentialRampToValueAtTime(1e-4, at + 0.5);
    osc.connect(thud).connect(pan);
    osc.start(at);
    osc.stop(at + 0.55);
  }

  private thunder(after: number): void {
    const { ctx, random } = this;
    const at = ctx.currentTime + after;
    const gain = new GainNode(ctx, { gain: 0 });
    const filter = new BiquadFilterNode(ctx, { type: "lowpass", frequency: 900, Q: 0.3 });
    filter.frequency.setValueAtTime(900, at);
    filter.frequency.exponentialRampToValueAtTime(110, at + 1.1);
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(LEVEL.thunder, at + 0.05);
    // It rolls: a few more blows, each weaker than the one before.
    let t = at + 0.05;
    let level = LEVEL.thunder;
    for (let i = 0; i < 4; i++) {
      t += 0.18 + 0.3 * random();
      gain.gain.exponentialRampToValueAtTime(level * 0.38, t);
      level *= 0.72;
      t += 0.07;
      gain.gain.linearRampToValueAtTime(level, t);
    }
    gain.gain.exponentialRampToValueAtTime(1e-4, t + 2.4);
    this.burst(at, t + 2.5 - at)
      .connect(filter)
      .connect(gain);
    this.place(gain, 0.7);
  }

  /** A piece of the noise, from any place in it. */
  private burst(at: number, seconds: number): AudioBufferSourceNode {
    const source = new AudioBufferSourceNode(this.ctx, { buffer: this.noise, loop: true });
    source.start(at, this.random() * 4);
    source.stop(at + seconds);
    return source;
  }

  /** Puts a source into the room: straight to the ear, and to the walls. */
  private place(node: AudioNode, echoes: number): void {
    node.connect(this.dry);
    node.connect(new GainNode(this.ctx, { gain: echoes })).connect(this.send);
  }

  /** A slider that comes and goes by itself around 1, for water and wind. */
  private swell(share: number, hertz: readonly number[]): GainNode {
    const { ctx } = this;
    const slider = new GainNode(ctx);
    for (const frequency of hertz) {
      const slow = new OscillatorNode(ctx, { frequency });
      slow.connect(new GainNode(ctx, { gain: share / hertz.length })).connect(slider.gain);
      slow.start();
    }
    return slider;
  }

  private slide(param: AudioParam, to: number, seconds: number): void {
    const last = this.set.get(param);
    if (last !== undefined && Math.abs(last - to) <= Math.abs(last) * 0.004) return;
    this.set.set(param, to);
    param.setTargetAtTime(to, this.ctx.currentTime, seconds);
  }

  private wave(levels: number[]): PeriodicWave {
    return new PeriodicWave(this.ctx, {
      real: new Float32Array(levels.length + 1),
      imag: new Float32Array([0, ...levels]),
    });
  }

  private buffer(ears: Float32Array<ArrayBuffer>[]): AudioBuffer {
    const { sampleRate } = this.ctx;
    const buffer = new AudioBuffer({
      length: ears[0]!.length,
      numberOfChannels: ears.length,
      sampleRate,
    });
    ears.forEach((ear, i) => buffer.copyToChannel(ear, i));
    return buffer;
  }
}
