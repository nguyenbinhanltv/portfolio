/**
 * The work of this site by what it had to cope with. Somebody who hires has a problem in mind, not the name
 * of a project. Every answer says what the page of the project says, and leads to the place where it does.
 */
import { nameOf } from "../app/scene";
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
}

const told: Told[] = [
  {
    problem: "Service outages",
    solved: "Rentals are still accepted while release commands wait in RabbitMQ.",
    system: "pinbus",
    nodes: ["rab", "ej"],
  },
  {
    problem: "Traffic peaks",
    solved: "Autoscaling adds instances, and response times recover on their own.",
    system: "dashcam",
    nodes: ["api", "slot"],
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
  },
];

export const problems: Problem[] = told.map(({ problem, solved, system: slug, step, nodes }) => {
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
  };
});

/** For the search: whoever types "double booking" gets the step that prevents it. */
export const problemPlaces: Place[] = problems.map(({ problem, solved, project, to, source }) => ({
  to,
  title: problem,
  tag: project,
  says: [["", solved], source],
}));
