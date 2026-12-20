import type { Ornament, Palette } from "@/lib/templates";
import type { ReactNode } from "react";

/* All ornaments are drawn on a 540 x 960 canvas (9:16). */
export const W = 540;
export const H = 960;

export interface Padding { top: number; side: number; bottom: number }

export const ORNAMENT_PADDING: Record<Ornament, Padding> = {
  royal: { top: 150, side: 70, bottom: 90 },
  classic: { top: 70, side: 64, bottom: 70 },
  marigold: { top: 150, side: 60, bottom: 70 },
  temple: { top: 175, side: 66, bottom: 80 },
  jaali: { top: 150, side: 78, bottom: 90 },
  pastel: { top: 110, side: 64, bottom: 110 },
  madhubani: { top: 80, side: 74, bottom: 80 },
  mandap: { top: 170, side: 92, bottom: 110 },
  paisley: { top: 100, side: 68, bottom: 100 },
  peacock: { top: 120, side: 64, bottom: 250 },
  lights: { top: 120, side: 60, bottom: 80 },
  photo: { top: 60, side: 56, bottom: 60 },
  velvet: { top: 90, side: 66, bottom: 90 },
  floralArch: { top: 150, side: 76, bottom: 80 },
  minimal: { top: 80, side: 64, bottom: 80 },
  polaroid: { top: 60, side: 56, bottom: 60 },
  palace: { top: 80, side: 60, bottom: 230 },
  diya: { top: 80, side: 60, bottom: 150 },
  balloons: { top: 150, side: 60, bottom: 70 },
  jungle: { top: 140, side: 70, bottom: 130 },
  crown: { top: 80, side: 64, bottom: 80 },
  confetti: { top: 80, side: 56, bottom: 80 },
  garden: { top: 130, side: 64, bottom: 120 },
  kalash: { top: 70, side: 64, bottom: 80 },
  collage: { top: 50, side: 50, bottom: 50 },
  garland: { top: 60, side: 60, bottom: 60 },
  lotus: { top: 60, side: 60, bottom: 160 },
  plain: { top: 60, side: 60, bottom: 60 },
};

/* ---------- small shape helpers ---------- */
function Flower({ x, y, r, c, c2, petals = 8 }: { x: number; y: number; r: number; c: string; c2: string; petals?: number }) {
  const ps: ReactNode[] = [];
  for (let i = 0; i < petals; i++) {
    const a = (i * 360) / petals;
    ps.push(<ellipse key={i} cx={x} cy={y - r * 0.55} rx={r * 0.32} ry={r * 0.55} fill={c} transform={`rotate(${a} ${x} ${y})`} />);
  }
  return <g>{ps}<circle cx={x} cy={y} r={r * 0.28} fill={c2} /></g>;
}

function Marigold({ x, y, r, c, c2 }: { x: number; y: number; r: number; c: string; c2: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={c} />
      <circle cx={x} cy={y} r={r * 0.72} fill={c2} opacity={0.55} />
      <circle cx={x} cy={y} r={r * 0.4} fill={c} />
    </g>
  );
}

function Leaf({ x, y, s, rot, c }: { x: number; y: number; s: number; rot: number; c: string }) {
  return <path d={`M0 0 C ${s * 0.5} ${-s * 0.4}, ${s} ${-s * 0.2}, ${s * 1.3} 0 C ${s} ${s * 0.2}, ${s * 0.5} ${s * 0.4}, 0 0 Z`} fill={c} transform={`translate(${x} ${y}) rotate(${rot})`} />;
}

function Paisley({ x, y, s, rot, c, c2 }: { x: number; y: number; s: number; rot: number; c: string; c2: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 C 30 -10, 40 -45, 15 -60 C -5 -70, -30 -50, -20 -25 C -12 -8, 10 -15, 5 -30" fill="none" stroke={c} strokeWidth={4} />
      <path d="M0 0 C 25 -8, 33 -40, 13 -52 C -2 -60, -24 -44, -16 -24" fill={c2} opacity={0.35} />
      <circle cx={2} cy={-34} r={5} fill={c} />
    </g>
  );
}

function Feather({ x, y, s, rot, c, c2 }: { x: number; y: number; s: number; rot: number; c: string; c2: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <line x1={0} y1={0} x2={0} y2={-150} stroke={c2} strokeWidth={2} />
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={i} x1={0} y1={-20 - i * 8} x2={i % 2 ? 26 : -26} y2={-36 - i * 8} stroke={c2} strokeWidth={1.4} opacity={0.8} />
      ))}
      <ellipse cx={0} cy={-150} rx={26} ry={34} fill={c2} />
      <ellipse cx={0} cy={-146} rx={17} ry={23} fill={c} />
      <ellipse cx={0} cy={-142} rx={9} ry={12} fill="#0b2a6b" />
    </g>
  );
}

