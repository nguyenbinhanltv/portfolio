/**
 * How a change to one of my games reaches its players. Every sentence can be checked in the repository of
 * the game, and pipeline.test.ts holds the page to its limits.
 */
const SOUL = "https://github.com/nguyenbinhanltv/soul-stealer-rpg";
const HEAVEN = "https://github.com/nguyenbinhanltv/huang-tian-against-heaven";
const FORGE = "https://github.com/nguyenbinhanltv/pawn-forge-rpg";
const THIEF = "https://github.com/nguyenbinhanltv/memory-thief-rpg";

export interface Check {
  /** Beside the frame in the hall. */
  name: string;
  /** What it asks of every version. */
  asks: string;
  /** What it says of the version that a visitor sends with a fault in it. */
  finds: string;
}

/** In the order in which `.github/workflows/image.yml` of Soul Stealer runs them. */
export const checks: Check[] = [
  {
    name: "Same seed",
    asks: "Does the same seed give the same run?",
    finds: "The same seed gave two different runs.",
  },
  {
    name: "Bots",
    asks: "Can a bot break a rule?",
    finds: "A bot found an enemy that lives without health.",
  },
  {
    name: "Models",
    asks: "Is every 3D model whole?",
    finds: "The hero has lost a bone.",
  },
  {
    name: "Dry run",
    asks: "Does it run the way it will live?",
    finds: "One file did not load.",
  },
];

export const says = {
  idle: "Ship a bug, and see who stops it.",
  passed: "All four passed. Players have the new version.",
  stopped: "Stopped. Players keep the version they had.",
  leaked: "Nobody checked. The bug reached the players.",
  back: "One command, and the old version is back.",
} as const;

export interface Stage {
  name: string;
  text: string;
  parts: string[];
  proof: { text: string; href: string }[];
}

export const stages: Stage[] = [
  {
    name: "Same seed, same run",
    text: "The rules of the game run without a picture. A test plays 90 seconds twice with the same seed, and every position has to match.",
    parts: ["seed", "bug"],
    proof: [
      {
        text: "The test that compares two runs",
        href: `${SOUL}/blob/main/tests/determinism.test.ts`,
      },
    ],
  },
  {
    name: "Bots press everything",
    text: "In 20 runs a bot mashes the keys at random, in half of them with cheats switched on. A referee checks the rules all the way.",
    parts: ["bots", "bug"],
    proof: [
      { text: "The runs that nobody would play", href: `${SOUL}/blob/main/tests/chaos.test.ts` },
    ],
  },
  {
    name: "Every model is measured",
    text: "Scripts build the 3D files. Each one is compared with a contract: its bones, its clips, its height and how many triangles it may have.",
    parts: ["models", "bug"],
    proof: [
      { text: "What each model has to be", href: `${SOUL}/blob/main/scripts/assets/contract.json` },
    ],
  },
  {
    name: "It runs before it ships",
    text: "The image starts the way the cluster will start it: without root, on a disk it cannot write to. A script then loads every file.",
    parts: ["run", "bug"],
    proof: [
      {
        text: "The workflow, from test to image",
        href: `${SOUL}/blob/main/.github/workflows/image.yml`,
      },
    ],
  },
  {
    name: "Players never wait for it",
    text: "Argo CD brings the new version up beside the old one. Players move over once it answers. One command brings the old one back.",
    parts: ["players", "bug"],
    proof: [
      { text: "How the cluster changes versions", href: `${SOUL}/blob/main/deploy/k3s/app.yaml` },
      { text: "The command that goes back", href: `${SOUL}/blob/main/scripts/k3s.sh` },
    ],
  },
  {
    name: "I direct agents",
    text: "AI agents write most of this code, and the commits say so. I direct them. Tests decide what ships.",
    parts: ["script", "bug"],
    proof: [{ text: "The commits, with their co-author", href: `${SOUL}/commits/main` }],
  },
];

/** What a game has of all this. A word leads to the file, and a missing one is said, too. */
export const columns = [
  "Scripted models",
  "Same seed",
  "Bots play it",
  "Seen in a browser",
  "Ships itself",
];
export interface Row {
  game: string;
  to: string;
  /** A file that shows it, a file and what to call it, or nothing yet. Without a file only the word. */
  has: (string | [href: string, word: string] | undefined)[];
}
export const rows: Row[] = [
  {
    game: "Soul Stealer",
    to: "lab/soul-stealer/",
    has: [
      // The figure of the ronin starts as a model from Tripo.
      [`${SOUL}/blob/main/scripts/blender/build_assets.py`, "Mostly"],
      `${SOUL}/blob/main/tests/determinism.test.ts`,
      `${SOUL}/blob/main/tests/bot.ts`,
      `${SOUL}/blob/main/scripts/verify/web.mjs`,
      `${SOUL}/blob/main/.github/workflows/image.yml`,
    ],
  },
  {
    game: "Against Heaven",
    to: "lab/against-heaven/",
    has: [
      // The bodies of its people start as models from Tripo.
      [`${HEAVEN}/tree/main/scripts/blender`, "Mostly"],
      undefined,
      `${HEAVEN}/blob/main/src/game/bot.ts`,
      `${HEAVEN}/tree/main/scripts/verify`,
      `${HEAVEN}/blob/main/.github/workflows/release.yml`,
    ],
  },
  {
    game: "Pawn Forge",
    to: "lab/pawn-forge/",
    has: [
      `${FORGE}/blob/HEAD/scripts/blender/build_assets.py`,
      `${FORGE}/blob/HEAD/tests/simulation.test.ts`,
      `${FORGE}/blob/HEAD/tests/simulation.test.ts`,
      `${FORGE}/blob/HEAD/scripts/verify-webgl.mjs`,
      undefined,
    ],
  },
  {
    game: "Memory Thief",
    to: "lab/memory-thief/",
    has: [
      `${THIEF}/blob/HEAD/scripts/blender/build_assets.py`,
      `${THIEF}/blob/HEAD/tests/combat.test.ts`,
      `${THIEF}/blob/HEAD/tests/combat.test.ts`,
      `${THIEF}/blob/HEAD/scripts/verify.mjs`,
      undefined,
    ],
  },
];
