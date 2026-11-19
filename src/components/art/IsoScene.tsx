import { useId } from "react";
import { f, mulberry32 } from "./rng";

interface Props {
  seed?: number;
  /** grid size (cells per side) */
  n?: number;
  /** tile edge length in px of the 800×700 viewBox */
  tile?: number;
  maxHeight?: number;
  className?: string;
  label?: string;
  /** Adds orbit rings, beam and floating cubes (hero only) */
  ornate?: boolean;
  /** Crop window inside the 800×700 scene space. */
  viewBox?: string;
  fit?: "meet" | "slice";
}

interface Cell { x: number; y: number; h: number; hot: boolean }

/**
 * Isometric "architecture" composition. Pure SVG, deterministic, ~2 KB gzipped, no client JS.
 * Reads as 3D without a WebGL cost: extruded blocks, ground grid, orbit ring, a single luminous slab.
 */
export function IsoScene({ seed = 7, n = 7, tile = 44, maxHeight = 6, className, label, ornate = true, viewBox = "90 10 620 630", fit = "meet" }: Props) {
  const uid = useId().replace(/:/g, "");
  const rnd = mulberry32(seed);
  const cos = 0.866;
  const cx = 400;
  const gy = 300; // y of the grid's back corner
  const hz = tile * 0.82;
  const P = (x: number, y: number, z: number): [number, number] => [cx + (x - y) * cos * tile, gy + (x + y) * 0.5 * tile - z * hz];
  const pts = (arr: Array<[number, number]>) => arr.map(([a, b]) => `${f(a)},${f(b)}`).join(" ");

  const mid = (n - 1) / 2;
  const cells: Cell[] = [];
  let hotIndex = -1;
  let tallest = 0;
  for (let x = 0; x < n; x++) {
    for (let y = 0; y < n; y++) {
      const d = Math.hypot(x - mid, y - mid) / (mid * 1.42);
      const roll = rnd();
      if (roll < 0.16 + d * 0.22) continue; // negative space, more of it at the edges
      const h = Math.max(0.35, (1 - d * 0.85) * maxHeight * (0.45 + rnd() * 0.75));
      cells.push({ x, y, h: Math.round(h * 2) / 2, hot: false });
      if (h > tallest) { tallest = h; hotIndex = cells.length - 1; }
    }
  }
  if (hotIndex >= 0) {
    const hot = cells[hotIndex];
    if (hot) hot.hot = true;
  }
  cells.sort((a, b) => a.x + a.y - (b.x + b.y) || a.x - b.x);

  const gap = 0.06;
  const grid: Array<[[number, number], [number, number]]> = [];
  for (let i = 0; i <= n; i++) {
    grid.push([P(i, 0, 0), P(i, n, 0)]);
    grid.push([P(0, i, 0), P(n, i, 0)]);
  }
  const center = P(n / 2, n / 2, 0);
  const hotCell = cells.find((c) => c.hot);
  const beamTop = hotCell ? P(hotCell.x + 0.5, hotCell.y + 0.5, hotCell.h + 3.2) : center;
  const beamBase = hotCell ? P(hotCell.x + 0.5, hotCell.y + 0.5, hotCell.h) : center;
  const ringR = n * 0.82;

  return (
    <svg viewBox={viewBox} className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} preserveAspectRatio={`xMidYMid ${fit}`}>
      <defs>
        <linearGradient id={`${uid}-top`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2c3f57" /><stop offset="1" stopColor="#1e2c3e" />
        </linearGradient>
        <linearGradient id={`${uid}-hot`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a9c9f5" /><stop offset="1" stopColor="#4f86d4" />
        </linearGradient>
        <linearGradient id={`${uid}-left`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141c27" /><stop offset="1" stopColor="#0d131b" />
        </linearGradient>
        <linearGradient id={`${uid}-right`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2634" /><stop offset="1" stopColor="#111923" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="45%" r="50%">
          <stop offset="0" stopColor="#4f86d4" stopOpacity="0.28" /><stop offset="1" stopColor="#4f86d4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-beam`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#7aa9e8" stopOpacity="0.9" /><stop offset="1" stopColor="#7aa9e8" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx={center[0]} cy={center[1] - 30} rx="380" ry="260" fill={`url(#${uid}-glow)`} />

      {/* ground grid */}
      <g stroke="#718ba8" strokeOpacity="0.16" strokeWidth="1" fill="none">
        {grid.map(([a, b], i) => <line key={i} x1={f(a[0])} y1={f(a[1])} x2={f(b[0])} y2={f(b[1])} />)}
      </g>

      {ornate && (
        <ellipse cx={center[0]} cy={center[1]} rx={f(ringR * 1.2247 * tile * 0.866 / 0.866 * 0.96)} ry={f(ringR * 0.7071 * tile * 0.96)}
          fill="none" stroke="#7aa9e8" strokeOpacity="0.38" strokeWidth="1" strokeDasharray="2 7" />
      )}

      {/* blocks, back to front */}
      <g strokeLinejoin="round" strokeWidth="0.8" stroke="#7aa9e8" strokeOpacity="0.42">
        {cells.map((c, i) => {
          const x0 = c.x + gap, x1 = c.x + 1 - gap, y0 = c.y + gap, y1 = c.y + 1 - gap;
          const top: Array<[number, number]> = [P(x0, y0, c.h), P(x1, y0, c.h), P(x1, y1, c.h), P(x0, y1, c.h)];
          const left: Array<[number, number]> = [P(x0, y1, c.h), P(x1, y1, c.h), P(x1, y1, 0), P(x0, y1, 0)];
          const right: Array<[number, number]> = [P(x1, y0, c.h), P(x1, y1, c.h), P(x1, y1, 0), P(x1, y0, 0)];
          return (
            <g key={i}>
              <polygon points={pts(left)} fill={`url(#${uid}-left)`} />
              <polygon points={pts(right)} fill={`url(#${uid}-right)`} />
              <polygon points={pts(top)} fill={c.hot ? `url(#${uid}-hot)` : `url(#${uid}-top)`} strokeOpacity={c.hot ? 0.9 : 0.5} />
            </g>
          );
        })}
      </g>

      {ornate && hotCell && (
        <g>
          <line x1={f(beamBase[0])} y1={f(beamBase[1])} x2={f(beamTop[0])} y2={f(beamTop[1] - 70)} stroke={`url(#${uid}-beam)`} strokeWidth="1.2" />
          <circle cx={f(beamTop[0])} cy={f(beamTop[1] - 70)} r="3" fill="#a9c9f5" />
          <circle cx={f(beamTop[0])} cy={f(beamTop[1] - 70)} r="10" fill="none" stroke="#7aa9e8" strokeOpacity="0.5" />
        </g>
      )}

      {ornate && (
        <g className="art-drift" stroke="#7aa9e8" strokeOpacity="0.5" strokeWidth="0.8" fill="#1e2c3e">
          {[[0.9, 0.15, 6.6, 0.45], [0.1, 0.8, 5.2, 0.32], [0.62, 0.9, 7.4, 0.26]].map(([a, b, z, s], i) => {
            const x = (a ?? 0) * n, y = (b ?? 0) * n, zz = z ?? 0, ss = s ?? 0.3;
            const t: Array<[number, number]> = [P(x, y, zz + ss), P(x + ss, y, zz + ss), P(x + ss, y + ss, zz + ss), P(x, y + ss, zz + ss)];
            return <polygon key={i} points={pts(t)} />;
          })}
        </g>
      )}
    </svg>
  );
}
