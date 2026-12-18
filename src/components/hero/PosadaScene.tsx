import styles from "./PosadaScene.module.css";

type BuildingSpec = {
  x: number;
  w: number;
  h: number;
  base: number;
  fill: string;
  floors: number;
  cols: number;
  tinaco?: boolean;
  awning?: boolean;
  balcony?: number;
  door?: boolean;
};

type PersonSpec = {
  x: number;
  y: number;
  scale: number;
  shirt: string;
  skin: string;
  hat?: string;
};

function Building({ spec }: { spec: BuildingSpec }) {
  const top = spec.base - spec.h;
  const padX = Math.max(10, spec.w * 0.12);
  const padTop = 16;
  const doorH = spec.door ? Math.min(46, spec.h * 0.16) : 0;
  const innerH = spec.h - padTop - 14 - doorH;
  const innerW = spec.w - padX * 2;
  const windows = [];
  for (let floor = 0; floor < spec.floors; floor += 1) {
    for (let col = 0; col < spec.cols; col += 1) {
      const cellW = innerW / spec.cols;
      const cellH = innerH / spec.floors;
      const ww = cellW * 0.52;
      const wh = cellH * 0.46;
      const wx = spec.x + padX + col * cellW + (cellW - ww) / 2;
      const wy = top + padTop + floor * cellH + (cellH - wh) / 2;
      const lit = (floor * 3 + col * 5 + spec.x) % 4 === 0;
      windows.push({ wx, wy, ww, wh, lit, floor, col });
    }
  }
  const doorW = Math.min(28, spec.w * 0.28);
  const doorX = spec.x + spec.w / 2 - doorW / 2;
  const doorY = spec.base - doorH;

  return (
    <g>
      <rect x={spec.x} y={top} width={spec.w} height={spec.h} fill={spec.fill} />
      <rect x={spec.x} y={top} width={spec.w} height={8} fill="#0d174f" opacity="0.18" />
      {windows.map((window) => (
        <g key={`${window.floor}-${window.col}-${window.wx}`}>
          <rect
            x={window.wx}
            y={window.wy}
            width={window.ww}
            height={window.wh}
            rx="1.5"
            fill={window.lit ? "#f5c84b" : "#172038"}
          />
          <path
            d={`M${window.wx + window.ww / 2} ${window.wy} V${window.wy + window.wh} M${window.wx} ${window.wy + window.wh / 2} H${window.wx + window.ww}`}
            stroke={spec.fill}
            strokeWidth="1.2"
          />
        </g>
      ))}
      {spec.balcony !== undefined && spec.balcony >= 0 ? (
        <g>
          <rect
            x={spec.x + 8}
            y={top + padTop + spec.balcony * (innerH / spec.floors) - 4}
            width={spec.w - 16}
            height="7"
            fill="#efe6d4"
          />
          {Array.from({ length: 5 }, (_, index) => (
            <rect
              key={index}
              x={spec.x + 14 + index * ((spec.w - 28) / 5)}
              y={top + padTop + spec.balcony! * (innerH / spec.floors) - 16}
              width="3"
              height="12"
              fill="#efe6d4"
            />
          ))}
        </g>
      ) : null}
      {spec.door ? (
        <g>
          {spec.awning ? (
            <path
              d={`M${doorX - 10} ${doorY} H${doorX + doorW + 10} L${doorX + doorW + 2} ${doorY + 14} H${doorX - 2} Z`}
              fill="#eb5048"
            />
          ) : null}
          <rect x={doorX} y={doorY} width={doorW} height={doorH} fill="#141a30" />
          <circle cx={doorX + doorW - 6} cy={doorY + doorH / 2} r="1.6" fill="#f5c84b" />
        </g>
      ) : null}
      {spec.tinaco ? (
        <g>
          <rect x={spec.x + spec.w - 34} y={top - 16} width="22" height="16" rx="3" fill="#e4dccb" />
          <rect x={spec.x + spec.w - 30} y={top - 22} width="14" height="8" rx="2" fill="#cfc6b4" />
          <rect x={spec.x + spec.w - 25} y={top - 28} width="4" height="8" fill="#b7b09f" />
        </g>
      ) : null}
    </g>
  );
}

function Person({ person }: { person: PersonSpec }) {
  return (
    <g transform={`translate(${person.x} ${person.y}) scale(${person.scale})`}>
      <rect x={-7} y={-26} width="5" height="26" rx="2" fill="#1a2140" />
      <rect x={2} y={-26} width="5" height="26" rx="2" fill="#1a2140" />
      <rect x={-14} y={-56} width="28" height="32" rx="8" fill={person.shirt} />
      <circle cx="0" cy="-68" r="10" fill={person.skin} />
      {person.hat ? <polygon points="0,-96 13,-72 -13,-72" fill={person.hat} /> : null}
    </g>
  );
}

