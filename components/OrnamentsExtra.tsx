import { useId, type ReactNode } from "react";
import type { NewOrnament, Palette } from "@/lib/templates";
import { Mandala } from "./Backgrounds";
import { H, W, type Padding } from "./Ornaments";

/* Ornaments added in the second design pass, on the same 540 x 960 canvas. */
export const NEW_PADDING: Record<NewOrnament, Padding> = {
  mandala: { top: 215, side: 66, bottom: 100 },
  bandhani: { top: 150, side: 74, bottom: 84 },
  banarasi: { top: 128, side: 62, bottom: 128 },
  rangoli: { top: 150, side: 70, bottom: 120 },
  artdeco: { top: 175, side: 72, bottom: 92 },
  lily: { top: 100, side: 66, bottom: 190 },
  clouds: { top: 150, side: 62, bottom: 170 },
  space: { top: 150, side: 62, bottom: 160 },
  rainbow: { top: 215, side: 62, bottom: 110 },
};

function Leaf({ x, y, s, rot, c }: { x: number; y: number; s: number; rot: number; c: string }) {
  return <path d={`M0 0 C ${s * 0.5} ${-s * 0.4}, ${s} ${-s * 0.2}, ${s * 1.3} 0 C ${s} ${s * 0.2}, ${s * 0.5} ${s * 0.4}, 0 0 Z`} fill={c} transform={`translate(${x} ${y}) rotate(${rot})`} />;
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

export function ExtraOrnamentLayer({ ornament, p }: { ornament: NewOrnament; p: Palette }) {
  const uid = useId().replace(/:/g, "");
  const svg = (children: ReactNode) => (
    <svg className="orn" viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden>
      {children}
    </svg>
  );

  switch (ornament) {
    case "mandala":
      return svg(
        <>
          <rect x={16} y={16} width={W - 32} height={H - 32} fill="none" stroke={p.accent} strokeWidth={2.5} />
          <rect x={26} y={26} width={W - 52} height={H - 52} fill="none" stroke={p.accent} strokeWidth={0.8} />
          <g opacity={0.95}><Mandala cx={W / 2} cy={10} r={190} c={p.accent} sw={1.5} fill /></g>
          <g opacity={0.8}><Mandala cx={26} cy={H - 26} r={90} c={p.accent} sw={1.1} /></g>
          <g opacity={0.8}><Mandala cx={W - 26} cy={H - 26} r={90} c={p.accent} sw={1.1} /></g>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={W / 2 - 60 + i * 20} cy={H - 40} r={i === 3 ? 4 : 2.4} fill={p.accent2} />)}
        </>
      );
    case "bandhani": {
      const flags = Array.from({ length: 11 });
      return svg(
        <>
          <defs>
            <pattern id={uid + "bd"} width={16} height={16} patternUnits="userSpaceOnUse">
              <rect width={16} height={16} fill={p.accent} />
              <circle cx={4} cy={4} r={2} fill="none" stroke={p.bg} strokeWidth={1.1} />
              <circle cx={12} cy={12} r={2} fill="none" stroke={p.bg} strokeWidth={1.1} />
              <circle cx={12} cy={4} r={0.9} fill={p.accent2} /><circle cx={4} cy={12} r={0.9} fill={p.accent2} />
            </pattern>
          </defs>
          <path d={`M0 0 H${W} V${H} H0 Z M30 30 V${H - 30} H${W - 30} V30 Z`} fill={`url(#${uid}bd)`} fillRule="evenodd" />
          <rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke={p.accent2} strokeWidth={2} />
          <rect x={38} y={38} width={W - 76} height={H - 76} fill="none" stroke={p.accent} strokeWidth={0.8} strokeDasharray="3 4" />
          <path d={`M30 44 Q ${W / 2} 90 ${W - 30} 44`} fill="none" stroke={p.accent} strokeWidth={1.6} />
          {flags.map((_, i) => {
            const t = (i + 0.5) / flags.length;
            const x = 30 + t * (W - 60);
            const y = 44 + 4 * 46 * t * (1 - t) * 0.98;
            return (
              <g key={i}>
                <path d={`M${x - 14} ${y} L${x + 14} ${y} L${x} ${y + 30} Z`} fill={i % 2 ? p.accent : p.accent2} />
                <circle cx={x} cy={y + 36} r={3.2} fill={p.accent} />
              </g>
            );
          })}
        </>
      );
    }
    case "banarasi": {
      const buti = (x: number, y: number, s: number, c: string, k: string) => (
        <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0 10 C 8 6, 10 -4, 3 -9 C -3 -12, -9 -6, -6 0 C -4 4, 1 2, 0 -2" fill="none" stroke={c} strokeWidth={1.6} />
          <circle cx={-1} cy={-3} r={1.6} fill={c} />
        </g>
      );
      const band = (y: number, flip: boolean) => (
        <g transform={flip ? `translate(0 ${H}) scale(1 -1)` : undefined}>
          <rect x={0} y={y} width={W} height={92} fill={p.accent} opacity={0.92} />
          <rect x={0} y={y + 8} width={W} height={2} fill={p.bg} opacity={0.6} />
          <rect x={0} y={y + 82} width={W} height={2} fill={p.bg} opacity={0.6} />
          {Array.from({ length: 13 }).map((_, i) => (
            <g key={i}>
              <path d={`M${i * 45 - 5} ${y + 70} L${i * 45 + 17} ${y + 24} L${i * 45 + 40} ${y + 70} Z`} fill="none" stroke={p.bg} strokeWidth={1.6} opacity={0.75} />
              <circle cx={i * 45 + 17} cy={y + 54} r={4} fill={p.bg} opacity={0.75} />
            </g>
          ))}
          {Array.from({ length: 27 }).map((_, i) => <path key={`t${i}`} d={`M${i * 20} ${y + 92} l10 12 l10 -12 Z`} fill={p.accent} opacity={0.92} />)}
        </g>
      );
      return svg(
        <>
          {band(0, false)}
          {band(0, true)}
          {Array.from({ length: 24 }).map((_, i) => buti(40 + (i % 4) * 152 + (Math.floor(i / 4) % 2 ? 76 : 0), 150 + Math.floor(i / 4) * 120, 1.1, p.accent, `b${i}`))}
        </>
      );
    }
    case "rangoli": {
      const corner = (cx: number, cy: number, key: string) => (
        <g key={key}>
          {Array.from({ length: 16 }).map((_, i) => (
            <ellipse key={i} cx={cx} cy={cy - 74} rx={18} ry={40} fill={i % 2 ? p.accent : p.accent2} opacity={0.85} transform={`rotate(${i * 22.5} ${cx} ${cy})`} />
          ))}
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse key={`i${i}`} cx={cx} cy={cy - 36} rx={10} ry={22} fill={i % 2 ? p.accent2 : p.ink} opacity={0.7} transform={`rotate(${i * 30 + 15} ${cx} ${cy})`} />
          ))}
          <circle cx={cx} cy={cy} r={16} fill={p.accent} />
          <circle cx={cx} cy={cy} r={7} fill={p.bg} />
        </g>
      );
      return svg(
        <>
          {corner(0, 0, "a")}
          {corner(W, 0, "b")}
          {corner(0, H, "c")}
          {corner(W, H, "d")}
          <g transform={`translate(${W / 2} 70)`}>
            {Array.from({ length: 8 }).map((_, i) => <path key={i} d="M0 0 C 10 -12, 10 -30, 0 -40 C -10 -30, -10 -12, 0 0 Z" fill={i % 2 ? p.accent : p.accent2} transform={`rotate(${i * 45})`} />)}
            <circle r={7} fill={p.bg} stroke={p.accent} strokeWidth={2} />
          </g>
          {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={W / 2 - 120 + i * 30} cy={124} r={3} fill={i % 2 ? p.accent2 : p.accent} />)}
          {Array.from({ length: 9 }).map((_, i) => <circle key={`b${i}`} cx={W / 2 - 120 + i * 30} cy={H - 70} r={3} fill={i % 2 ? p.accent2 : p.accent} />)}
        </>
      );
    }
    case "artdeco":
      return svg(
        <>
          <rect x={18} y={18} width={W - 36} height={H - 36} fill="none" stroke={p.accent} strokeWidth={1.5} />
          <path d={`M40 150 V60 L80 40 H${W - 80} L${W - 40} 60 V150`} fill="none" stroke={p.accent} strokeWidth={1.4} />
          <path d={`M40 ${H - 60} V${H - 40} H${W - 40} V${H - 60}`} fill="none" stroke={p.accent} strokeWidth={1.4} />
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={i} x1={W / 2} y1={150} x2={W / 2 + Math.cos(Math.PI + (i * Math.PI) / 12) * 120} y2={150 + Math.sin(Math.PI + (i * Math.PI) / 12) * 110} stroke={p.accent} strokeWidth={i % 2 ? 0.8 : 1.6} />
          ))}
          <path d={`M${W / 2 - 120} 150 A 120 110 0 0 1 ${W / 2 + 120} 150`} fill="none" stroke={p.accent} strokeWidth={2} />
          <path d={`M${W / 2 - 60} 150 A 60 55 0 0 1 ${W / 2 + 60} 150`} fill={p.accent} opacity={0.2} stroke={p.accent} strokeWidth={1.4} />
          <line x1={40} y1={158} x2={W - 40} y2={158} stroke={p.accent} strokeWidth={1.2} />
          {[0, 1].map((sd) => (
            <g key={sd} transform={sd ? `translate(${W} 0) scale(-1 1)` : undefined}>
              {[0, 1, 2].map((k) => <line key={k} x1={30 + k * 8} y1={190} x2={30 + k * 8} y2={H - 80 - k * 30} stroke={p.accent} strokeWidth={k ? 0.7 : 1.4} />)}
              <path d={`M18 ${H - 18} h40 v-12 h-28 v-28 h-12 Z`} fill={p.accent} />
              <path d="M18 18 h40 v12 h-28 v28 h-12 Z" fill={p.accent} />
            </g>
          ))}
          <path d={`M${W / 2 - 40} ${H - 60} L${W / 2} ${H - 80} L${W / 2 + 40} ${H - 60} Z`} fill={p.accent} opacity={0.8} />
        </>
      );
    case "lily": {
      const lily = (x: number, y: number, s: number, rot: number, k: string) => (
        <g key={k} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
          {[-50, -20, 20, 50, 0].map((a, i) => (
            <path key={i} d="M0 0 C 12 -20, 10 -55, 0 -75 C -10 -55, -12 -20, 0 0 Z" fill="#ffffff" stroke={p.accent} strokeWidth={1.4} transform={`rotate(${a})`} />
          ))}
          {[-14, 0, 14].map((a, i) => <line key={`s${i}`} x1={0} y1={0} x2={Math.sin((a * Math.PI) / 180) * 40} y2={-38} stroke={p.accent2} strokeWidth={1.2} />)}
          {[-14, 0, 14].map((a, i) => <circle key={`a${i}`} cx={Math.sin((a * Math.PI) / 180) * 40} cy={-40} r={2.6} fill={p.accent2} />)}
        </g>
      );
      return svg(
        <>
          <rect x={22} y={22} width={W - 44} height={H - 44} fill="none" stroke={p.accent} strokeWidth={1} />
          <path d={`M40 ${H} C 80 ${H - 120}, 120 ${H - 170}, 150 ${H - 200}`} stroke={p.accent} strokeWidth={3} fill="none" opacity={0.7} />
          <path d={`M${W - 40} ${H} C ${W - 90} ${H - 110}, ${W - 120} ${H - 150}, ${W - 160} ${H - 170}`} stroke={p.accent} strokeWidth={3} fill="none" opacity={0.7} />
          <Leaf x={70} y={H - 60} s={60} rot={-60} c={p.accent} />
          <Leaf x={W - 70} y={H - 50} s={60} rot={-120} c={p.accent} />
          <Leaf x={110} y={H - 120} s={44} rot={-20} c={p.accent} />
          {lily(150, H - 196, 1, 20, "a")}
          {lily(W - 160, H - 166, 0.9, -25, "b")}
          {lily(W / 2, H - 60, 0.8, 0, "c")}
          {lily(W - 30, 40, 0.55, 200, "d")}
          {lily(30, 40, 0.55, 160, "e")}
        </>
      );
    }
    case "clouds": {
      const cloud = (x: number, y: number, s: number, op: number, k: string) => (
        <g key={k} transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
          <ellipse cx={0} cy={0} rx={70} ry={26} fill="#ffffff" />
          <circle cx={-30} cy={-14} r={26} fill="#ffffff" />
          <circle cx={10} cy={-24} r={34} fill="#ffffff" />
          <circle cx={44} cy={-8} r={22} fill="#ffffff" />
        </g>
      );
      return svg(
        <>
          {Array.from({ length: 15 }).map((_, i) => (
            <path key={i} d={`M${W / 2} -40 L${W / 2 - 18} ${H * 0.6} L${W / 2 + 18} ${H * 0.6} Z`} fill={p.accent} opacity={0.05} transform={`rotate(${-56 + i * 8} ${W / 2} -40)`} />
          ))}
          <circle cx={W / 2} cy={-10} r={90} fill={p.accent} opacity={0.16} />
          <circle cx={W / 2} cy={-10} r={56} fill={p.accent} opacity={0.2} />
          {cloud(70, 110, 0.9, 0.85, "a")}
          {cloud(W - 60, 80, 0.8, 0.8, "b")}
          {cloud(90, H - 70, 1.4, 0.95, "c")}
          {cloud(W - 90, H - 40, 1.6, 0.95, "d")}
          {cloud(W / 2, H - 10, 1.7, 1, "e")}
          <g transform={`translate(${W - 130} ${H - 230}) scale(0.9)`} fill={p.accent} opacity={0.75}>
            <path d="M0 0 C 20 -10, 40 -10, 52 4 C 40 2, 30 6, 24 14 C 40 10, 52 16, 60 26 C 40 22, 20 20, 6 12 C 0 10, -8 8, -14 2 C -8 2, -4 0, 0 0 Z" />
            <path d="M18 6 C 10 -20, 30 -40, 60 -44 C 46 -30, 40 -12, 30 4 Z" />
          </g>
        </>
      );
    }
    case "space": {
      const planet = (x: number, y: number, r: number, c: string, ring: boolean, k: string) => (
        <g key={k}>
          <circle cx={x} cy={y} r={r} fill={c} />
          <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.25} fill="#ffffff" opacity={0.25} />
          {ring && <ellipse cx={x} cy={y} rx={r * 1.7} ry={r * 0.45} fill="none" stroke={p.accent} strokeWidth={4} transform={`rotate(-18 ${x} ${y})`} />}
        </g>
      );
      return svg(
        <>
          {Array.from({ length: 50 }).map((_, i) => <Star key={i} x={(i * 97.3) % W} y={(i * 151.7) % H} r={1.4 + (i % 4)} c={i % 3 ? p.ink : p.accent} />)}
          {planet(80, 90, 42, p.accent2, true, "a")}
          {planet(W - 70, 120, 26, p.accent, false, "b")}
          {planet(W - 90, H - 120, 60, p.accent, true, "c")}
          <circle cx={W - 120} cy={H - 150} r={9} fill={p.bg} opacity={0.35} />
          <g transform={`translate(90 ${H - 120}) rotate(35)`}>
            <path d="M0 -70 C 22 -50, 24 -10, 18 30 H-18 C -24 -10, -22 -50, 0 -70 Z" fill="#ffffff" />
            <circle cx={0} cy={-22} r={10} fill={p.accent2} stroke={p.accent} strokeWidth={3} />
            <path d="M-18 10 L-34 40 L-16 32 Z M18 10 L34 40 L16 32 Z" fill={p.accent} />
            <path d="M-12 32 Q 0 70 12 32 Z" fill="#ff9a1f" />
            <path d="M-6 32 Q 0 54 6 32 Z" fill="#ffe14d" />
          </g>
          <path d={`M30 ${H - 30} H${W - 30}`} stroke={p.accent} strokeWidth={1} strokeDasharray="2 8" />
        </>
      );
    }
    case "rainbow": {
      const cols = ["#ff6b6b", "#ffa94d", "#ffd43b", "#69db7c", "#4dabf7", "#9775fa"];
      const cloud = (x: number, y: number, s: number, k: string) => (
        <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>
          <ellipse cx={0} cy={0} rx={52} ry={22} fill="#ffffff" />
          <circle cx={-20} cy={-12} r={20} fill="#ffffff" />
          <circle cx={12} cy={-20} r={26} fill="#ffffff" />
        </g>
      );
      return svg(
        <>
          {cols.map((c, i) => (
            <path key={i} d={`M${60 + i * 16} 210 A ${210 - i * 16} ${180 - i * 16} 0 0 1 ${W - 60 - i * 16} 210`} fill="none" stroke={c} strokeWidth={16} opacity={0.9} />
          ))}
          {cloud(72, 205, 1, "a")}
          {cloud(W - 72, 205, 1, "b")}
          {Array.from({ length: 18 }).map((_, i) => <Star key={i} x={(i * 131) % W} y={260 + ((i * 211) % (H - 320))} r={3 + (i % 3) * 2} c={cols[i % cols.length]} />)}
          {Array.from({ length: 14 }).map((_, i) => <circle key={`d${i}`} cx={30 + i * 37} cy={H - 40} r={7} fill={cols[i % cols.length]} />)}
        </>
      );
    }
    default:
      return null;
  }
}
