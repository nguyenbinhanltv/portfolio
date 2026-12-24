/**
 * The work of this site by what it had to cope with. Somebody who hires has a problem in mind, not the name
 * of a project. Every answer says what the page of the project says, and leads to the place where it does.
 */
import { nameOf, type Scene, STANDARD } from "../app/scene";
import { FALLS, figure, type Measure, measured, OVER } from "../app/trial";
import { advance, createWorld, STEP, toggleBypass, toggleOutage } from "../sim/engine";
import type { Place } from "./places";
import { sideOf } from "./compare";
import { systems } from "./systems";
import type { SystemPage } from "./types";

interface Told {
  problem: string;
  solved: string;
  system: string;
  /** The step that tells it. Without one it is the drill of the project, and the link plays it. */
  step?: string;
  /** The parts of the system that solve it. A step names its own. */
  nodes?: string[];
  trial?: Tried;
}
/** What to do to the system, and what comes of it without the solution and with it. */
interface Tried {
  /** What the two numbers are about. */
  about: string;
  load: number;
  falls?: string;
  measure: Measure;
  /** What is left out, and its name. Without a queue to leave out it is the autoscaling. */
  part: string;
  queue?: string;
  without: string;
  with: string;
}
/** One of the two ways, as a button says and plays it. */
export interface Side {
  way: "without" | "with";
  name: string;
  scene: Scene;
  /** What the simulation comes to, as a number and in the words of the button. */
  value: number;
  figure: string;
  says: string;
}
export interface Problem {
  problem: string;
  solved: string;
  system: SystemPage;
  /** The name of the project, short enough to stand beside the problem. */
  project: string;
  nodes: string[];
  to: string;
  /** What the page says there. */
  source: [name: string, text: string];
  /** The part of an address that opens it. */
  id: string;
  trial?: { about: string; measure: Measure; sides: Side[] };
}

const told: Told[] = [
  {
    problem: "Service outages",
    solved: "Rentals are still accepted while release commands wait in RabbitMQ.",
    system: "pinbus",
    nodes: ["rab", "ej"],
    trial: {
      about: "Rentals at 4× load, while Release is down",
      load: 4,
      falls: "ej",
      measure: "fails",
      part: "RabbitMQ",
      queue: "rab",
      without: "Each rental calls Release itself, and waits for an answer that does not come.",
      with: "Rentals go through. The commands wait, and go out when Release is back.",
    },
  },
  {
    problem: "Traffic peaks",
    solved: "Autoscaling adds instances, and response times recover on their own.",
    system: "dashcam",
    nodes: ["api", "slot"],
    trial: {
      about: "Bookings at 8× load",
      load: 8,
      measure: "fails",
      part: "autoscaling",
      without: "Nobody adds instances. Bookings pile up until they time out.",
      with: "New instances start where bookings pile up, and none of them fails.",
    },
  },
  {
    problem: "Double bookings",
    solved: "A Redis lock guards the booking, so two drivers cannot take the same slot.",
    system: "dashcam",
    step: "A lock on every slot",
  },
  {
    problem: "Slow exports",
    solved: "Exports run in the background, from a BullMQ queue on Redis.",
    system: "warranty",
    step: "Heavy work leaves the request",
    trial: {
      about: "The slowest answer at 4× load",
      load: 4,
      measure: "waits",
      part: "the queue",
      queue: "bull",
      without: "Each claim waits until its export is done.",
      with: "The export runs in the background, and the claim is answered at once.",
    },
  },
  {
    problem: "Rights for every role",
    solved: "A single set of CASL rules decides what each role can see and do.",
    system: "warranty",
    step: "One rulebook for every role",
  },
  {
    problem: "Devices in the field",
    solved: "Battery cabinets send telemetry over 4G and MQTT.",
    system: "pinbus",
    step: "Cabinets that report in",
  },
  {
    problem: "No cloud provider",
    solved: "The team built and runs its own cluster on Sakura VPS.",
    system: "dashcam",
    step: "Kubernetes without a cloud provider",
  },
  {
    problem: "Several blockchains",
    solved: "One indexer follows Ethereum, Solana and Polygon, and writes to one ledger.",
    system: "vitachain",
    step: "One indexer, three chains",
    trial: {
      about: "Requests while the indexer is down",
      load: 2,
      falls: "idx",
      measure: "fails",
      part: "SNS",
      queue: "sns",
      without: "The services call the indexer themselves, and wait for it.",
      with: "The apps keep working. Events wait in SNS until the indexer is back.",
    },
  },
];

/** Plays one way as the hall does it, from a system that nobody has touched. */
function sideFor(system: SystemPage, tried: Tried, way: Side["way"]): Side {
  const { load, falls, measure, part, queue } = tried;
  const label = (id: string) => nameOf(system.nodes.find((n) => n.id === id)!.label);
  const less = way === "without";
  const scene: Scene = {
    ...STANDARD,
    load,
    autoscale: !less || !!queue,
    bypass: less && queue ? [label(queue)] : [],
    down: falls ? [label(falls)] : [],
  };
  const world = createWorld(system);
  if (scene.bypass.length) toggleBypass(world, queue!);
  let [value, fallen] = [0, false];
  for (let at = 0; at < OVER; at += STEP) {
    if (falls && !fallen && at >= FALLS) {
      toggleOutage(world, falls);
      fallen = true;
    }
    advance(world, scene, STEP);
    value = Math.max(value, measured(world, measure));
  }
  const name = `${less ? "Without" : "With"} ${part}`;
  return { way, name, scene, value, figure: figure(value, measure), says: tried[way] };
}

export const problems: Problem[] = told.map((entry) => {
  const { problem, solved, system: slug, step, nodes, trial } = entry;
  const system = systems.find((s) => s.slug === slug)!;
  const { short, fails } = sideOf(system);
  const about = system.steps.find(({ name }) => name === step);
  if (step && !about) throw new Error(`${slug} has no step "${step}"`);
  return {
    problem,
    solved,
    system,
    project: short,
    nodes: nodes ?? about?.nodes ?? [],
    to: about ? `work/${slug}/#${nameOf(about.name)}` : fails.to,
    source: about ? [about.name, about.text] : [system.scenario.name, system.scenario.text],
    id: nameOf(problem),
    ...(trial && {
      trial: {
        about: trial.about,
        measure: trial.measure,
        sides: (["without", "with"] as const).map((way) => sideFor(system, trial, way)),
      },
    }),
  };
});

/** For the search: whoever types "double booking" gets the step that prevents it. */
export const problemPlaces: Place[] = problems.map(({ problem, solved, project, to, source }) => ({
  to,
  title: problem,
  tag: project,
  says: [["", solved], source],
}));
