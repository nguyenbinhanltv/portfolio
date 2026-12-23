/** Words over the hall. Numbers between asterisks stand out. */
export function captioned(text: string): HTMLSpanElement {
  // A new element each time, so that it fades in.
  const line = document.createElement("span");
  text.split("*").forEach((piece, i) => {
    if (!(i % 2)) return line.append(piece);
    const number = document.createElement("b");
    number.textContent = piece;
    line.append(number);
  });
  return line;
}

export const CROSS =
  '<svg aria-hidden="true" viewBox="0 0 14 14"><path d="m2 2 10 10M12 2 2 12"/></svg>';
