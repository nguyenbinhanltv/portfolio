import { blades } from "./blades";
import { gates } from "./gates";
import { gauge } from "./gauge";
import { lattice } from "./lattice";
import { level } from "./level";
import { memories } from "./memories";
import { pixels } from "./pixels";
import { scales } from "./scales";
import { screens } from "./screens";
import { storm } from "./storm";
import type { Form } from "./types";
import { sprite } from "./sprite";
import { walker } from "./walker";
import { whip } from "./whip";

/** Every form by the name that projects use. The page only knows names; the worker does the work. */
export const FORMS = {
  walker,
  pixels,
  blades,
  storm,
  whip,
  sprite,
  gates,
  scales,
  memories,
  gauge,
  level,
  screens,
  lattice,
} satisfies Record<string, Form>;
export type FormName = keyof typeof FORMS;
