export type Pt = { x: number; y: number };

export type Strip = {
  points: Pt[];
  color: string;
  delay: number;
};

export type Cone = {
  id: string;
  body: Pt[];
  facet: Pt[] | null;
  facetColor: string;
  outline: Pt[];
  strips: Strip[];
};

export type Flap = Cone & {
  lip: Pt[];
  lipOutline: Pt[][];
  hinge: Pt;
  spin: number;
  mouth: Pt[];
  sweet: Pt;
};

export type PinataModel = {
  width: number;
  height: number;
  cx: number;
  cy: number;
  bodyRadius: number;
  uppers: Cone[];
  flaps: Flap[];
};

const WIDTH = 400;
const HEIGHT = 540;
const CX = 200;
const CY = 270;
const OUTER = 116;
const INNER = 52;
const TIPS = 7;

const FACET = ["#f5c84b", "#0d174f", "#3f89c8", "#0d174f", "#3f89c8", "#0d174f", "#3f89c8"];
const STRIP_COLORS = ["#eb5048", "#f5c84b", "#3f89c8", "#fafaf7"];

function mid(a: Pt, b: Pt): Pt {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

function centroid(points: Pt[]): Pt {
  const sum = points.reduce((acc, point) => ({ x: acc.x + point.x, y: acc.y + point.y }), {
    x: 0,
    y: 0,
  });
  return { x: sum.x / points.length, y: sum.y / points.length };
}

function inset(points: Pt[], origin: Pt, factor: number): Pt[] {
  return points.map((point) => ({
    x: origin.x + (point.x - origin.x) * factor,
    y: origin.y + (point.y - origin.y) * factor,
  }));
}

function stripsFor(tip: Pt, seed: number): Strip[] {
  const angle = Math.atan2(tip.y - CY, tip.x - CX);
  return [0, 1, 2].map((index) => {
    const dir = angle * 0.55 + (Math.PI / 2) * 0.45 + (index - 1) * 0.18;
    const length = 18 + ((seed + index) % 4) * 7;
    const half = 4.2;
    const dx = Math.cos(dir);
    const dy = Math.sin(dir);
    const px = -dy * half;
    const py = dx * half;
    const a = { x: tip.x + px, y: tip.y + py };
    const b = { x: tip.x - px, y: tip.y - py };
    const c = { x: b.x + dx * length, y: b.y + dy * length };
    const d = { x: a.x + dx * length, y: a.y + dy * length };
    return {
      points: [a, b, c, d],
      color: STRIP_COLORS[(seed + index) % STRIP_COLORS.length] ?? "#eb5048",
      delay: (seed + index) % 5,
    };
  });
}

function splitCone(tip: Pt, left: Pt, right: Pt, cut: number) {
  const cutA = {
    x: left.x + (tip.x - left.x) * cut,
    y: left.y + (tip.y - left.y) * cut,
  };
  const cutB = {
    x: right.x + (tip.x - right.x) * cut,
    y: right.y + (tip.y - right.y) * cut,
  };
  const base = mid(left, right);
  const tx = tip.x - base.x;
  const ty = tip.y - base.y;
  const len = Math.hypot(tx, ty) || 1;
  const teeth = 5;
  const jagged = [cutA];
  for (let index = 1; index < teeth; index += 1) {
    const t = index / teeth;
    const x = cutA.x + (cutB.x - cutA.x) * t;
    const y = cutA.y + (cutB.y - cutA.y) * t;
    const sign = index % 2 === 0 ? -1 : 1;
    const amp = 6 + (index % 3) * 2.4;
    jagged.push({
      x: x + (tx / len) * amp * sign,
      y: y + (ty / len) * amp * sign,
    });
  }
  jagged.push(cutB);
  const flap = [tip, ...jagged];
  const lip = [left, right, ...[...jagged].reverse()];
  return {
    flap,
    lip,
    hinge: mid(cutA, cutB),
    lipOutline: [
      [left, cutA],
      [right, cutB],
    ],
    flapOutline: [cutA, tip, cutB],
  };
}

function build(): PinataModel {
  const start = -Math.PI / 2;
  const step = (Math.PI * 2) / TIPS;
  const ring: Pt[] = [];
  for (let index = 0; index < TIPS * 2; index += 1) {
    const radius = index % 2 === 0 ? OUTER : INNER;
    const angle = start + index * (step / 2);
    ring.push({
      x: CX + Math.cos(angle) * radius,
      y: CY + Math.sin(angle) * radius,
    });
  }

  const uppers: Cone[] = [];
  const flaps: Flap[] = [];
  // Positive spin is clockwise. The lower points open outward:
  // the down-right tip turns counter-clockwise, the down-left tip clockwise.
  const split = new Map<number, { spin: number; cut: number }>([
    [2, { spin: 52, cut: 0.38 }],
    [3, { spin: -96, cut: 0.24 }],
    [4, { spin: 96, cut: 0.24 }],
    [5, { spin: -52, cut: 0.38 }],
  ]);

  for (let index = 0; index < TIPS; index += 1) {
    const tip = ring[index * 2];
    const left = ring[(index * 2 - 1 + TIPS * 2) % (TIPS * 2)];
    const right = ring[index * 2 + 1];
    if (!tip || !left || !right) continue;
    const facet = [tip, mid(tip, left), mid(tip, right)];
    const facetColor = FACET[index] ?? "#0d174f";
    const strips = stripsFor(tip, index);
    const opening = split.get(index);

    if (!opening) {
      uppers.push({
        id: `upper-${index}`,
        body: [tip, left, right],
        facet,
        facetColor,
        outline: [left, tip, right],
        strips,
      });
      continue;
    }

    const parts = splitCone(tip, left, right, opening.cut);
    flaps.push({
      id: `flap-${index}`,
      body: parts.flap,
      facet,
      facetColor,
      outline: parts.flapOutline,
      strips,
      lip: parts.lip,
      lipOutline: parts.lipOutline,
      hinge: parts.hinge,
      spin: opening.spin,
      mouth: inset(parts.flap, parts.hinge, 0.82),
      sweet: centroid(parts.flap),
    });
  }

  return {
    width: WIDTH,
    height: HEIGHT,
    cx: CX,
    cy: CY,
    bodyRadius: 64,
    uppers,
    flaps,
  };
}

export const pinataModel = build();

export function pointsAttr(points: Pt[]): string {
  return points.map((point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(" ");
}
