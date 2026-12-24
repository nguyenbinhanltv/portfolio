/** An as a contact for a phone or a mail program. Nothing in it that this site does not say anyway. */
import { profile } from "./profile";

/** The file, beside the pages. */
export const VCARD = "an-nguyen.vcf";

/** Commas, semicolons and line ends mean something in this format. */
const plain = (text: string) => text.replace(/[\\,;]/g, "\\$&").replace(/\n/g, "\\n");
/** Lines have at most 75 letters, and go on after a space. */
const fold = (line: string) =>
  line.length > 75 ? line.match(/^.{75}|.{1,74}/g)!.join("\r\n ") : line;

/** `home` is the address of the site, and `picture` a PNG in base64. */
export function vcard(home: string, picture?: string): string {
  const [given, family] = profile.name.split(" ") as [string, string];
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${family};${given};;;`,
    `FN:${profile.name}`,
    `NICKNAME:${plain(profile.alsoKnownAs)}`,
    `TITLE:${plain(`${profile.role} and Tech Lead`)}`,
    `URL:${home}`,
    ...profile.links.map(([name, href]) => `X-SOCIALPROFILE;TYPE=${name.toLowerCase()}:${href}`),
    `ADR;TYPE=WORK:;;;${plain(profile.city)};;;Vietnam`,
    `NOTE:${plain(`${profile.brief.join(" ")}. Portfolio: ${home}`)}`,
    ...(picture ? [`PHOTO;ENCODING=b;TYPE=PNG:${picture}`] : []),
    "END:VCARD",
    "",
  ]
    .map(fold)
    .join("\r\n");
}
