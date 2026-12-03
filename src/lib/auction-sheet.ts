/**
 * Auction sheet vocabulary: the body-map parts and the inspector's mark codes.
 *
 * On a Japanese auction sheet the inspector draws the car from above and writes a code
 * on each damaged panel, like "A1" (small scratch) or "U2" (medium dent).
 * The letter says what kind of damage; the number says how big (1 small, 2 medium, 3 large).
 */

/** Panels an inspector can mark. Positions are for the top-down car drawn in AuctionSheet.tsx. */
export const bodyParts = {
  "front-bumper": { label: "Front bumper", x: 60, y: 14 },
  bonnet: { label: "Bonnet", x: 60, y: 52 },
  "left-front-wing": { label: "Left front wing", x: 16, y: 52 },
  "right-front-wing": { label: "Right front wing", x: 104, y: 52 },
  "left-front-door": { label: "Left front door", x: 16, y: 98 },
  "right-front-door": { label: "Right front door", x: 104, y: 98 },
  roof: { label: "Roof", x: 60, y: 112 },
  "left-rear-door": { label: "Left rear quarter", x: 16, y: 140 },
  "right-rear-door": { label: "Right rear quarter", x: 104, y: 140 },
  "left-rear-arch": { label: "Left rear arch", x: 16, y: 176 },
  "right-rear-arch": { label: "Right rear arch", x: 104, y: 176 },
  boot: { label: "Boot lid", x: 60, y: 176 },
  "rear-bumper": { label: "Rear bumper", x: 60, y: 208 },
} as const;

export type BodyPart = keyof typeof bodyParts;

/** One mark on the sheet, e.g. { code: "A1", part: "front-bumper" }. */
export type SheetMark = {
  code: string;
  part: BodyPart;
};

const damageTypes: Record<string, string> = {
  A: "Scratch",
  U: "Dent",
  W: "Repaired or wavy paint",
  S: "Rust",
  C: "Corrosion",
  Y: "Crack or hole",
  X: "Needs replacing",
};

const sizes: Record<string, string> = {
  "1": "small",
  "2": "medium",
  "3": "large",
};

/** "A1" → "Scratch, small". Unknown codes are returned as they are. */
export function describeMark(code: string): string {
  const type = damageTypes[code[0]];
  const size = sizes[code.slice(1)];
  if (!type) return code;
  return size ? `${type}, ${size}` : type;
}
