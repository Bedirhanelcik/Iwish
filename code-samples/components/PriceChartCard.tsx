"use client";

import { useEffect, useState } from "react";
import { TrendingDown } from "lucide-react";

/** Price history (14 daily points) drawn as a smooth falling line. */
const POINTS = [150, 150, 149, 152, 150, 147, 148, 146, 140, 141, 136, 132, 128, 119];
const W = 300;
const H = 110;
const DRAW_MS = 1900;
const CYCLE_MS = 6500;

function chartPath() {
  const max = Math.max(...POINTS) + 4;
  const min = Math.min(...POINTS) - 6;
  const xy = POINTS.map((v, i) => [(i / (POINTS.length - 1)) * W, H - ((v - min) / (max - min)) * H] as const);
  let d = `M ${xy[0][0]} ${xy[0][1]}`;
  for (let i = 1; i < xy.length; i++) {
    const [x0, y0] = xy[i - 1];
    const [x1, y1] = xy[i];
    const cx = (x0 + x1) / 2;
    d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
  }
  return { line: d, area: `${d} L ${W} ${H} L 0 ${H} Z`, start: xy[0], end: xy[xy.length - 1] };
}
const { line, area, start, end } = chartPath();

/**
 * Animated price-history card: the line draws itself, a glowing dot rides along it, the price
 * counts down from $150 to $119 and the -21% badge pops in, then the loop restarts.
 * Runs only while `active` (section in view); static for prefers-reduced-motion.
 */
export default function PriceChartCard({ active, label, lowest, format }: { active: boolean; label: string; lowest: string; format: (n: number) => string }) {
  const [cycle, setCycle] = useState(0);
  const [price, setPrice] = useState(POINTS[POINTS.length - 1]);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  }, []);

  // restart the whole sequence every CYCLE_MS while visible
  useEffect(() => {
    if (!active || reduced) return;
    setCycle((c) => c + 1);
    const id = setInterval(() => setCycle((c) => c + 1), CYCLE_MS);
    return () => clearInterval(id);
  }, [active, reduced]);

  // price ticker follows the line (ease-out), synced with the draw
  useEffect(() => {
    if (!cycle) return;
    const from = POINTS[0];
    const to = POINTS[POINTS.length - 1];
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / DRAW_MS);
      const eased = 1 - Math.pow(1 - p, 3);
      setPrice(Math.round(from + (to - from) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cycle]);

  const animate = cycle > 0;
  const dropped = !animate || price === POINTS[POINTS.length - 1];

  return (
    <div className="iw-chart relative overflow-hidden rounded-3xl border border-white/10 bg-[#13261f] p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]">
      {/* light sweep */}
      {animate && <span key={`sweep-${cycle}`} aria-hidden className="iw-chart-sweep pointer-events-none absolute inset-y-0 -left-1/2 w-1/2" />}

      <div className="flex items-center justify-between">
        <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-white/50">{label}</span>
        <span
          key={`badge-${cycle}`}
          className={`inline-flex items-center gap-1 rounded-full bg-emerald-300/15 px-2 py-0.5 text-[11.5px] font-bold text-emerald-200 ${animate ? "iw-chart-badge" : ""}`}
        >
          <TrendingDown size={12} /> -21%
        </span>
      </div>
      <p className="mt-1 flex items-baseline gap-2 text-[22px] font-bold tabular-nums tracking-tight">
        <span className={`transition-colors duration-300 ${dropped ? "text-emerald-200" : "text-white"}`}>{format(price)}</span>
        <s className="text-[13px] font-medium text-white/40">{format(POINTS[0])}</s>
      </p>

      <svg key={`chart-${cycle}`} viewBox={`0 0 ${W} ${H}`} className="mt-2 h-[96px] w-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id="iw-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="rgb(110,231,183)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="rgb(110,231,183)" stopOpacity="0" />
          </linearGradient>
          <filter id="iw-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* grid + old price reference */}
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        ))}
        <line x1="0" x2={W} y1={start[1]} y2={start[1]} stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeDasharray="3 4" />

        <path d={area} fill="url(#iw-area)" className={animate ? "iw-chart-area" : ""} />
        <path d={line} fill="none" stroke="rgb(110,231,183)" strokeWidth="2.5" strokeLinecap="round" filter="url(#iw-glow)" pathLength={1} className={animate ? "iw-chart-line" : ""} />

        {animate ? (
          <>
            {/* dot riding the line while it draws */}
            <circle r="5" fill="#d1fae5" stroke="rgb(52,211,153)" strokeWidth="2.5" filter="url(#iw-glow)">
              <animateMotion dur={`${DRAW_MS}ms`} fill="freeze" path={line} calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines="0.33 1 0.68 1" />
            </circle>
            <circle cx={end[0]} cy={end[1]} r="10" fill="rgb(110,231,183)" className="iw-pulse iw-chart-endpulse" />
          </>
        ) : (
          <circle cx={end[0]} cy={end[1]} r="4.5" fill="rgb(110,231,183)" stroke="#07150f" strokeWidth="2" />
        )}
      </svg>
      <p className="mt-1 text-[11.5px] text-white/45">{lowest}</p>
    </div>
  );
}
