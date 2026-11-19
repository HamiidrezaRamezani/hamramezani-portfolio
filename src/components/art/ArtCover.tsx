import { useId } from "react";
import { f, mulberry32 } from "./rng";
import { IsoScene } from "./IsoScene";

interface Props { seed: number; className?: string; label?: string }

const STROKE = "#7aa9e8";

/** Four art-directed generative styles for project/article covers (seed % 4 picks the style). */
export function ArtCover({ seed, className, label }: Props) {
  const style = seed % 4;
  if (style === 0) {
    return (
      <div className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
        <IsoScene seed={seed} n={5} tile={52} maxHeight={5} ornate={false} viewBox="110 70 580 470" fit="slice" className="h-full w-full" />
      </div>
    );
  }
  return <Svg style={style} seed={seed} className={className} label={label} />;
}

function Svg({ style, seed, className, label }: { style: number; seed: number; className?: string; label?: string }) {
  const uid = useId().replace(/:/g, "");
  const rnd = mulberry32(seed * 31 + 5);
  const W = 640, H = 480;
  let body: React.ReactNode;

  if (style === 1) {
    // Arches / colonnade: concentric half-circles over vertical rhythm
    const cx = 320, base = 400;
    const arcs = [250, 200, 150, 100, 50].map((r, i) => (
      <path key={r} d={`M ${cx - r} ${base} A ${r} ${r} 0 0 1 ${cx + r} ${base}`} fill="none" stroke={STROKE} strokeOpacity={0.22 + i * 0.1} strokeWidth={i === 4 ? 1.4 : 1} />
    ));
    const cols = Array.from({ length: 13 }, (_, i) => 40 + i * 46.7).map((x, i) => (
      <line key={i} x1={f(x)} y1={base} x2={f(x)} y2={base - 40 - rnd() * 40} stroke="#718ba8" strokeOpacity="0.35" />
    ));
    body = (
      <>
        <rect x="0" y={base} width={W} height={H - base} fill="#101822" />
        <line x1="0" y1={base} x2={W} y2={base} stroke={STROKE} strokeOpacity="0.5" />
        <circle cx={cx} cy={base - 70} r="46" fill={`url(#${uid}-sun)`} />
        {arcs}{cols}
      </>
    );
  } else if (style === 2) {
    // Perspective planes: converging lines to a vanishing point with offset slabs
    const vx = 320 + (rnd() - 0.5) * 120, vy = 170;
    const rays = Array.from({ length: 17 }, (_, i) => i * (W / 16)).map((x, i) => (
      <line key={i} x1={f(x)} y1={H} x2={f(vx + (x - vx) * 0.12)} y2={f(vy + (H - vy) * 0.12)} stroke="#718ba8" strokeOpacity="0.28" />
    ));
    const rows = Array.from({ length: 9 }, (_, i) => vy + Math.pow((i + 1) / 9, 1.8) * (H - vy)).map((y, i) => (
      <line key={i} x1="0" y1={f(y)} x2={W} y2={f(y)} stroke="#718ba8" strokeOpacity={0.14 + i * 0.03} />
    ));
    body = (
      <>
        {rays}{rows}
        <polygon points={`${vx - 70},${vy + 40} ${vx + 70},${vy + 40} ${vx + 110},${vy + 150} ${vx - 110},${vy + 150}`} fill="#1b2634" stroke={STROKE} strokeOpacity="0.6" />
        <polygon points={`${vx - 70},${vy + 40} ${vx + 70},${vy + 40} ${vx + 52},${vy + 8} ${vx - 52},${vy + 8}`} fill={`url(#${uid}-top)`} stroke={STROKE} strokeOpacity="0.7" />
      </>
    );
  } else {
    // Orbits / signal: nested ellipses, nodes and a luminous core
    const cx = 320, cy = 240;
    const rings = [60, 110, 165, 225, 295].map((r, i) => (
      <ellipse key={r} cx={cx} cy={cy} rx={r * 1.35} ry={r * 0.6} fill="none" stroke={STROKE} strokeOpacity={0.14 + i * 0.07} strokeDasharray={i % 2 ? "2 8" : undefined} transform={`rotate(${-14 + i * 4} ${cx} ${cy})`} />
    ));
    const nodes = Array.from({ length: 6 }, () => rnd() * Math.PI * 2).map((a, i) => {
      const r = 110 + (i % 3) * 60;
      return <circle key={i} cx={f(cx + Math.cos(a) * r * 1.35)} cy={f(cy + Math.sin(a) * r * 0.6)} r={i % 2 ? 3 : 4.5} fill="#a9c9f5" fillOpacity="0.9" />;
    });
    body = (
      <>
        <circle cx={cx} cy={cy} r="120" fill={`url(#${uid}-sun)`} />
        {rings}{nodes}
        <circle cx={cx} cy={cy} r="9" fill="#a9c9f5" /><circle cx={cx} cy={cy} r="20" fill="none" stroke={STROKE} strokeOpacity="0.6" />
      </>
    );
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs>
        <radialGradient id={`${uid}-sun`}><stop offset="0" stopColor="#4f86d4" stopOpacity="0.55" /><stop offset="1" stopColor="#4f86d4" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${uid}-top`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a9c9f5" /><stop offset="1" stopColor="#4f86d4" /></linearGradient>
      </defs>
      {body}
    </svg>
  );
}
