/**
 * What an interviewer asks a solution architect, answered in one breath while the hall shows it. Every
 * answer repeats what this site says elsewhere, and interview.test.ts holds it against that.
 */
import { nameOf, type Scene } from "../app/scene";

export interface Question {
  /** Its name in the address, as in `#interview=booking`. */
  id: string;
  asks: string;
  /** Words between asterisks stand out. */
  says: string;
  /** The system that shows it, how it is set up, and the parts that matter. */
  system: string;
  scene?: Partial<Scene>;
  parts: string[];
  /** Where it is told in full. */
  to: string;
  link: string;
}

const step = (system: string, name: string) => ({
  system,
  to: `work/${system}/#${nameOf(name)}`,
  link: "How it works",
});

export const questions: Question[] = [
  {
    id: "outage",
    asks: "What if a service dies?",
    says: "The rest goes on. Rentals are still accepted while release commands wait in *RabbitMQ*.",
    ...step("pinbus", "Background jobs on RabbitMQ"),
    scene: { load: 4, down: ["release"] },
    parts: ["rab", "ej"],
  },
  {
    id: "peaks",
    asks: "What about traffic peaks?",
    says: "Here comes *four times* the usual load. New instances start by themselves, and no booking fails.",
    system: "dashcam",
    scene: { load: 8 },
    parts: ["api", "slot"],
    to: "work/dashcam/",
    link: "See the project",
  },
  {
    id: "booking",
    asks: "Two people book the same slot?",
    says: "Only one gets it. A *Redis lock* guards every booking.",
    ...step("dashcam", "A lock on every slot"),
    parts: ["slot", "lock"],
  },
  {
    id: "teams",
    asks: "How big are your teams?",
    says: "I lead teams of *7*, *8* and *9*. The nine work on this platform, for about 1,500 dealerships.",
    system: "warranty",
    parts: [],
    to: "about/",
    link: "More about me",
  },
  {
    id: "clouds",
    asks: "Which clouds do you know?",
    says: "*AWS*, *Google Cloud* and *Azure*. This one needs none: my team runs its own Kubernetes cluster.",
    ...step("dashcam", "Kubernetes without a cloud provider"),
    parts: [],
  },
  {
    id: "chains",
    asks: "Any blockchain experience?",
    says: "*Ethereum*, *Solana* and *Polygon*. One indexer follows all three and writes to one ledger.",
    ...step("vitachain", "One indexer, three chains"),
    parts: ["chain", "idx", "led"],
  },
];
