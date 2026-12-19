'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';

const CHART_WIDTH = 560;
const CHART_HEIGHT = 190;
const PAD_LEFT = 42;
const PAD_RIGHT = 16;
const PAD_TOP = 16;
const PAD_BOTTOM = 26;

const BASE_POINTS = [
  { x: 0.0, y: 18 },
  { x: 0.06, y: 11 },
  { x: 0.13, y: 31 },
  { x: 0.21, y: 45 },
  { x: 0.27, y: 74 },
  { x: 0.35, y: 58 },
  { x: 0.43, y: 48 },
  { x: 0.51, y: 54 },
  { x: 0.59, y: 43 },
  { x: 0.68, y: 69 },
  { x: 0.77, y: 92 },
  { x: 0.85, y: 80 },
  { x: 0.93, y: 86 },
  { x: 1.0, y: 91 },
];

const Y_TICKS = [100, 80, 60, 40, 20, 0];

function buildSmoothPath(coords: { px: number; py: number }[]) {
  if (coords.length === 0) return '';
  let d = `M ${coords[0].px.toFixed(1)} ${coords[0].py.toFixed(1)}`;
  for (let i = 1; i < coords.length; i++) {
    const prev = coords[i - 1];
    const curr = coords[i];
    const cx = (prev.px + curr.px) / 2;
    d += ` C ${cx.toFixed(1)} ${prev.py.toFixed(1)}, ${cx.toFixed(1)} ${curr.py.toFixed(1)}, ${curr.px.toFixed(1)} ${curr.py.toFixed(1)}`;
  }
  return d;
}