function Tree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-8" y="-36" width="16" height="36" fill="#5c3a2e" />
      <polygon points="0,-214 -78,-96 78,-96" fill="#1c6844" />
      <polygon points="0,-162 -64,-48 64,-48" fill="#228254" />
      <polygon points="0,-112 -50,-8 50,-8" fill="#17683e" />
      <polygon points="0,-206 -14,-180 14,-180" fill="#f5c84b" />
      <circle cx="-20" cy="-120" r="6" fill="#eb5048" />
      <circle cx="24" cy="-86" r="6" fill="#f5c84b" />
      <circle cx="-8" cy="-58" r="5" fill="#3f89c8" />
      <circle cx="16" cy="-140" r="5" fill="#fafaf7" />
    </g>
  );
}

function Bunting({
  x1,
  x2,
  y,
  count,
}: {
  x1: number;
  x2: number;
  y: number;
  count: number;
}) {
  const colors = ["#eb5048", "#f5c84b", "#3f89c8", "#fafaf7", "#0d174f"];
  const flags = [];
  for (let index = 0; index < count; index += 1) {
    const x = x1 + ((x2 - x1) * index) / count;
    const w = ((x2 - x1) / count) * 0.72;
    flags.push(
      <path
        key={index}
        d={`M${x} ${y} h${w} l${-w / 2} ${w * 0.85} z`}
        fill={colors[index % colors.length]}
      />,
    );
  }
  return (
    <g>
      <path d={`M${x1} ${y} H${x2}`} stroke="#fafaf7" strokeWidth="2" />
      {flags}
    </g>
  );
}

function Lights({
  x1,
  x2,
  y,
  dip,
  count,
}: {
  x1: number;
  x2: number;
  y: number;
  dip: number;
  count: number;
}) {
  const midX = (x1 + x2) / 2;
  const bulbs = [];
  const colors = ["#eb5048", "#f5c84b", "#3f89c8", "#fafaf7"];
  for (let index = 0; index <= count; index += 1) {
    const t = index / count;
    const u = 1 - t;
    const px = u * u * x1 + 2 * u * t * midX + t * t * x2;
    const py = u * u * y + 2 * u * t * (y + dip) + t * t * y;
    bulbs.push(
      <circle key={index} cx={px} cy={py} r="5" fill={colors[index % colors.length]} />,
    );
  }
  return (
    <g>
      <path
        d={`M${x1} ${y} Q${midX} ${y + dip} ${x2} ${y}`}
        fill="none"
        stroke="#fafaf7"
        strokeWidth="2"
        opacity="0.8"
      />
      {bulbs}
    </g>
  );
}

const desktopBuildings: BuildingSpec[] = [
  { x: -20, w: 210, h: 470, base: 860, fill: "#8d4d48", floors: 6, cols: 3, tinaco: true, awning: true, door: true, balcony: 2 },
  { x: 168, w: 156, h: 390, base: 800, fill: "#c48a3c", floors: 5, cols: 3, door: true, balcony: 3 },
  { x: 306, w: 132, h: 320, base: 730, fill: "#3f6f78", floors: 4, cols: 2, tinaco: true, door: true },
  { x: 422, w: 112, h: 250, base: 670, fill: "#6d5884", floors: 4, cols: 2, door: true, balcony: 1 },
  { x: 520, w: 78, h: 160, base: 590, fill: "#4d5d70", floors: 3, cols: 2 },
  { x: 842, w: 84, h: 168, base: 598, fill: "#5d534c", floors: 3, cols: 2 },
  { x: 912, w: 124, h: 260, base: 680, fill: "#a45d72", floors: 4, cols: 2, door: true, balcony: 2 },
  { x: 1024, w: 146, h: 340, base: 760, fill: "#3e6a52", floors: 5, cols: 2, tinaco: true, door: true },
  { x: 1156, w: 176, h: 430, base: 860, fill: "#b56248", floors: 6, cols: 3, awning: true, door: true, balcony: 2 },
  { x: 1316, w: 150, h: 390, base: 890, fill: "#3d5d84", floors: 5, cols: 2, tinaco: true, door: true },
];

const desktopPeople: PersonSpec[] = [
  { x: 78, y: 848, scale: 0.82, shirt: "#eb5048", skin: "#e0ac69", hat: "#f5c84b" },
  { x: 132, y: 860, scale: 0.74, shirt: "#3f89c8", skin: "#8d5524", hat: "#eb5048" },
  { x: 196, y: 844, scale: 1.05, shirt: "#fafaf7", skin: "#c68642" },
  { x: 1188, y: 850, scale: 0.78, shirt: "#f5c84b", skin: "#f1c27d", hat: "#0d174f" },
  { x: 1264, y: 866, scale: 1.08, shirt: "#0d174f", skin: "#e0ac69" },
  { x: 1338, y: 848, scale: 0.8, shirt: "#eb5048", skin: "#a86b3c", hat: "#f5c84b" },
];

