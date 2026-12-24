/**
 * The projects in plain words, for whoever does not build software. Each text says what the technical one on
 * the page says, in the same order as the steps in systems.ts, and nothing beyond it.
 */
interface Plain {
  summary: string;
  steps: string[];
}

export const plain: Record<string, Plain> = {
  warranty: {
    summary:
      "When a used car under warranty needs a repair, the dealer reports it here. It gets approved and settled, for about 1,500 dealerships.",
    steps: [
      "Filing a claim and looking one up take separate paths. Each claim moves step by step: received, repair approved, settled.",
      "Big jobs, such as exports, wait in a line of their own and get done in the background. Nobody who files a claim has to wait for them.",
      "One set of rules decides who can see and do what. Dealers and staff talk about a case in a live chat.",
      "New versions go out automatically. Everything runs on several machines, so that one can fail, and is watched all the time.",
    ],
  },
  dashcam: {
    summary:
      "Drivers book a time to have a dashcam fitted, and staff send a technician. It serves more than 100,000 drivers across Japan.",
    steps: [
      "Drivers book online, staff send out technicians, and partner shops confirm the work. Each group has a website of its own.",
      "The system finds a free time that fits the car. While one driver books it, nobody else can take it.",
      "The server side is built with two technologies. They run side by side and share the work.",
      "The team built and runs its own platform on rented machines. New versions go out automatically, and dashboards show how it is doing.",
    ],
  },
  pinbus: {
    summary:
      "Your phone is almost empty. Rent a power bank from a cabinet nearby, and return it at any other station in the country.",
    steps: [
      "Every cabinet reports how it is doing over the mobile network. Riders take a power bank at one station and return it at another.",
      "Scan a code and the rental starts in the browser, with no app to install. What is asked for often is kept at hand.",
      "Riders pay with the wallet, bank or card they already have. The deposit comes back at once.",
      "Work that can wait is done in the background, so the rider does not wait for it.",
    ],
  },
  vitachain: {
    summary:
      "A health and wellness app that rewards its members. The rewards are recorded on three public blockchains.",
    steps: [
      "Members use a phone app, or a website where they sign in with a digital wallet. Staff have tools of their own.",
      "Everyday requests go to ordinary servers, not to a blockchain. What is asked for often is kept at hand.",
      "One program watches all three blockchains and keeps what it finds in a single book.",
      "The parts of the system tell each other what has happened. New versions go out automatically.",
    ],
  },
};
