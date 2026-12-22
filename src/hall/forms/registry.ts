import { gauge } from "./gauge";
import { lattice } from "./lattice";
import { level } from "./level";
import { pixels } from "./pixels";
import { screens } from "./screens";
import type { Form } from "./types";
import { walker } from "./walker";

/** Every form by the name that projects use. The page only knows names; the worker does the work. */
export const FORMS = { walker, pixels, gauge, level, screens, lattice } satisfies Record<
  string,
  Form
>;
export type FormName = keyof typeof FORMS;
