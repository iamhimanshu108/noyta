import { useId, type ReactNode } from "react";
import type { Palette } from "@/lib/templates";
import { isDark, type BackgroundId } from "@/lib/themes";
import { H, W } from "./Ornaments";

/* A mandala drawn from rings of petals; reused by the background and the mandala ornament. */
export function Mandala({ cx, cy, r, c, sw = 1.4, fill = false }: { cx: number; cy: number; r: number; c: string; sw?: number; fill?: boolean }) {
  const rings: ReactNode[] = [];
  const layers = [
    { n: 8, rr: 0.28, w: 0.1 },
    { n: 12, rr: 0.46, w: 0.09 },
    { n: 16, rr: 0.66, w: 0.08 },
    { n: 24, rr: 0.86, w: 0.06 },
  ];
  layers.forEach((L, li) => {
    for (let i = 0; i < L.n; i++) {
      const a = (i * 360) / L.n;
      const len = r * (L.rr - (li ? layers[li - 1].rr : 0.08));
      const y0 = cy - r * (li ? layers[li - 1].rr : 0.08);
      rings.push(
        <path
          key={`${li}-${i}`}
          d={`M${cx} ${y0} C ${cx + r * L.w} ${y0 - len * 0.35}, ${cx + r * L.w * 0.6} ${y0 - len * 0.8}, ${cx} ${y0 - len} C ${cx - r * L.w * 0.6} ${y0 - len * 0.8}, ${cx - r * L.w} ${y0 - len * 0.35}, ${cx} ${y0} Z`}
          fill={fill && li % 2 === 0 ? c : "none"}
          fillOpacity={fill ? 0.35 : undefined}
          stroke={c}
          strokeWidth={sw}
          transform={`rotate(${a + (li % 2 ? 360 / L.n / 2 : 0)} ${cx} ${cy})`}
        />,
      );
    }
    rings.push(<circle key={`c${li}`} cx={cx} cy={cy} r={r * L.rr} fill="none" stroke={c} strokeWidth={sw * 0.7} />);
  });
  for (let i = 0; i < 36; i++) {
    const a = (i * Math.PI * 2) / 36;
    rings.push(<circle key={`d${i}`} cx={cx + Math.cos(a) * r * 0.93} cy={cy + Math.sin(a) * r * 0.93} r={r * 0.012 + 0.8} fill={c} />);
  }
  rings.push(<circle key="core" cx={cx} cy={cy} r={r * 0.07} fill={c} />);
  return <g>{rings}</g>;
}

