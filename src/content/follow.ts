/**
 * One piece of work on its way through each system, part by part: what an architect draws and says at the
 * whiteboard. Nothing here that the page does not say, see follow.test.ts.
 */

export interface Stage {
  /**
   * Where the work goes at this point, over the lines of the system. It sets out from a part where it has
   * been before, and the sentence is about those that are new.
   */
  way: string[];
  says: string;
}
export interface Journey {
  /** What is followed, as its button says it. */
  name: string;
  stages: Stage[];
}
const stage = (way: string, says: string): Stage => ({ way: way.split(" "), says });

export const journeys: Record<string, Journey> = {
  warranty: {
    name: "Follow a claim",
    stages: [
      stage("portal", "A dealership sends a repair claim from its portal, made with React."),
      stage("portal api", "One set of CASL rules decides what the sender may see and do here."),
      stage(
        "api pg",
        "Commands and queries are separate modules. This is a command: it writes to PostgreSQL.",
      ),
      stage(
        "api bull",
        "Exports and bulk jobs wait in a BullMQ queue on Redis. The claim does not wait for them.",
      ),
      stage("bull work s3", "Workers run them in the background and keep the documents in S3."),
      stage("portal sock", "Dealers and staff discuss the case live, over Socket.IO."),
    ],
  },
  dashcam: {
    name: "Follow a booking",
    stages: [
      stage("book", "A driver books the installation of a dashcam online."),
      stage("book api", "NestJS and Laravel services share the work here, side by side."),
      stage("api slot", "It matches the model of the vehicle with a free installation slot."),
      stage("slot lock", "A Redis lock guards that slot, so no second driver can take it."),
      stage("api db", "PostgreSQL and MySQL stand behind the two backends."),
      stage(
        "api crm",
        "Operators dispatch a technician. The partner shop confirms the work in its own CRM.",
      ),
    ],
  },
  pinbus: {
    name: "Follow a rental",
    stages: [
      stage("app", "A rider scans a QR code. A Vue web app opens, with nothing to install."),
      stage("app core redis", "A Spring Boot core runs the rental, with Redis as its cache."),
      stage("core pay", "The rider pays with ZaloPay, VNPay, MoMo, bank transfer or a card."),
      stage("core rab", "The release command goes to RabbitMQ, outside the rider's request."),
      stage("rab ej", "This service takes the command from the queue and sends it out."),
      stage(
        "cab mqtt",
        "Cabinets report in over 4G and MQTT. The battery comes back at another station, and the deposit at once.",
      ),
    ],
  },
  vitachain: {
    name: "Follow a reward",
    stages: [
      stage("app", "Members use a Flutter app or a Next.js portal, with wallet sign-in."),
      stage("app core redis", "Spring Boot and Node.js carry the traffic. Redis keeps sessions."),
      stage("core sns", "Services exchange events through AWS SNS."),
      stage("chain", "Rewards and staking live on Ethereum, Solana and Polygon."),
      stage("chain idx", "One Node.js indexer follows the contracts on all three."),
      stage("idx led", "It writes to one ledger for rewards and staking."),
    ],
  },
};

/** The parts that a stage speaks of. */
export function partsOf(stages: Stage[], at: number): string[] {
  const been = new Set(stages.slice(0, at).flatMap(({ way }) => way));
  return stages[at]!.way.filter((id) => !been.has(id));
}