const mobileBuildings: BuildingSpec[] = [
  { x: -16, w: 118, h: 300, base: 690, fill: "#8d4d48", floors: 5, cols: 2, tinaco: true, awning: true, door: true, balcony: 2 },
  { x: 88, w: 84, h: 230, base: 620, fill: "#c48a3c", floors: 4, cols: 2, door: true },
  { x: 160, w: 58, h: 150, base: 540, fill: "#4d5d70", floors: 3, cols: 1 },
  { x: 214, w: 58, h: 150, base: 548, fill: "#5d534c", floors: 3, cols: 1 },
  { x: 262, w: 86, h: 240, base: 640, fill: "#3e6a52", floors: 4, cols: 2, door: true },
  { x: 336, w: 78, h: 280, base: 710, fill: "#b56248", floors: 5, cols: 2, tinaco: true, door: true },
];

const mobilePeople: PersonSpec[] = [
  { x: 36, y: 700, scale: 0.7, shirt: "#eb5048", skin: "#e0ac69", hat: "#f5c84b" },
  { x: 78, y: 712, scale: 0.9, shirt: "#fafaf7", skin: "#8d5524" },
  { x: 332, y: 706, scale: 0.72, shirt: "#3f89c8", skin: "#c68642", hat: "#eb5048" },
];

function Sky({
  id,
  width,
  height,
  moonY = 0.12,
}: {
  id: string;
  width: number;
  height: number;
  moonY?: number;
}) {
  return (
    <g data-layer="sky">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d174f" />
          <stop offset="58%" stopColor="#1a3d78" />
          <stop offset="100%" stopColor="#355887" />
        </linearGradient>
      </defs>
      <rect width={width} height={height} fill={`url(#${id}-sky)`} />
      {[
        [120, 70],
        [260, 120],
        [420, 48],
        [680, 90],
        [860, 40],
        [1040, 110],
        [1280, 64],
        [180, 180],
        [960, 160],
      ].map(([x, y]) => (
        <circle key={`${id}-${x}`} cx={(x! / 1440) * width} cy={(y! / 900) * height} r="1.6" fill="#fafaf7" />
      ))}
      <circle cx={width * 0.84} cy={height * moonY} r={width * 0.028} fill="#f4e7c4" />
    </g>
  );
}

export function PosadaScene() {
  return (
    <div aria-hidden="true">
      <div className={styles.desktop}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <Sky id="desk" width={1440} height={900} />
          <g data-layer="street">
            <polygon points="0,760 1440,760 1440,900 0,900" fill="#3a332c" />
            <polygon points="120,900 1320,900 820,560 620,560" fill="#242b40" />
            <polygon points="706,900 734,900 728,590 712,590" fill="#f5c84b" opacity="0.45" />
          </g>
          <g data-layer="buildings">
            {desktopBuildings.map((spec) => (
              <Building key={`${spec.x}-${spec.fill}`} spec={spec} />
            ))}
          </g>
          <g opacity="0.55">
            <path d="M40 340 Q 220 390 360 300" fill="none" stroke="#14182c" strokeWidth="2" />
            <path d="M1080 320 Q 1240 370 1420 300" fill="none" stroke="#14182c" strokeWidth="2" />
          </g>
          <g data-layer="life">
            <Tree x={1236} y={820} />
            {desktopPeople.map((person) => (
              <Person key={`${person.x}-${person.shirt}`} person={person} />
            ))}
          </g>
          <g data-layer="festive">
            <Bunting x1={500} x2={1380} y={78} count={14} />
            <Lights x1={460} x2={1400} y={128} dip={86} count={18} />
          </g>
        </svg>
      </div>
      <div className={styles.mobile}>
        <svg viewBox="0 0 390 740" preserveAspectRatio="xMidYMid slice">
          <Sky id="mob" width={390} height={740} moonY={0.3} />
          <g data-layer="street">
            <polygon points="0,620 390,620 390,740 0,740" fill="#3a332c" />
            <polygon points="40,740 350,740 230,500 160,500" fill="#242b40" />
          </g>
          <g data-layer="buildings">
            {mobileBuildings.map((spec) => (
              <Building key={`${spec.x}-${spec.fill}`} spec={spec} />
            ))}
          </g>
          <g data-layer="life">
            <Tree x={300} y={690} scale={0.62} />
            {mobilePeople.map((person) => (
              <Person key={`${person.x}-${person.shirt}`} person={person} />
            ))}
          </g>
          <g data-layer="festive">
            <Bunting x1={16} x2={374} y={248} count={8} />
            <Lights x1={10} x2={380} y={286} dip={42} count={9} />
          </g>
        </svg>
      </div>
    </div>
  );
}
