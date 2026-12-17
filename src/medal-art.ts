import type { Category, Medal, Rarity } from "./medals";

const INK = "#17171d";
const CREAM = "#fff6eb";
const WHITE = "#ffffff";
const YELLOW = "#f9c846";
const ORANGE = "#ff8c37";
const BLUE = "#338eda";
const SKY = "#8fd3ff";
const TEAL = "#33d6a6";
const RED = "#ec3750";
const STEEL = "#d9e2ec";
const NAVY = "#1f2a44";

const mark =
  "M115.103 48.3682C115.103 47.1299 113.989 46.1892 112.769 46.3965L81.6652 51.6777C80.7036 51.8409 80 52.6741 80 53.6494V205.085C80 206.189 80.8954 207.085 82 207.085H113.103C114.208 207.085 115.103 206.189 115.103 205.085V148.397C115.103 131.127 124.261 120.429 131.892 120.429C138.76 120.429 140.744 127.307 140.744 137.699V205.085C140.744 206.189 141.639 207.085 142.744 207.085H174C175.105 207.085 176 206.189 176 205.085V132.656C176 109.12 167.148 93.9892 144.102 93.9892C134.852 93.9892 125.825 96.2163 118.633 101.146C117.205 102.125 115.103 101.161 115.103 99.4284V48.3682Z";

type BadgeShape = "circle" | "scallop" | "squircle" | "burst";

const BADGE_CX = 120;
const BADGE_CY = 208;
const RIBBON_PATH = "M88 16 H152 L168 158 H72 Z";

function makePoints(
  cx: number,
  cy: number,
  points: number,
  radius: (index: number) => number,
  start = -Math.PI / 2,
): string {
  const parts: string[] = [];

  for (let i = 0; i < points; i += 1) {
    const angle = start + (i / points) * Math.PI * 2;
    const r = radius(i);
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;

    parts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }

  return `${parts.join(" ")} Z`;
}

const SCALLOP_PATH = makePoints(
  BADGE_CX,
  BADGE_CY,
  120,
  (i) => 82 + Math.cos((i / 120) * Math.PI * 2 * 12) * 4,
);

const BURST_PATH = makePoints(BADGE_CX, BADGE_CY, 24, (i) =>
  i % 2 === 0 ? 90 : 74,
);

function gearPath(
  cx: number,
  cy: number,
  teeth: number,
  outer: number,
  inner: number,
): string {
  const parts: string[] = [];
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i += 1) {
    const center = i * step - Math.PI / 2;
    const angles = [
      center - step * 0.2,
      center + step * 0.2,
      center + step * 0.5,
    ];
    const radii = [outer, outer, inner];

    for (let j = 0; j < 3; j += 1) {
      const x = cx + Math.cos(angles[j]) * radii[j];
      const y = cy + Math.sin(angles[j]) * radii[j];

      parts.push(
        `${parts.length === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`,
      );
    }
  }

  return `${parts.join(" ")} Z`;
}

function star(
  cx: number,
  cy: number,
  size: number,
  fill = YELLOW,
  strokeWidth = 3.5,
): string {
  const k = size * 0.24;
  const d = `M${cx} ${cy - size} Q${cx + k} ${cy - k} ${cx + size} ${cy} Q${cx + k} ${cy + k} ${cx} ${cy + size} Q${cx - k} ${cy + k} ${cx - size} ${cy} Q${cx - k} ${cy - k} ${cx} ${cy - size} Z`;

  return `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${strokeWidth}" stroke-linejoin="round"/>`;
}

function fiveStar(
  cx: number,
  cy: number,
  size: number,
  fill: string,
  strokeWidth = 4,
): string {
  const pts: string[] = [];

  for (let i = 0; i < 10; i += 1) {
    const angle = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    const r = i % 2 === 0 ? size : size * 0.45;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;

    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }

  return `<path d="${pts.join(" ")} Z" fill="${fill}" stroke="${INK}" stroke-width="${strokeWidth}" stroke-linejoin="round"/>`;
}

function faceShape(shape: BadgeShape): string {
  if (shape === "squircle") {
    return `<rect x="57" y="145" width="126" height="126" rx="24"/>`;
  }

  return `<circle cx="${BADGE_CX}" cy="${BADGE_CY}" r="63"/>`;
}