export default function ClarityBento() {
  const [depth, setDepth] = useState<number>(68);

  const plotWidth = CHART_WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotHeight = CHART_HEIGHT - PAD_TOP - PAD_BOTTOM;

  const coords = useMemo(() => {
    return BASE_POINTS.map((pt) => {
      const px = PAD_LEFT + pt.x * plotWidth;
      const py = PAD_TOP + (1 - pt.y / 100) * plotHeight;
      return { ...pt, px, py };
    });
  }, [plotWidth, plotHeight]);

  const fullPath = useMemo(() => buildSmoothPath(coords), [coords]);

  const areaPath = useMemo(() => {
    const last = coords[coords.length - 1];
    const first = coords[0];
    const baseline = PAD_TOP + plotHeight;
    return `${fullPath} L ${last.px.toFixed(1)} ${baseline.toFixed(1)} L ${first.px.toFixed(1)} ${baseline.toFixed(1)} Z`;
  }, [coords, fullPath, plotHeight]);

  // Compute interpolated marker position matching slider depth (0..100)
  const activePoint = useMemo(() => {
    const t = depth / 100;
    let left = coords[0];
    let right = coords[coords.length - 1];
    for (let i = 0; i < coords.length - 1; i++) {
      if (t >= coords[i].x && t <= coords[i + 1].x) {
        left = coords[i];
        right = coords[i + 1];
        break;
      }
    }
    const span = right.x - left.x || 1;
    const localT = (t - left.x) / span;
    const px = left.px + (right.px - left.px) * localT;
    const py = left.py + (right.py - left.py) * localT;
    const value = Math.round(left.y + (right.y - left.y) * localT);
    return { px, py, value };
  }, [coords, depth]);

  const depthLabel =
    depth < 28
      ? 'Quick scan'
      : depth < 55
      ? 'Balanced'
      : depth < 82
      ? 'Deep synthesis'
      : 'Peak analysis';

  const handleChartPointer = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.buttons !== 1 && e.type !== 'click') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xRatio = ((e.clientX - rect.left) / rect.width) * CHART_WIDTH;
    const clamped = Math.max(0, Math.min(1, (xRatio - PAD_LEFT) / plotWidth));
    setDepth(Math.round(clamped * 100));
  };

  return (
    <section
      id="features"
      className="relative w-full bg-white py-16 md:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-[#141614] text-balance leading-[1.1] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
          >
            <span className="font-medium">Built for clarity at </span>
            <span className="font-serif italic font-normal text-[1.12em] tracking-[-0.015em]">
              every step
            </span>
          </motion.h2>
          <p className="mt-3 text-[14.5px] md:text-[15px] text-[#5e635d]">
            Everything you need to think clearly and move faster.
          </p>
        </div>

        {/* Large atmospheric misty hills rounded showcase container */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-10 md:mt-12 rounded-[28px] overflow-hidden bg-[#1e261d] p-5 sm:p-7 md:p-10 shadow-[0_32px_80px_-28px_rgba(20,28,18,0.28)]"
        >
          {/* Misty green valley landscape backdrop */}
          <Image
            src="/images/hills_misty_backdrop_1797657558915.jpg"
            alt="Misty rolling green hills receding into calm morning fog"
            fill
            sizes="(max-width: 1240px) 100vw, 1240px"
            referrerPolicy="no-referrer"
            className="object-cover object-bottom"
          />
          {/* Top fade blending softly from crisp white mist into olive meadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/75 via-[#cad2ca]/25 to-[#161c14]/70"
          />

          {/* Bento Grid: Large Left Chart Card + Two Stacked Right Cards */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-stretch pt-6 md:pt-10">
            {/* Left Large Card: Context-driven intelligence */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-[22px] bg-[#1e241b]/42 backdrop-blur-md border border-white/20 p-5 sm:p-7 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.35)]">
              {/* Interactive Chart */}
              <div className="relative w-full">
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="text-[12px] font-medium text-white/75">
                    Signal clarity across reasoning depth
                  </span>
                  <span className="text-[12px] font-medium text-[#e4f584] tabular-nums">
                    {depthLabel} · {activePoint.value}%
                  </span>
                </div>

                <svg
                  viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
                  className="w-full h-auto cursor-crosshair select-none touch-none"
                  role="img"
                  aria-label={`Interactive context intelligence curve showing ${activePoint.value}% clarity at ${depthLabel} depth`}
                  onClick={handleChartPointer}
                  onPointerMove={handleChartPointer}
                >
                  <defs>
                    <linearGradient id="auralisLineFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#d4ea53" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#d4ea53" stopOpacity="0.0" />
                    </linearGradient>
                    <filter id="limeGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="2.2" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Horizontal gridlines & Y-axis labels */}
                  {Y_TICKS.map((tick) => {
                    const y = PAD_TOP + (1 - tick / 100) * plotHeight;
                    return (
                      <g key={tick}>
                        <line
                          x1={PAD_LEFT}
                          x2={CHART_WIDTH - PAD_RIGHT}
                          y1={y}
                          y2={y}
                          stroke="rgba(255,255,255,0.12)"
                          strokeWidth="1"
                          strokeDasharray="3 4"
                        />
                        <text
                          x={PAD_LEFT - 10}
                          y={y + 3.5}
                          textAnchor="end"
                          fill="rgba(255,255,255,0.62)"
                          fontSize="10"
                          className="tabular-nums"
                        >
                          {tick}%
                        </text>
                      </g>
                    );
                  })}

                  {/* Gradient area under line */}
                  <path d={areaPath} fill="url(#auralisLineFill)" />

                  {/* Main glowing chartreuse curve */}
                  <path
                    d={fullPath}
                    fill="none"
                    stroke="#d9ee62"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    filter="url(#limeGlow)"
                  />

                  {/* Vertical guide line at slider position */}
                  <line
                    x1={activePoint.px}
                    x2={activePoint.px}
                    y1={PAD_TOP}
                    y2={PAD_TOP + plotHeight}
                    stroke="rgba(217, 238, 98, 0.45)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />

                  {/* Active point indicator */}
                  <circle
                    cx={activePoint.px}
                    cy={activePoint.py}
                    r="9"
                    fill="rgba(217, 238, 98, 0.24)"
                  />
                  <circle
                    cx={activePoint.px}
                    cy={activePoint.py}
                    r="4.2"
                    fill="#f6fbd6"
                    stroke="#cbe340"
                    strokeWidth="2"
                  />

                  {/* X-axis endpoints */}
                  <text
                    x={PAD_LEFT}
                    y={CHART_HEIGHT - 4}
                    textAnchor="start"
                    fill="rgba(255,255,255,0.72)"
                    fontSize="10"
                  >
                    Quick scan
                  </text>
                  <text
                    x={CHART_WIDTH - PAD_RIGHT}
                    y={CHART_HEIGHT - 4}
                    textAnchor="end"
                    fill="rgba(255,255,255,0.72)"
                    fontSize="10"
                  >
                    Peak analysis
                  </text>
                </svg>
              </div>

              <div className="mt-6 pt-2">
                <h3 className="text-[21px] sm:text-[23px] font-serif italic text-white leading-[1.2]">
                  Context-driven intelligence
                </h3>
                <p className="mt-2 text-[13px] leading-[1.55] text-white/80 max-w-[54ch]">
                  AI continuously builds understanding over time — learning from
                  patterns, outcomes, and evolving context to deliver clearer
                  insights with every step.
                </p>
              </div>
            </div>

            {/* Right Column: Two Stacked Cards */}
            <div className="lg:col-span-5 flex flex-col gap-5 md:gap-6">
              {/* Top Card: Designed around people */}
              <div className="relative flex-1 min-h-[195px] rounded-[22px] overflow-hidden border border-white/20 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.35)] flex flex-col justify-end p-6">
                <Image
                  src="/images/hero_twilight_horizon_1797657560182.jpg"
                  alt="Person standing thoughtfully in warm golden meadow light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-[50%_46%] scale-[1.22] saturate-[1.08] brightness-[0.88]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131710]/90 via-[#1f2618]/40 to-transparent"
                />
                <div className="relative z-10">
                  <h3 className="text-[21px] font-serif italic text-white leading-[1.2]">
                    Designed around people
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.5] text-white/85 max-w-[34ch]">
                    AI that understands goals, behavior, and intent — not just
                    raw data.
                  </p>
                </div>
              </div>

              {/* Bottom Card: Adaptive reasoning */}
              <div className="rounded-[22px] bg-[#1e241b]/55 backdrop-blur-md border border-white/20 p-6 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.35)] flex flex-col justify-between gap-5">
                <div>
                  <h3 className="text-[21px] font-serif italic text-white leading-[1.2]">
                    Adaptive reasoning
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.5] text-white/80 max-w-[38ch]">
                    AI adjusts reasoning depth based on context and task
                    complexity.
                  </p>
                </div>

                {/* Interactive glowing chartreuse range slider */}
                <div className="pt-1">
                  <div className="flex items-center justify-between text-[11.5px] text-white/70 mb-2.5">
                    <label htmlFor="reasoning-depth-slider">
                      Reasoning depth
                    </label>
                    <span className="font-medium text-[#e4f584] tabular-nums">
                      {depth}% · {depthLabel}
                    </span>
                  </div>
                  <input
                    id="reasoning-depth-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={depth}
                    onChange={(e) => setDepth(Number(e.target.value))}
                    className="auralis-slider"
                    style={{
                      background: `linear-gradient(to right, #d4ea53 0%, #d4ea53 ${depth}%, rgba(255,255,255,0.2) ${depth}%, rgba(255,255,255,0.2) 100%)`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
