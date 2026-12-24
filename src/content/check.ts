/**
 * Five questions about the platform of a visitor, one for each way in which platforms fail. What to do about
 * it is said in general, and the link shows it in a project.
 */
import { listed } from "../app/pair";

export interface Risk {
  /** Short, for the list at the end, and as it stands in a message. */
  name: string;
  asks: string;
  /** What people say whose platform would fail, and those whose platform would hold. */
  fails: string;
  holds: string;
  advice: string;
  /** Where this site shows it. */
  to: string;
}
export const risks: Risk[] = [
  {
    name: "Long jobs",
    asks: "A report takes two minutes to make. What does the user do?",
    fails: "Waits for it",
    holds: "Keeps working",
    advice: "Move slow work to a queue. A broken worker then only delays it.",
    to: "work/warranty/#heavy-work-leaves-the-request",
  },
  {
    name: "Double bookings",
    asks: "Two people book the last place at the same moment. Who gets it?",
    fails: "Sometimes both",
    holds: "Only one",
    advice: "Hold a lock on the place for as long as somebody books it.",
    to: "work/dashcam/#a-lock-on-every-slot",
  },
  {
    name: "Traffic peaks",
    asks: "Traffic is eight times higher than usual. Who adds servers?",
    fails: "Somebody on call",
    holds: "The platform",
    advice: "Let the platform add instances, and remove them after the peak.",
    to: "work/dashcam/#load=8",
  },
  {
    name: "A lost database",
    asks: "The main database fails. What happens next?",
    fails: "We restore a backup",
    holds: "A standby takes over",
    advice: "Keep a standby that takes over in seconds, and practise the switch.",
    to: "work/warranty/#what-if",
  },
  {
    name: "Bad releases",
    asks: "The new version is broken. How do you go back?",
    fails: "By hand",
    holds: "One commit",
    advice: "Keep releases in Git, so one commit brings the last good one back.",
    to: "work/warranty/#delivered-through-gitops",
  },
];

/** Fails, holds, or somebody has to find out. */
export type Answer = "n" | "y" | "u";
const HASH = "#check";

/** `#check=nyuyy` is a result that can be sent, and `#check` the first question. Anything else is not ours. */
export function readCheck(hash: string): Answer[] | undefined {
  if (hash === HASH) return [];
  const said = /^#check=([nyu]+)$/.exec(hash)?.[1];
  return said?.length === risks.length ? ([...said] as Answer[]) : undefined;
}
export const writeCheck = (answers: readonly Answer[]) =>
  answers.length === risks.length ? `${HASH}=${answers.join("")}` : HASH;

const NUMBERS = ["None", "One", "Two", "Three", "Four"];
export function verdict(answers: readonly Answer[]): string {
  const holds = answers.filter((a) => a === "y").length;
  return holds === risks.length
    ? "All five would hold."
    : `${NUMBERS[holds]} of the five would hold.`;
}

const inText = (name: string) => name.replace(/^./, (first) => first.toLowerCase());
export const named = (answers: readonly Answer[], wanted: Answer) =>
  listed(risks.filter((_, i) => answers[i] === wanted).map(({ name }) => inText(name)));

/** The first message of somebody who has just seen their result. */
export function message(answers: readonly Answer[], call: string): string {
  const weak = named(answers, "n");
  const open = named(answers, "u");
  return [
    "Hi An, I checked our platform on your site.",
    weak && `Weak spots: ${weak}.`,
    open && `Not sure about: ${open}.`,
    call,
  ]
    .filter(Boolean)
    .join(" ");
}