function outerShape(shape: BadgeShape, fill: string, stroke: string): string {
  if (shape === "scallop") {
    return `<path d="${SCALLOP_PATH}" fill="${fill}" stroke="${stroke}" stroke-width="5" stroke-linejoin="round"/>`;
  }

  if (shape === "squircle") {
    return `<rect x="42" y="130" width="156" height="156" rx="34" fill="${fill}" stroke="${stroke}" stroke-width="5"/>`;
  }

  if (shape === "burst") {
    return `<path d="${BURST_PATH}" fill="${fill}" stroke="${stroke}" stroke-width="5" stroke-linejoin="round"/>`;
  }

  return `<circle cx="${BADGE_CX}" cy="${BADGE_CY}" r="80" fill="${fill}" stroke="${stroke}" stroke-width="5"/>`;
}

function innerShape(
  shape: BadgeShape,
  fill: string,
  stroke: string | null,
): string {
  const strokeAttrs = stroke
    ? ` stroke="${stroke}" stroke-width="4.5"`
    : "";

  if (shape === "squircle") {
    return `<rect x="57" y="145" width="126" height="126" rx="24" fill="${fill}"${strokeAttrs}/>`;
  }

  return `<circle cx="${BADGE_CX}" cy="${BADGE_CY}" r="63" fill="${fill}"${strokeAttrs}/>`;
}

function dashedRing(shape: BadgeShape): string {
  const attrs = `fill="none" stroke="${CREAM}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="0 10.5" opacity="0.9"`;

  if (shape === "squircle") {
    return `<rect x="51" y="139" width="138" height="138" rx="27" ${attrs}/>`;
  }

  if (shape === "burst") {
    return `<circle cx="${BADGE_CX}" cy="${BADGE_CY}" r="69.5" ${attrs}/>`;
  }

  return `<circle cx="${BADGE_CX}" cy="${BADGE_CY}" r="71" ${attrs}/>`;
}

function badgeShapeFor(category: Category): BadgeShape {
  if (category === "community") {
    return "scallop";
  }

  if (category === "events") {
    return "squircle";
  }

  if (category === "special") {
    return "burst";
  }

  return "circle";
}

function innerColorFor(medal: Medal): string {
  if (medal.slug === "night-owl") {
    return NAVY;
  }

  if (medal.slug === "hall-of-fame") {
    return YELLOW;
  }

  return CREAM;
}

