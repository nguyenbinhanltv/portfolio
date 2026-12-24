/** Marks the rooms that somebody has seen on this visit. Nothing is stored: a reload forgets most of it. */
import { start } from "./visit";
import { visited } from "./visited";

/** Goes through all rooms, on a click or for the address `#visit`. */
function visit(): void {
  const button = document.querySelector<HTMLElement>(".map .visit");
  if (!button) return;
  const { base, stops } = button.dataset;
  // Going back leads to the map, not to another visit.
  history.replaceState(history.state, "", location.pathname + location.search);
  start(JSON.parse(stops!), base!);
}
const asked = () => location.hash === "#visit" && visit();
addEventListener("hashchange", asked);

/** Every address of this visit. */
const seen = new Set<string>();

document.addEventListener("astro:page-load", () => {
  seen.add(location.href);
  // The map may be opened late. Browsers that can tell know what came before it.
  if ("navigation" in window) for (const { url } of navigation.entries()) if (url) seen.add(url);
  const says = document.getElementById("seen");
  if (!says) return;
  document.querySelector(".map .visit")!.addEventListener("click", visit);
  asked();
  const rooms = [...document.querySelectorAll<HTMLElement>(".map [data-to]")];
  const been = visited(
    [...seen],
    rooms.map(({ dataset }) => dataset.to!),
  );
  rooms.forEach((room, i) => room.classList.toggle("been", been[i]));
  const count = been.filter(Boolean).length;
  if (count === rooms.length) says.textContent = "You have seen every room.";
  else if (count > 0) says.textContent = `You have seen ${count} of ${rooms.length} rooms.`;
});