function Diya({ x, y, s, c, flame }: { x: number; y: number; s: number; c: string; flame: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={-30} rx={22} ry={30} fill={flame} opacity={0.18} />
      <path d="M0 -42 C 8 -30, 8 -20, 0 -14 C -8 -20, -8 -30, 0 -42 Z" fill={flame} />
      <path d="M0 -34 C 4 -27, 4 -21, 0 -17 C -4 -21, -4 -27, 0 -34 Z" fill="#fff3b0" />
      <path d="M-34 -12 Q 0 26 34 -12 Q 28 -8 0 -8 Q -28 -8 -34 -12 Z" fill={c} />
      <path d="M-30 -10 Q 0 18 30 -10" fill="none" stroke="#00000033" strokeWidth={2} />
    </g>
  );
}

function Balloon({ x, y, s, c }: { x: number; y: number; s: number; c: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 40 C -8 70, 10 90, -2 130" stroke="#00000044" strokeWidth={1.5} fill="none" />
      <ellipse cx={0} cy={0} rx={30} ry={38} fill={c} />
      <path d="M-4 37 L 4 37 L 0 44 Z" fill={c} />
      <ellipse cx={-10} cy={-14} rx={6} ry={10} fill="#ffffff" opacity={0.45} />
    </g>
  );
}

function Star({ x, y, r, c }: { x: number; y: number; r: number; c: string }) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * 0.45 : r;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${x + rr * Math.cos(a)},${y + rr * Math.sin(a)}`);
  }
  return <polygon points={pts.join(" ")} fill={c} />;
}

function Lotus({ x, y, s, c, c2 }: { x: number; y: number; s: number; c: string; c2: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 C -20 -20, -20 -50, 0 -70 C 20 -50, 20 -20, 0 0 Z" fill={c} />
      <path d="M0 0 C -30 -10, -50 -35, -45 -55 C -25 -50, -8 -30, 0 0 Z" fill={c} opacity={0.85} />
      <path d="M0 0 C 30 -10, 50 -35, 45 -55 C 25 -50, 8 -30, 0 0 Z" fill={c} opacity={0.85} />
      <path d="M0 0 C -40 0, -70 -15, -75 -30 C -50 -32, -20 -18, 0 0 Z" fill={c2} />
      <path d="M0 0 C 40 0, 70 -15, 75 -30 C 50 -32, 20 -18, 0 0 Z" fill={c2} />
    </g>
  );
}

function Kalash({ x, y, s, c, c2 }: { x: number; y: number; s: number; c: string; c2: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Leaf x={-4} y={-58} s={22} rot={-150} c="#2e7d32" />
      <Leaf x={4} y={-58} s={22} rot={-30} c="#2e7d32" />
      <Leaf x={0} y={-60} s={20} rot={-90} c="#388e3c" />
      <circle cx={0} cy={-70} r={14} fill="#c98a3a" />
      <rect x={-18} y={-58} width={36} height={8} rx={3} fill={c} />
      <path d="M-14 -50 C -46 -40, -46 20, -18 30 L 18 30 C 46 20, 46 -40, 14 -50 Z" fill={c} />
      <path d="M-36 -10 L 36 -10" stroke={c2} strokeWidth={4} />
      <text x={0} y={14} textAnchor="middle" fontSize={20} fill={c2} fontFamily="serif">卐</text>
      <rect x={-22} y={30} width={44} height={8} rx={3} fill={c2} />
    </g>
  );
}

/* Religion symbol shown at the top of most cards */
export function ReligionSymbol({ symbol, color, size = 70 }: { symbol: string; color: string; size?: number }) {
  if (symbol === "crescent") {
    return (
      <svg width={size} height={size} viewBox="-50 -50 100 100">
        <path d="M10 -38 A 40 40 0 1 0 10 38 A 31 31 0 1 1 10 -38 Z" fill={color} />
        <Star x={20} y={-4} r={14} c={color} />
      </svg>
    );
  }
  if (symbol === "chakra") {
    return (
      <svg width={size} height={size} viewBox="-50 -50 100 100">
        <circle r={40} fill="none" stroke={color} strokeWidth={6} />
        <circle r={9} fill={color} />
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 45})`}>
            <line x1={0} y1={-9} x2={0} y2={-38} stroke={color} strokeWidth={4} />
            <circle cx={0} cy={-46} r={4} fill={color} />
          </g>
        ))}
      </svg>
    );
  }
  if (symbol === "jain") {
    return (
      <svg width={size} height={size * 1.15} viewBox="-50 -62 100 115">
        {/* Jain emblem simplified: swastik, three dots, crescent, palm with wheel */}
        <path d="M-28 -50 A 28 12 0 0 0 28 -50" fill="none" stroke={color} strokeWidth={3} />
        <circle cx={0} cy={-56} r={3} fill={color} />
        <circle cx={-12} cy={-38} r={3.5} fill={color} />
        <circle cx={0} cy={-38} r={3.5} fill={color} />
        <circle cx={12} cy={-38} r={3.5} fill={color} />
        <path d="M-22 50 L -22 0 C -22 -10, -14 -10, -14 0 L -14 -14 C -14 -24, -6 -24, -6 -14 L -6 -20 C -6 -30, 2 -30, 2 -20 L 2 -14 C 2 -24, 10 -24, 10 -14 L 10 6 C 14 -2, 24 0, 22 10 L 14 36 C 10 46, 4 50, 0 50 Z" fill="none" stroke={color} strokeWidth={3} strokeLinejoin="round" />
        <circle cx={-3} cy={20} r={10} fill="none" stroke={color} strokeWidth={2.5} />
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1={-3} y1={20} x2={-3 + 10 * Math.cos((i * Math.PI) / 4)} y2={20 + 10 * Math.sin((i * Math.PI) / 4)} stroke={color} strokeWidth={1.5} />
        ))}
      </svg>
    );
  }
  // Hindu: Om with rays
  return (
    <svg width={size} height={size} viewBox="-50 -50 100 100">
      {Array.from({ length: 16 }).map((_, i) => (
        <line key={i} x1={0} y1={-34} x2={0} y2={-46} stroke={color} strokeWidth={2.4} transform={`rotate(${i * 22.5})`} />
      ))}
      <circle r={31} fill="none" stroke={color} strokeWidth={2.5} />
      <text x={0} y={17} textAnchor="middle" fontSize={44} fill={color} style={{ fontFamily: "var(--font-deva), serif" }}>ॐ</text>
    </svg>
  );
}