function iconFor(slug: string): string {
  switch (slug) {
    case "first-ship":
      return `
        <g transform="rotate(35) scale(0.9)">
          <path d="M-9 18 C-12 31 -5 42 0 49 C5 42 12 31 9 18 Z" fill="${YELLOW}" />
          <path d="M-4 20 C-5 29 -2 36 0 40 C2 36 5 29 4 20 Z" fill="${RED}" stroke="none"/>
          <path d="M-13 4 L-29 23 L-13 19 Z" fill="${RED}" />
          <path d="M13 4 L29 23 L13 19 Z" fill="${RED}" />
          <path d="M0 -44 C16 -31 20 -6 14 20 H-14 C-20 -6 -16 -31 0 -44 Z" fill="${WHITE}" />
          <path d="M0 -44 C8 -37 13 -28 15 -17 H-15 C-13 -28 -8 -37 0 -44 Z" fill="${RED}" />
          <circle cx="0" cy="-4" r="8" fill="${SKY}" />
          <circle cx="-2.5" cy="-6.5" r="2" fill="${WHITE}" stroke="none"/>
        </g>
        ${star(-38, -32, 6, YELLOW, 3.5)}
        <circle cx="37" cy="30" r="3" fill="${SKY}" stroke="${INK}" stroke-width="3"/>
      `;

    case "night-owl":
      return `
        ${star(-38, -34, 6, YELLOW, 3)}
        ${star(38, -28, 5, CREAM, 3)}
        <circle cx="36" cy="32" r="2.5" fill="${YELLOW}" stroke="none"/>
        <path d="M-24 -24 L-32 -42 L-11 -31 Z" fill="${CREAM}" />
        <path d="M24 -24 L32 -42 L11 -31 Z" fill="${CREAM}" />
        <path d="M0 -34 C22 -34 34 -16 30 6 C36 22 22 38 0 38 C-22 38 -36 22 -30 6 C-34 -16 -22 -34 0 -34 Z" fill="${CREAM}" />
        <path d="M-27 12 C-22 23 -17 29 -9 33" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M27 12 C22 23 17 29 9 33" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="-13" cy="-8" r="14" fill="${YELLOW}" />
        <circle cx="13" cy="-8" r="14" fill="${YELLOW}" />
        <circle cx="-13" cy="-8" r="6.5" fill="${INK}" stroke="none"/>
        <circle cx="13" cy="-8" r="6.5" fill="${INK}" stroke="none"/>
        <circle cx="-15" cy="-10" r="2" fill="${CREAM}" stroke="none"/>
        <circle cx="11" cy="-10" r="2" fill="${CREAM}" stroke="none"/>
        <path d="M0 2 L8 12 L0 20 L-8 12 Z" fill="${ORANGE}" fill-opacity="1"  stroke-width="4.5"/>
        <path d="M-8 29 Q-4 33 0 29 Q4 33 8 29" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      `;

    case "club-starter":
      return `
        <path d="M-42 26 C-22 18 22 18 42 26 L42 42 C20 46 -20 46 -42 42 Z" fill="${TEAL}" />
        <path d="M-28 33 l-3 -6 M-28 33 l2 -7 M28 33 l3 -6 M28 33 l-2 -7" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M-14 30 V-36" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M-14 -36 C2 -42 14 -30 38 -38 L38 2 C14 10 2 -2 -14 4 Z" fill="${RED}" />
        <g transform="translate(-3.9 -33.7) scale(0.14)">
          <path d="${mark}" fill="${CREAM}" stroke="none"/>
        </g>
        ${star(-34, -30, 7, YELLOW, 3.5)}
      `;

    case "workshop-host":
      return `
        <rect x="-12" y="-46" width="24" height="12" rx="4" fill="${YELLOW}"  stroke-width="4.5"/>
        <path d="M-22 14 L-36 46 M22 14 L36 46" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>
        <rect x="-38" y="-36" width="76" height="52" rx="7" fill="${WHITE}" />
        <path d="M-16 -26 L-28 -10 L-16 6" fill="none" stroke="${BLUE}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M7 -28 L-7 8" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
        <path d="M16 -26 L28 -10 L16 6" fill="none" stroke="${RED}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        ${star(-37, -41, 6, YELLOW, 3)}
      `;

    case "first-responder":
      return `
        <path d="M-29 -42 H-1 C6 -42 12 -36 12 -29 V-17 C12 -10 6 -4 -1 -4 H-16 L-34 10 L-28 -4 C-36 -6 -42 -12 -42 -19 V-29 C-42 -36 -36 -42 -29 -42 Z" fill="${BLUE}" />
        <text x="-15" y="-14" text-anchor="middle" font-family="'Phantom Sans', system-ui, sans-serif" font-size="27" font-weight="700" fill="${CREAM}" stroke="none">?</text>
        <path d="M2 -10 H34 C41 -10 47 -4 47 3 V15 C47 22 41 28 34 28 H26 L40 42 L16 28 H2 C-5 28 -11 22 -11 15 V3 C-11 -4 -5 -10 2 -10 Z" fill="${RED}" />
        <path d="M4 9 L14 19 L30 2" fill="none" stroke="${CREAM}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
        ${star(38, -36, 8, YELLOW, 3.5)}
      `;

    case "counterspell":
      return `
        ${star(-39, -37, 6, YELLOW, 3.5)}
        ${star(39, -33, 5, TEAL, 3)}
        <path d="M-34 -20 H34 C46 -20 50 -8 46 6 L38 28 C34 38 22 38 16 28 L8 16 H-8 L-16 28 C-22 38 -34 38 -38 28 L-46 6 C-50 -8 -46 -20 -34 -20 Z" fill="${CREAM}" />
        <rect x="-34" y="-9" width="20" height="7" rx="2" fill="${INK}" stroke="none"/>
        <rect x="-27.5" y="-15.5" width="7" height="20" rx="2" fill="${INK}" stroke="none"/>
        <circle cx="22" cy="-13" r="4.5" fill="${YELLOW}" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="33" cy="-2" r="4.5" fill="${RED}" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="11" cy="-2" r="4.5" fill="${TEAL}" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="22" cy="9" r="4.5" fill="${BLUE}" stroke="${INK}" stroke-width="3.5"/>
        <path d="M-5 4 H5 M-3 10 H3" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      `;

    case "ten-ships":
      return `
        <text x="0" y="26" text-anchor="middle" font-family="'Phantom Sans', system-ui, sans-serif" font-size="70" font-weight="700" fill="${RED}" stroke="${INK}" stroke-width="5" stroke-linejoin="round" paint-order="stroke">10</text>
        <path d="M-36 36 q9 -8 18 0 t18 0 t18 0 t18 0" fill="none" stroke="${BLUE}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
        ${star(38, -35, 8, YELLOW, 3.5)}
      `;

    case "mentor":
      return `
        <path d="M-38 42 C-38 18 -30 6 -17 6 C-4 6 4 18 4 42 Z" fill="${BLUE}" />
        <circle cx="-17" cy="-6" r="14" fill="${BLUE}" />
        <circle cx="-22" cy="-8" r="2.1" fill="${INK}" stroke="none"/>
        <circle cx="-12" cy="-8" r="2.1" fill="${INK}" stroke="none"/>
        <path d="M-23 -1 Q-17 4 -11 -1" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M8 42 C8 26 14 16 24 16 C34 16 40 26 40 42 Z" fill="${YELLOW}" />
        <circle cx="24" cy="8" r="10.5" fill="${YELLOW}" />
        <circle cx="20.5" cy="7" r="1.8" fill="${INK}" stroke="none"/>
        <circle cx="27.5" cy="7" r="1.8" fill="${INK}" stroke="none"/>
        <path d="M20 12 Q24 15 28 12" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
        <g transform="translate(5 -39) scale(0.8)">
          <path d="M0 2 C0 -6 -10 -8 -15 -2 C-20 4 -10 12 0 20 C10 12 20 4 15 -2 C10 -8 0 -6 0 2 Z" fill="${RED}" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
        </g>
        ${star(-39, -35, 6, YELLOW, 3.5)}
        ${star(40, -28, 5, TEAL, 3)}
      `;

    case "scrapyard":
      return `
        <path d="${gearPath(0, 0, 8, 42, 32)}" fill="${YELLOW}" />
        <circle cx="0" cy="0" r="16" fill="${CREAM}" />
        <g transform="rotate(42)">
          <path d="M0 42 V-8" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>
          <path d="M0 42 V-8" fill="none" stroke="${STEEL}" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M-9 -44 H-2 V-28 H2 V-44 H9 C18 -40 23 -30 22 -20 C21 -8 12 0 0 0 C-12 0 -21 -8 -22 -20 C-23 -30 -18 -40 -9 -44 Z" fill="${STEEL}" />
        </g>
        <g transform="rotate(-42)">
          <path d="M0 42 V-16" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>
          <path d="M0 42 V-16" fill="none" stroke="${ORANGE}" stroke-width="6.5" stroke-linecap="round"/>
          <rect x="-23" y="-37" width="46" height="21" rx="5" fill="${STEEL}" />
        </g>
      `;

    case "upstream":
      return `
        <path d="M-38 34 C-38 8 -28 -8 -8 -8" fill="none" stroke="${INK}" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M38 28 C38 10 30 4 10 4" fill="none" stroke="${INK}" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M-10 46 V-4 H-28 L0 -46 L28 -4 H10 V46 Z" fill="${BLUE}" />
        <circle cx="-38" cy="34" r="7.5" fill="${YELLOW}" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="38" cy="28" r="7" fill="${TEAL}" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="0" cy="24" r="5" fill="${YELLOW}" stroke="${INK}" stroke-width="4"/>
        ${star(37, -36, 7, YELLOW, 3.5)}
      `;

    case "outpost":
      return `
        <path d="M-44 36 H44" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M-10 -34 V-48" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M-10 -48 L6 -44 L-10 -38 Z" fill="${TEAL}"  stroke-width="4.5"/>
        <path d="M-40 36 L-10 -34 L20 36 Z" fill="${YELLOW}" />
        <path d="M-22 36 L-10 0 L2 36 Z" fill="${RED}"  stroke-width="4.5"/>
        <path d="M24 38 L44 30 M24 30 L44 38" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
        <path d="M34 32 C21 24 23 10 33 0 C35 10 45 14 43 24 C42 29 38 32 34 32 Z" fill="${RED}"  stroke-width="4.5"/>
        <path d="M34 28 C28 23 29 15 34 8 C38 15 40 22 34 28 Z" fill="${YELLOW}" stroke="none"/>
        <path d="M36 -44 A13 13 0 1 0 48 -22 A10 10 0 1 1 36 -44 Z" fill="${YELLOW}"  stroke-width="4.5"/>
        ${star(-38, -34, 6, YELLOW, 3.5)}
      `;

    case "hall-of-fame":
      return `
        <circle cx="38" cy="-38" r="3.5" fill="${RED}" stroke="${INK}" stroke-width="3"/>
        <circle cx="-36" cy="-36" r="3.5" fill="${BLUE}" stroke="${INK}" stroke-width="3"/>
        <circle cx="38" cy="28" r="3" fill="${TEAL}" stroke="${INK}" stroke-width="3"/>
        <circle cx="-38" cy="30" r="3" fill="${RED}" stroke="${INK}" stroke-width="3"/>
        <path d="M-24 -28 C-42 -28 -42 -2 -18 -2" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M24 -28 C42 -28 42 -2 18 -2" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M-26 -32 H26 V-8 C26 12 14 24 6 27 V34 H-6 V27 C-14 24 -26 12 -26 -8 Z" fill="${CREAM}" />
        <rect x="-22" y="34" width="44" height="10" rx="3" fill="${CREAM}" />
        ${fiveStar(0, -8, 12, RED, 4)}
      `;

    default:
      return star(0, 0, 22, YELLOW, 5);
  }
}

