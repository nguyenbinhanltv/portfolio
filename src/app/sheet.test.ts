import { expect, it } from "vitest";
import { fitting, planOf } from "./sheet";

it.each([true, false])("fills the paper without gaps or overlaps, upright: %s", (upright) => {
  const { wide, tall, picture, title, figures, author } = planOf(upright);
  expect(upright ? tall / wide : wide / tall).toBeCloseTo(Math.SQRT2, 2);
  const boxes = [picture, title, figures, author];
  for (const [i, a] of boxes.entries())
    for (const b of boxes.slice(i + 1)) {
      const across = Math.min(a.x + a.wide, b.x + b.wide) - Math.max(a.x, b.x);
      const down = Math.min(a.y + a.tall, b.y + b.tall) - Math.max(a.y, b.y);
      expect(Math.min(across, down)).toBeLessThanOrEqual(0);
    }
  const margin = picture.x;
  const area = boxes.reduce((sum, b) => sum + b.wide * b.tall, 0);
  expect(area).toBe((wide - 2 * margin) * (tall - 2 * margin));
});

it("shrinks a text only when it is too wide", () => {
  expect(fitting(20, 90, 100)).toBe(20);
  expect(fitting(20, 200, 100)).toBe(10);
});
