export type ConfettiShape = "rect" | "circle" | "candy";

export type ConfettiPiece = {
  id: string;
  shape: ConfettiShape;
  color: string;
  x: number;
  y: number;
  rot: number;
  w: number;
  h: number;
  minor: boolean;
};

const COLORS = ["#eb5048", "#f5c84b", "#3f89c8", "#fafaf7", "#f2a0a0", "#ffe08a"];

export const confettiPieces: ConfettiPiece[] = Array.from({ length: 26 }, (_, index) => {
  const angle = (index / 26) * Math.PI * 2 + (index % 3) * 0.22;
  const dist = 78 + (index % 5) * 32 + (index % 2) * 18;
  const shape: ConfettiShape = index % 4 === 0 ? "candy" : index % 3 === 0 ? "circle" : "rect";
  return {
    id: `confetti-${index}`,
    shape,
    color: COLORS[index % COLORS.length] ?? "#f5c84b",
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist * 0.75 + 24,
    rot: (index * 47) % 320 - 160,
    w: 8 + (index % 4) * 3,
    h: 7 + (index % 3) * 4,
    minor: index >= 12,
  };
});