const rarityCount: Record<Rarity, number> = {
  common: 1,
  rare: 2,
  epic: 3,
  legendary: 4,
};

const sparkleSpots: Array<[number, number, number, number]> = [
  [28, 132, 9, 12],
  [212, 130, 8, -8],
  [26, 268, 8, 10],
  [214, 270, 9, -14],
];

export function medalArt(medal: Medal, id: string): string {
  const shape = badgeShapeFor(medal.category);
  const inner = innerColorFor(medal);
  const sparkles = sparkleSpots
    .slice(0, rarityCount[medal.rarity])
    .map(([x, y, size, rotation]) => {
      const k = size * 0.24;
      const d = `M0 ${-size} Q${k} ${-k} ${size} 0 Q${k} ${k} 0 ${size} Q${-k} ${k} ${-size} 0 Q${-k} ${-k} 0 ${-size} Z`;

      return `<path transform="translate(${x} ${y}) rotate(${rotation})" d="${d}" fill="${YELLOW}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;
    })
    .join("");

  return `
    <svg
      class="medal-art"
      viewBox="0 0 240 320"
      role="img"
      aria-label="${medal.name} medal"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id="ribbon-${id}">
          <path d="${RIBBON_PATH}"/>
        </clipPath>
        <clipPath id="face-${id}">
          ${faceShape(shape)}
        </clipPath>
      </defs>

      <g transform="translate(4 6)" fill="${INK}" opacity="0.16">
        <path d="${RIBBON_PATH}"/>
        <rect x="90" y="4" width="60" height="22" rx="7"/>
        ${outerShape(shape, INK, INK)}
      </g>

      <path d="${RIBBON_PATH}" fill="${medal.ribbon}"/>
      <g clip-path="url(#ribbon-${id})">
        <rect x="94" y="12" width="6" height="150" fill="${CREAM}"/>
        <rect x="111" y="12" width="18" height="150" fill="${CREAM}"/>
        <rect x="140" y="12" width="6" height="150" fill="${CREAM}"/>
      </g>
      <path d="${RIBBON_PATH}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>

      <rect x="90" y="4" width="60" height="22" rx="7" fill="${CREAM}" stroke="${INK}" stroke-width="4.5"/>
      <text
        x="120"
        y="19.4"
        text-anchor="middle"
        font-family="'Phantom Sans', system-ui, sans-serif"
        font-size="11.5"
        font-weight="700"
        letter-spacing="0.8"
        fill="${INK}"
      >No.${medal.number}</text>

      ${outerShape(shape, medal.ribbon, INK)}
      ${dashedRing(shape)}

      ${innerShape(shape, inner, null)}
      <g clip-path="url(#face-${id})">
        <g transform="translate(${BADGE_CX} ${BADGE_CY})" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          ${iconFor(medal.slug)}
        </g>
      </g>
      ${innerShape(shape, "none", INK)}

      ${sparkles}
    </svg>
  `;
}