/** Background pattern drawn under the ornaments. */
export function BackgroundLayer({ bg, p }: { bg: BackgroundId; p: Palette }) {
  const uid = useId().replace(/:/g, "");
  const k = (s: string) => `${uid}${s}`;
  const dark = isDark(p.bg);
  const c = p.accent;
  const o = dark ? 0.13 : 0.16;
  const svg = (children: ReactNode, defs?: ReactNode) => (
    <svg className="orn bgl" viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden>
      {defs && <defs>{defs}</defs>}
      {children}
    </svg>
  );
  const pat = (id: string, w: number, h: number, body: ReactNode, rot = 0) => (
    <pattern id={k(id)} width={w} height={h} patternUnits="userSpaceOnUse" patternTransform={rot ? `rotate(${rot})` : undefined}>
      {body}
    </pattern>
  );
  const fillAll = (id: string, op = o) => <rect width={W} height={H} fill={`url(#${k(id)})`} opacity={op} />;

  switch (bg) {
    case "plain":
      return null;
    case "silk":
      return svg(
        <>
          <rect width={W} height={H} fill={`url(#${k("silkA")})`} />
          <rect width={W} height={H} fill={`url(#${k("silkB")})`} />
        </>,
        <>
          <linearGradient id={k("silkA")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity={dark ? 0.1 : 0.45} />
            <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.55" stopColor="#fff" stopOpacity={dark ? 0.07 : 0.3} />
            <stop offset="0.75" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={k("silkB")} cx="0.5" cy="0.45" r="0.75">
            <stop offset="0.55" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity={dark ? 0.35 : 0.08} />
          </radialGradient>
        </>,
      );
    case "mandala":
      return svg(
        <g opacity={o * 1.1}>
          <Mandala cx={W / 2} cy={H / 2} r={330} c={c} sw={1.6} />
          <Mandala cx={0} cy={0} r={150} c={c} />
          <Mandala cx={W} cy={H} r={150} c={c} />
        </g>,
      );
    case "damask":
      return svg(
        fillAll("dmk"),
        pat("dmk", 90, 110,
          <g fill={c}>
            <path d="M45 10 C 60 30, 75 40, 45 55 C 15 40, 30 30, 45 10 Z" />
            <path d="M45 55 C 70 60, 80 85, 45 100 C 10 85, 20 60, 45 55 Z" opacity={0.6} />
            <circle cx={0} cy={55} r={6} /><circle cx={90} cy={55} r={6} />
            <path d="M0 0 q 10 15 0 25 q -10 -15 0 -25 Z M90 0 q 10 15 0 25 q -10 -15 0 -25 Z M0 85 q 10 15 0 25 q -10 -15 0 -25 Z M90 85 q 10 15 0 25 q -10 -15 0 -25 Z" />
          </g>,
        ),
      );
    case "bandhani":
      return svg(
        fillAll("bdn", o * 1.6),
        pat("bdn", 34, 34,
          <g fill="none" stroke={c} strokeWidth={1.6}>
            <circle cx={8} cy={8} r={3} /><circle cx={25} cy={25} r={3} />
            <circle cx={8} cy={8} r={0.9} fill={c} /><circle cx={25} cy={25} r={0.9} fill={c} />
            <circle cx={25} cy={8} r={1.4} fill={c} stroke="none" /><circle cx={8} cy={25} r={1.4} fill={c} stroke="none" />
          </g>,
        ),
      );
    case "leheriya":
      return svg(
        fillAll("lhr", o * 1.3),
        pat("lhr", 60, 22,
          <g fill="none" strokeWidth={5}>
            <path d="M0 6 Q 15 0 30 6 T 60 6" stroke={c} />
            <path d="M0 16 Q 15 10 30 16 T 60 16" stroke={p.accent2} opacity={0.8} />
          </g>,
          -35,
        ),
      );
    case "jaali":
      return svg(
        fillAll("jli", o * 1.2),
        pat("jli", 40, 40,
          <g fill="none" stroke={c} strokeWidth={1.4}>
            <path d="M20 0 L40 20 L20 40 L0 20 Z" />
            <circle cx={20} cy={20} r={7} />
            <path d="M20 13 L20 27 M13 20 L27 20" />
          </g>,
        ),
      );
    case "paisley":
      return svg(
        fillAll("psl", o * 1.1),
        pat("psl", 80, 90,
          <g fill="none" stroke={c} strokeWidth={1.6}>
            <path d="M20 60 C 40 55, 45 30, 28 20 C 15 12, 2 25, 10 38 C 15 46, 26 42, 24 34" />
            <circle cx={22} cy={36} r={2.5} fill={c} />
            <path d="M60 15 C 75 12, 80 -5, 66 -12 M60 105 C 75 102, 80 85, 66 78 C 56 74, 48 84, 54 92" />
            <circle cx={62} cy={60} r={2} fill={c} />
          </g>,
        ),
      );
    case "floral":
      return svg(
        fillAll("flr", o * 1.25),
        pat("flr", 70, 70,
          <g fill={c}>
            {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={17} cy={11} rx={3.2} ry={6} transform={`rotate(${a} 17 17)`} />)}
            <circle cx={17} cy={17} r={2.6} fill={p.accent2} />
            {[0, 72, 144, 216, 288].map((a) => <ellipse key={`b${a}`} cx={52} cy={48} rx={2.2} ry={4.2} transform={`rotate(${a + 36} 52 52)`} opacity={0.7} />)}
            <path d="M40 22 q 6 -6 12 0 q -6 6 -12 0 Z" opacity={0.6} />
          </g>,
        ),
      );
    case "stars":
      return svg(
        <g fill={c}>
          {Array.from({ length: 70 }).map((_, i) => {
            const x = (i * 97.3) % W, y = (i * 131.7 + (i % 7) * 40) % H, r = 0.8 + (i % 5) * 0.55;
            return i % 6 === 0 ? (
              <path key={i} d={`M${x} ${y - r * 3} L${x + r * 0.8} ${y - r * 0.8} L${x + r * 3} ${y} L${x + r * 0.8} ${y + r * 0.8} L${x} ${y + r * 3} L${x - r * 0.8} ${y + r * 0.8} L${x - r * 3} ${y} L${x - r * 0.8} ${y - r * 0.8} Z`} opacity={dark ? 0.7 : 0.45} />
            ) : (
              <circle key={i} cx={x} cy={y} r={r} opacity={dark ? 0.5 : 0.3} />
            );
          })}
        </g>,
      );
    case "sparkle":
      return svg(
        <>
          <rect width={W} height={H} fill={`url(#${k("spkG")})`} />
          <g fill={c}>
            {Array.from({ length: 46 }).map((_, i) => {
              const x = (i * 113.1) % W, y = (i * 71.9 + (i % 5) * 60) % H, r = 2 + (i % 6) * 2.4;
              return <circle key={i} cx={x} cy={y} r={r} opacity={0.06 + (i % 4) * 0.04} />;
            })}
          </g>
        </>,
        <radialGradient id={k("spkG")} cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor={c} stopOpacity={dark ? 0.22 : 0.18} />
          <stop offset="1" stopColor={c} stopOpacity="0" />
        </radialGradient>,
      );
    case "watercolour":
      return svg(
        <g>
          <ellipse cx={60} cy={110} rx={190} ry={150} fill={`url(#${k("wcA")})`} />
          <ellipse cx={W - 40} cy={H - 120} rx={210} ry={170} fill={`url(#${k("wcB")})`} />
          <ellipse cx={W - 30} cy={160} rx={120} ry={100} fill={`url(#${k("wcB")})`} opacity={0.6} />
          <ellipse cx={40} cy={H - 60} rx={130} ry={110} fill={`url(#${k("wcA")})`} opacity={0.7} />
        </g>,
        <>
          <radialGradient id={k("wcA")}><stop offset="0" stopColor={p.accent} stopOpacity={dark ? 0.3 : 0.32} /><stop offset="1" stopColor={p.accent} stopOpacity="0" /></radialGradient>
          <radialGradient id={k("wcB")}><stop offset="0" stopColor={p.accent2} stopOpacity={dark ? 0.3 : 0.34} /><stop offset="1" stopColor={p.accent2} stopOpacity="0" /></radialGradient>
        </>,
      );
    case "rays":
      return svg(
        <g opacity={o * 0.9}>
          {Array.from({ length: 36 }).map((_, i) => (
            <path key={i} d={`M${W / 2} ${H * 0.42} L${W / 2 - 40} ${-600} L${W / 2 + 40} ${-600} Z`} fill={c} transform={`rotate(${i * 10} ${W / 2} ${H * 0.42})`} opacity={i % 2 ? 0.5 : 1} />
          ))}
        </g>,
      );
    default:
      return null;
  }
}
