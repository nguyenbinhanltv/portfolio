import { readFileSync } from "node:fs";

/** The logo as a PNG in base64, for the contact file. Builds run in the folder of the repository. */
export const logo = () => readFileSync("public/icon-192.png", "base64");