/* ---------- ornaments (full card overlays) ---------- */
export function OrnamentLayer({ ornament, p }: { ornament: Ornament; p: Palette }) {
  const svg = (children: ReactNode) => (
    <svg className="orn" viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden>
      {children}
    </svg>
  );

  switch (ornament) {
    case "royal": {
      const arches = [0, 1, 2, 3, 4];
      return svg(
        <>
          <rect x={18} y={18} width={W - 36} height={H - 36} fill="none" stroke={p.accent} strokeWidth={3} />
          <rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke={p.accent} strokeWidth={1.2} />
          {arches.map((i) => {
            const x = 50 + i * 88;
            return (
              <g key={i}>
                <path d={`M${x} 130 L${x} 80 Q ${x} 44 ${x + 44} 36 Q ${x + 88} 44 ${x + 88} 80 L ${x + 88} 130`} fill="none" stroke={p.accent} strokeWidth={2.5} />
                <path d={`M${x + 12} 130 L${x + 12} 84 Q ${x + 12} 58 ${x + 44} 52 Q ${x + 76} 58 ${x + 76} 84 L ${x + 76} 130`} fill={p.accent} opacity={0.12} />
                <circle cx={x + 44} cy={30} r={4} fill={p.accent} />
              </g>
            );
          })}
          <line x1={40} y1={132} x2={W - 40} y2={132} stroke={p.accent} strokeWidth={2} />
          {[0, 1].map((s) => (
            <g key={s} transform={s ? `translate(${W} 0) scale(-1 1)` : undefined}>
              <path d="M40 900 q 20 -50 60 -40 q 30 8 40 -10 q 10 25 -20 40 q -30 10 -80 10 z" fill={p.accent} opacity={0.6} />
              <circle cx={60} cy={860} r={6} fill={p.accent2} />
            </g>
          ))}
        </>
      );
    }
    case "classic":
      return svg(
        <>
          <rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke={p.accent} strokeWidth={6} />
          <rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke={p.accent} strokeWidth={1.5} strokeDasharray="6 4" />
          {[[34, 34], [W - 34, 34], [34, H - 34], [W - 34, H - 34]].map(([x, y], i) => (
            <Flower key={i} x={x} y={y} r={26} c={p.accent} c2={p.bg} />
          ))}
        </>
      );
    case "marigold": {
      const strands = [60, 150, 270, 390, 480];
      return svg(
        <>
          <path d={`M0 20 Q ${W / 2} 120 ${W} 20`} fill="none" stroke="#2e7d32" strokeWidth={3} />
          {Array.from({ length: 22 }).map((_, i) => {
            const tt = i / 21;
            const x = tt * W;
            const y = 20 + 4 * 100 * tt * (1 - tt);
            return <Marigold key={i} x={x} y={y} r={13} c={i % 2 ? p.accent : "#ffb300"} c2={p.accent2} />;
          })}
          {strands.map((x, j) => (
            <g key={j}>
              {Array.from({ length: j % 2 ? 4 : 6 }).map((_, i) => (
                <Marigold key={i} x={x} y={20 + 4 * 100 * (x / W) * (1 - x / W) + 22 + i * 20} r={9} c={i % 2 ? "#ffb300" : p.accent} c2={p.accent2} />
              ))}
            </g>
          ))}
          {Array.from({ length: 12 }).map((_, i) => (
            <Leaf key={i} x={i * 48 + 10} y={H - 20} s={26} rot={-60 - (i % 3) * 20} c="#4c8c2b" />
          ))}
          <rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke={p.accent} strokeWidth={2} />
        </>
      );
    }
    case "temple":
      return svg(
        <>
          <path d={`M170 160 L 190 120 L 205 120 L 220 80 L 235 80 L 250 40 L 290 40 L 305 80 L 320 80 L 335 120 L 350 120 L 370 160 Z`} fill={p.accent} opacity={0.9} />
          <rect x={258} y={20} width={24} height={20} rx={6} fill={p.accent} />
          {[0, 1, 2].map((i) => (
            <line key={i} x1={190 + i * 15} y1={120 - i * 40} x2={350 - i * 15} y2={120 - i * 40} stroke={p.bg} strokeWidth={2} />
          ))}
          <path d="M250 160 L 250 130 Q 270 112 290 130 L 290 160 Z" fill={p.bg} />
          {[0, 1].map((s) => (
            <g key={s} transform={s ? `translate(${W} 0) scale(-1 1)` : undefined}>
              <Leaf x={20} y={170} s={90} rot={-75} c={p.accent2} />
              <Leaf x={30} y={175} s={80} rot={-55} c={p.accent2} />
              <Leaf x={20} y={180} s={70} rot={-35} c={p.accent2} />
            </g>
          ))}
          {Array.from({ length: 26 }).map((_, i) => (
            <g key={i}>
              <circle cx={20 + i * 20} cy={H - 24} r={3} fill={p.accent} />
              <circle cx={20 + i * 20} cy={24 + 0} r={0} fill={p.accent} />
            </g>
          ))}
          {Array.from({ length: 46 }).map((_, i) => (
            <g key={"v" + i}>
              <circle cx={22} cy={200 + i * 16} r={2.5} fill={p.accent} />
              <circle cx={W - 22} cy={200 + i * 16} r={2.5} fill={p.accent} />
            </g>
          ))}
          <rect x={10} y={H - 50} width={W - 20} height={6} fill={p.accent} />
          <rect x={10} y={H - 40} width={W - 20} height={2} fill={p.accent2} />
        </>
      );
    case "jaali": {
      const archD = `M60 ${H - 50} L60 260 Q 60 120 ${W / 2} 70 Q ${W - 60} 120 ${W - 60} 260 L ${W - 60} ${H - 50} Z`;
      return svg(
        <>
          <defs>
            <pattern id="jl" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M14 0 L28 14 L14 28 L0 14 Z" fill="none" stroke={p.accent} strokeWidth={1.2} opacity={0.5} />
              <circle cx={14} cy={14} r={2.5} fill={p.accent} opacity={0.5} />
            </pattern>
            <mask id="jm">
              <rect width={W} height={H} fill="white" />
              <path d={archD} fill="black" />
            </mask>
          </defs>
          <rect width={W} height={H} fill="url(#jl)" mask="url(#jm)" />
          <path d={archD} fill="none" stroke={p.accent} strokeWidth={4} />
          <path d={`M74 ${H - 62} L74 262 Q 74 136 ${W / 2} 86 Q ${W - 74} 136 ${W - 74} 262 L ${W - 74} ${H - 62} Z`} fill="none" stroke={p.accent} strokeWidth={1.2} />
          {[110, W - 110].map((x, i) => (
            <g key={i}>
              <line x1={x} y1={0} x2={x} y2={40} stroke={p.accent} strokeWidth={1.5} />
              <path d={`M${x - 12} 40 L ${x + 12} 40 L ${x + 16} 70 L ${x} 84 L ${x - 16} 70 Z`} fill={p.accent} opacity={0.85} />
              <circle cx={x} cy={62} r={5} fill={p.accent2} />
            </g>
          ))}
        </>
      );
    }
    case "pastel":
      return svg(
        <>
          <circle cx={40} cy={50} r={110} fill={p.accent} opacity={0.18} />
          <circle cx={110} cy={20} r={70} fill={p.accent2} opacity={0.2} />
          <circle cx={W - 40} cy={H - 40} r={120} fill={p.accent} opacity={0.16} />
          <circle cx={W - 120} cy={H - 10} r={70} fill={p.accent2} opacity={0.22} />
          <Flower x={70} y={70} r={42} c={p.accent} c2={p.accent2} petals={6} />
          <Flower x={140} y={40} r={26} c={p.accent} c2={p.bg} petals={6} />
          <Leaf x={20} y={130} s={60} rot={-20} c={p.accent2} />
          <Flower x={W - 70} y={H - 80} r={44} c={p.accent} c2={p.accent2} petals={6} />
          <Leaf x={W - 20} y={H - 150} s={60} rot={200} c={p.accent2} />
          <Flower x={W - 150} y={H - 40} r={24} c={p.accent} c2={p.bg} petals={6} />
        </>
      );
    case "madhubani":
      return svg(
        <>
          <rect x={16} y={16} width={W - 32} height={H - 32} fill="none" stroke={p.ink} strokeWidth={3} />
          <rect x={44} y={44} width={W - 88} height={H - 88} fill="none" stroke={p.ink} strokeWidth={3} />
          {Array.from({ length: 17 }).map((_, i) => (
            <g key={i}>
              <path d={`M${16 + i * 30} 16 l 15 28 l 15 -28`} fill={i % 2 ? p.accent : p.accent2} stroke={p.ink} strokeWidth={1.5} />
              <path d={`M${16 + i * 30} ${H - 16} l 15 -28 l 15 28`} fill={i % 2 ? p.accent2 : p.accent} stroke={p.ink} strokeWidth={1.5} />
            </g>
          ))}
          {Array.from({ length: 30 }).map((_, i) => (
            <g key={"s" + i}>
              <circle cx={30} cy={60 + i * 29} r={6} fill={i % 2 ? p.accent : p.accent2} stroke={p.ink} />
              <circle cx={W - 30} cy={60 + i * 29} r={6} fill={i % 2 ? p.accent2 : p.accent} stroke={p.ink} />
            </g>
          ))}
          {[0, 1].map((s) => (
            <g key={s} transform={s ? `translate(${W} ${H}) scale(-1 -1)` : undefined}>
              <path d="M70 110 q 40 -35 80 0 q -40 35 -80 0 z" fill={p.accent} stroke={p.ink} strokeWidth={2} />
              <path d="M150 110 l 18 -14 l 0 28 z" fill={p.accent2} stroke={p.ink} strokeWidth={2} />
              <circle cx={88} cy={106} r={4} fill={p.ink} />
              {[0, 1, 2].map((k) => <path key={k} d={`M${105 + k * 12} 98 q 6 12 0 24`} fill="none" stroke={p.ink} strokeWidth={1.5} />)}
            </g>
          ))}
        </>
      );
    case "mandap":
      return svg(
        <>
          <path d={`M60 160 Q ${W / 2} 40 ${W - 60} 160 Z`} fill={p.accent} />
          <path d={`M60 160 Q ${W / 2} 70 ${W - 60} 160`} fill="none" stroke={p.accent2} strokeWidth={4} />
          <circle cx={W / 2} cy={70} r={12} fill={p.accent2} />
          {Array.from({ length: 13 }).map((_, i) => (
            <path key={i} d={`M${70 + i * 33} 160 q 16 30 32 0`} fill={i % 2 ? p.accent2 : p.accent} />
          ))}
          {[60, W - 80].map((x, i) => (
            <g key={i}>
              <rect x={x} y={160} width={20} height={H - 260} fill={p.accent} />
              {Array.from({ length: 10 }).map((_, k) => <rect key={k} x={x - 4} y={200 + k * 64} width={28} height={6} fill={p.accent2} />)}
              <rect x={x - 10} y={H - 100} width={40} height={16} fill={p.accent} />
            </g>
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <Marigold key={i} x={70 + i * 50} y={H - 60} r={12} c={p.accent2} c2={p.accent} />
          ))}
        </>
      );
    case "paisley":
      return svg(
        <>
          {[[60, 80, 30], [130, 50, 70], [40, 170, -20], [W - 60, H - 80, 210], [W - 130, H - 50, 250], [W - 40, H - 170, 160], [W - 70, 90, 120], [70, H - 90, -60]].map(([x, y, r], i) => (
            <Paisley key={i} x={x} y={y} s={1.1} rot={r} c={p.accent} c2={p.accent2} />
          ))}
          <rect x={22} y={22} width={W - 44} height={H - 44} rx={20} fill="none" stroke={p.accent} strokeWidth={2} strokeDasharray="2 6" />
          {Array.from({ length: 40 }).map((_, i) => (
            <circle key={i} cx={(i * 137) % W} cy={(i * 251) % H} r={2} fill={p.accent2} opacity={0.4} />
          ))}
        </>
      );
    case "peacock":
      return svg(
        <>
          {[-40, -20, 0, 20, 40].map((r, i) => <Feather key={i} x={30} y={H + 10} s={1.6} rot={r + 20} c={p.accent2} c2={p.accent} />)}
          {[-40, -20, 0, 20].map((r, i) => <Feather key={"b" + i} x={W - 30} y={H + 10} s={1.4} rot={r - 15} c={p.accent2} c2={p.accent} />)}
          <path d={`M40 70 Q ${W / 2} 10 ${W - 40} 70`} fill="none" stroke={p.accent} strokeWidth={2} />
          <path d={`M60 90 Q ${W / 2} 40 ${W - 60} 90`} fill="none" stroke={p.accent} strokeWidth={1} />
          <Lotus x={W / 2} y={60} s={0.45} c={p.accent} c2={p.accent2} />
        </>
      );
    case "lights":
      return svg(
        <>
          {Array.from({ length: 7 }).map((_, j) => {
            const x0 = j * 90;
            return (
              <g key={j}>
                <path d={`M${x0 - 20} 0 Q ${x0 + 25} 70 ${x0 + 70} 0`} fill="none" stroke={p.accent} strokeWidth={1} opacity={0.6} />
                {Array.from({ length: 6 }).map((_, i) => {
                  const tt = (i + 0.5) / 6;
                  const x = x0 - 20 + 90 * tt;
                  const y = 4 * 35 * tt * (1 - tt) * 2;
                  return (
                    <g key={i}>
                      <circle cx={x} cy={y} r={8} fill={p.accent2} opacity={0.25} />
                      <circle cx={x} cy={y} r={3} fill={p.accent2} />
                    </g>
                  );
                })}
              </g>
            );
          })}
          <rect x={26} y={100} width={W - 52} height={H - 130} fill="none" stroke={p.accent} strokeWidth={1.5} />
          <rect x={34} y={108} width={W - 68} height={H - 146} fill="none" stroke={p.accent} strokeWidth={0.8} />
          {Array.from({ length: 40 }).map((_, i) => (
            <circle key={"s" + i} cx={(i * 97) % W} cy={120 + ((i * 173) % (H - 140))} r={(i % 3) * 0.6 + 0.6} fill={p.accent2} opacity={0.5} />
          ))}
        </>
      );
    case "photo":
      return svg(
        <>
          <rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke={p.accent} strokeWidth={1.5} />
          {[[20, 20], [W - 20, 20], [20, H - 20], [W - 20, H - 20]].map(([x, y], i) => <Flower key={i} x={x} y={y} r={30} c={p.accent2} c2={p.accent} petals={6} />)}
        </>
      );
    case "velvet":
      return svg(
        <>
          <defs>
            <radialGradient id="vg" cx="50%" cy="40%" r="70%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity={0.12} />
              <stop offset="100%" stopColor="#000000" stopOpacity={0.35} />
            </radialGradient>
          </defs>
          <rect width={W} height={H} fill="url(#vg)" />
          <rect x={26} y={26} width={W - 52} height={H - 52} rx={8} fill="none" stroke={p.accent} strokeWidth={4} />
          <rect x={40} y={40} width={W - 80} height={H - 80} rx={4} fill="none" stroke={p.accent} strokeWidth={1} />
          {[[40, 40, 0], [W - 40, 40, 90], [W - 40, H - 40, 180], [40, H - 40, 270]].map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
              <path d="M0 0 L 60 0 Q 30 10 20 20 Q 10 30 0 60 Z" fill={p.accent} />
            </g>
          ))}
        </>
      );
    case "floralArch": {
      const items: ReactNode[] = [];
      for (let i = 0; i <= 30; i++) {
        const a = Math.PI - (Math.PI * i) / 30;
        const x = W / 2 + 230 * Math.cos(a);
        const y = 250 - 200 * Math.sin(a);
        items.push(i % 3 === 0 ? <Flower key={i} x={x} y={y} r={22} c={p.accent} c2="#ffe08a" /> : i % 3 === 1 ? <Flower key={i} x={x} y={y} r={14} c="#ffffff" c2="#ffe08a" petals={5} /> : <Leaf key={i} x={x} y={y} s={26} rot={(a * 180) / Math.PI + 90} c={p.accent2} />);
      }
      return svg(
        <>
          {items}
          {[40, W - 40].map((x, k) => (
            <g key={k}>
              {Array.from({ length: 12 }).map((_, i) => (i % 2 ? <Flower key={i} x={x} y={270 + i * 52} r={16} c={p.accent} c2="#ffe08a" /> : <Leaf key={i} x={x} y={270 + i * 52} s={24} rot={k ? 200 : -20} c={p.accent2} />))}
            </g>
          ))}
        </>
      );
    }
    case "minimal":
      return svg(
        <>
          <rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke={p.accent} strokeWidth={1} />
          <line x1={W / 2 - 60} y1={H - 60} x2={W / 2 + 60} y2={H - 60} stroke={p.accent} strokeWidth={1} />
          <circle cx={W / 2} cy={H - 60} r={4} fill={p.accent} />
        </>
      );
    case "polaroid":
      return svg(
        <>
          {[[40, 40, -8], [W - 150, 30, 7], [30, H - 160, 6], [W - 140, H - 150, -6]].map(([x, y, r], i) => (
            <g key={i} transform={`rotate(${r} ${x + 55} ${y + 60})`}>
              <rect x={x} y={y} width={110} height={125} fill="#ffffff" stroke="#00000022" />
              <rect x={x + 8} y={y + 8} width={94} height={88} fill={i % 2 ? p.accent2 : p.accent} opacity={0.25} />
              <rect x={x + 30} y={y - 8} width={50} height={16} fill={p.accent} opacity={0.5} />
            </g>
          ))}
        </>
      );
    case "palace":
      return svg(
        <>
          <circle cx={W - 110} cy={140} r={46} fill={p.accent} opacity={0.85} />
          {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={(i * 131) % W} cy={(i * 59) % 400} r={1.2} fill="#ffffff" opacity={0.7} />)}
          <g fill="#0b1226" opacity={0.92}>
            <rect x={0} y={H - 150} width={W} height={150} />
            <rect x={120} y={H - 260} width={300} height={120} />
            <path d={`M190 ${H - 260} Q 270 ${H - 380} 350 ${H - 260} Z`} />
            <rect x={266} y={H - 400} width={8} height={40} />
            {[80, 440].map((x, i) => (
              <g key={i}>
                <rect x={x} y={H - 300} width={26} height={160} />
                <path d={`M${x - 6} ${H - 300} Q ${x + 13} ${H - 340} ${x + 32} ${H - 300} Z`} />
              </g>
            ))}
            {[150, 360].map((x, i) => <path key={i} d={`M${x} ${H - 260} Q ${x + 15} ${H - 300} ${x + 30} ${H - 260} Z`} />)}
          </g>
          {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={140 + i * 40} y={H - 230} width={16} height={36} rx={8} fill={p.accent} opacity={0.75} />)}
          <rect x={0} y={H - 150} width={W} height={4} fill={p.accent2} opacity={0.6} />
        </>
      );
    case "diya":
      return svg(
        <>
          {Array.from({ length: 7 }).map((_, i) => <Diya key={i} x={40 + i * 76} y={H - 40} s={1} c={p.accent2} flame={p.accent} />)}
          {Array.from({ length: 6 }).map((_, i) => <Diya key={"t" + i} x={78 + i * 76} y={H - 100} s={0.75} c={p.accent2} flame={p.accent} />)}
          <rect x={22} y={22} width={W - 44} height={H - 44} fill="none" stroke={p.accent} strokeWidth={1.5} opacity={0.8} />
          <path d={`M60 60 Q ${W / 2} 30 ${W - 60} 60`} fill="none" stroke={p.accent} strokeWidth={1.5} />
        </>
      );
    case "balloons":
      return svg(
        <>
          {[[60, 90, p.accent], [130, 60, p.accent2], [200, 100, "#ffd166"], [W - 200, 80, p.accent], [W - 130, 50, "#a3e3c4"], [W - 60, 100, p.accent2]].map(([x, y, c], i) => (
            <Balloon key={i} x={x as number} y={y as number} s={0.95} c={c as string} />
          ))}
          <path d="M260 40 a 22 22 0 1 0 22 30 a 17 17 0 1 1 -22 -30 z" fill="#ffd166" />
          {[[300, 30], [330, 70], [240, 120], [460, 180], [80, 200]].map(([x, y], i) => <Star key={i} x={x} y={y} r={9} c="#ffd166" />)}
          {Array.from({ length: 20 }).map((_, i) => <circle key={"d" + i} cx={(i * 113) % W} cy={H - 40 - ((i * 37) % 60)} r={4} fill={i % 2 ? p.accent : p.accent2} opacity={0.6} />)}
        </>
      );
    case "jungle":
      return svg(
        <>
          {Array.from({ length: 9 }).map((_, i) => <Leaf key={i} x={i * 66 - 10} y={0} s={90} rot={60 + (i % 3) * 15} c={i % 2 ? p.accent : "#5cb83a"} />)}
          {Array.from({ length: 9 }).map((_, i) => <Leaf key={"b" + i} x={i * 66} y={H} s={100} rot={-70 - (i % 3) * 15} c={i % 2 ? "#5cb83a" : p.accent} />)}
          {[[80, H - 150], [W - 80, H - 160]].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={34} fill={i ? "#ffb347" : "#c8a27a"} />
              <circle cx={x - 12} cy={y - 6} r={5} fill="#222" />
              <circle cx={x + 12} cy={y - 6} r={5} fill="#222" />
              <ellipse cx={x} cy={y + 12} rx={12} ry={8} fill="#fff3e0" />
              <circle cx={x - 30} cy={y - 28} r={12} fill={i ? "#ffb347" : "#c8a27a"} />
              <circle cx={x + 30} cy={y - 28} r={12} fill={i ? "#ffb347" : "#c8a27a"} />
            </g>
          ))}
          <Balloon x={W / 2 + 150} y={170} s={0.7} c={p.accent2} />
          <Balloon x={W / 2 - 150} y={180} s={0.7} c="#ffd166" />
        </>
      );
    case "crown":
      return svg(
        <>
          <rect x={22} y={22} width={W - 44} height={H - 44} rx={24} fill="none" stroke={p.accent} strokeWidth={3} />
          {Array.from({ length: 30 }).map((_, i) => <Star key={i} x={(i * 151) % W} y={(i * 233) % H} r={(i % 3) + 3} c={p.accent} />)}
          {[[60, 60], [W - 60, H - 60]].map(([x, y], i) => <Flower key={i} x={x} y={y} r={34} c={p.accent2} c2={p.accent} petals={6} />)}
        </>
      );
    case "confetti":
      return svg(
        <>
          {Array.from({ length: 90 }).map((_, i) => {
            const x = (i * 97) % W;
            const y = (i * 211) % H;
            const c = [p.accent, p.accent2, "#ffe14d", "#ffffff"][i % 4];
            return i % 3 === 0 ? <circle key={i} cx={x} cy={y} r={4} fill={c} opacity={0.85} /> : <rect key={i} x={x} y={y} width={10} height={4} fill={c} transform={`rotate(${(i * 37) % 180} ${x} ${y})`} opacity={0.85} />;
          })}
          <rect x={30} y={30} width={W - 60} height={H - 60} rx={16} fill="none" stroke={p.accent2} strokeWidth={3} />
        </>
      );
    case "garden":
      return svg(
        <>
          {[[0, 0, 1], [W, 0, -1]].map(([x, y, sx], k) => (
            <g key={k} transform={`translate(${x} ${y}) scale(${sx} 1)`}>
              <Leaf x={0} y={40} s={90} rot={10} c={p.accent2} />
              <Leaf x={0} y={90} s={70} rot={30} c={p.accent2} />
              <Flower x={50} y={50} r={40} c={p.accent} c2="#ffe08a" />
              <Flower x={120} y={30} r={24} c="#f4b6c2" c2="#ffe08a" petals={6} />
              <Flower x={30} y={120} r={20} c="#f4b6c2" c2="#ffe08a" petals={6} />
            </g>
          ))}
          {[[0, H, 1], [W, H, -1]].map(([x, y, sx], k) => (
            <g key={"b" + k} transform={`translate(${x} ${y}) scale(${sx} -1)`}>
              <Leaf x={0} y={40} s={90} rot={10} c={p.accent2} />
              <Flower x={60} y={50} r={36} c={p.accent} c2="#ffe08a" />
              <Flower x={130} y={26} r={20} c="#f4b6c2" c2="#ffe08a" petals={6} />
            </g>
          ))}
        </>
      );
    case "kalash":
      return svg(
        <>
          <rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke={p.accent} strokeWidth={3} />
          <rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke={p.accent2} strokeWidth={1} />
          <Kalash x={70} y={H - 70} s={0.8} c={p.accent} c2={p.accent2} />
          <Kalash x={W - 70} y={H - 70} s={0.8} c={p.accent} c2={p.accent2} />
          {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${30 + i * 37} 30 l 18 22 l 18 -22`} fill={i % 2 ? "#2e7d32" : p.accent} opacity={0.85} />)}
        </>
      );
    case "collage":
      return svg(
        <>
          <rect x={16} y={16} width={W - 32} height={H - 32} fill="none" stroke={p.ink} strokeWidth={2} />
          {Array.from({ length: 24 }).map((_, i) => <rect key={i} x={(i * 89) % W} y={(i * 151) % H} width={8} height={8} fill={i % 2 ? p.accent : p.accent2} opacity={0.5} transform={`rotate(45 ${(i * 89) % W} ${(i * 151) % H})`} />)}
        </>
      );
    case "garland":
      return svg(
        <>
          <rect x={22} y={22} width={W - 44} height={H - 44} fill="none" stroke={p.accent} strokeWidth={1} />
          <rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke={p.accent} strokeWidth={0.6} />
        </>
      );
    case "lotus":
      return svg(
        <>
          <path d={`M0 ${H - 80} Q ${W / 4} ${H - 100} ${W / 2} ${H - 80} T ${W} ${H - 80} L ${W} ${H} L 0 ${H} Z`} fill={p.accent2} opacity={0.35} />
          <Lotus x={W / 2} y={H - 70} s={1} c={p.accent} c2={p.accent2} />
          <Lotus x={110} y={H - 50} s={0.6} c={p.accent} c2={p.accent2} />
          <Lotus x={W - 110} y={H - 50} s={0.6} c={p.accent} c2={p.accent2} />
          <rect x={22} y={22} width={W - 44} height={H - 44} fill="none" stroke={p.accent} strokeWidth={1} />
        </>
      );
    case "plain":
    default:
      return svg(<rect x={24} y={24} width={W - 48} height={H - 48} fill="none" stroke={p.accent} strokeWidth={1} />);
  }
}
