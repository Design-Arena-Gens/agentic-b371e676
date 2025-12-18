'use client';

import { useEffect, useMemo, useState } from 'react';
import { Camera, Hourglass, Rainbow, SunMoon } from 'lucide-react';

const filters = [
  {
    id: 'golden-hour',
    label: 'Golden Hour Simul',
    description: 'Instant warmth lift, directional sun streak, and cinematic skin tones.',
    metrics: ['+1.2EV highlight bloom', 'Color temp shift: +1800K', 'Tone mapping curve v2.1'],
    swatch: ['#f97316', '#fb923c', '#fde68a'],
  },
  {
    id: 'aurora',
    label: 'Aurora Flux',
    description: 'Polar light gradients with adaptive glow tracing.',
    metrics: ['Specular isolation', 'Hue orbit: 183°', 'Atmospheric haze guard'],
    swatch: ['#22d3ee', '#a855f7', '#6366f1'],
  },
  {
    id: 'nocturne',
    label: 'Nocturne Velvet',
    description: 'Velvety blacks, sapphire shadows, and diffused highlights.',
    metrics: ['Shadow lift: +12 points', 'Chromatic noise gate', 'Soft clip threshold 0.92'],
    swatch: ['#1e293b', '#312e81', '#6366f1'],
  },
];

export function RealtimeFiltersPanel() {
  const [activeFilter, setActiveFilter] = useState(filters[0]);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const handle = setInterval(() => {
      setTime((prev) => (prev + 1) % 360);
    }, 60);
    return () => clearInterval(handle);
  }, []);

  const pulse = useMemo(() => Math.sin((time / 360) * Math.PI * 2) * 0.35 + 0.65, [time]);

  return (
    <div className="rounded-3xl border border-amber-500/20 bg-gradient-to-br from-amber-50 via-white to-rose-50 p-6 shadow-xl shadow-amber-500/20 dark:from-amber-950 dark:via-zinc-950 dark:to-rose-950">
      <div className="flex items-start justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-amber-600 dark:text-amber-200">
            Real-Time AI Filters
          </span>
          <h3 className="mt-4 text-2xl font-semibold text-zinc-900 dark:text-white">
            Adaptive cinematic filters rendered in 16-bit color
          </h3>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            Each filter self-adjusts to ambient light and subject skin tone using frame-by-frame semantic tracking.
          </p>
        </div>
        <SunMoon className="size-10 text-amber-500 dark:text-amber-200" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter)}
              className={`w-full rounded-2xl border px-5 py-4 text-left transition ${
                activeFilter.id === filter.id
                  ? 'border-amber-500 bg-amber-500/20 text-amber-700 shadow-lg shadow-amber-500/30 dark:text-amber-200'
                  : 'border-amber-500/20 bg-white/80 text-zinc-700 hover:border-amber-500/40 hover:text-amber-600 dark:bg-white/10 dark:text-amber-100/70'
              }`}
              type="button"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold uppercase tracking-wide">
                  {filter.label}
                </span>
                <Rainbow className="size-4 text-amber-500 dark:text-amber-200" />
              </div>
              <p className="mt-2 text-xs text-amber-700/80 dark:text-amber-100/70">
                {filter.description}
              </p>
              <div className="mt-3 flex items-center gap-2">
                {filter.swatch.map((color) => (
                  <span
                    key={color}
                    className="size-6 rounded-full border border-white/50 shadow"
                    style={{ background: color }}
                  />
                ))}
              </div>
            </button>
          ))}
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-amber-500/20 bg-black/90 p-6 text-amber-100 shadow-inner shadow-amber-500/20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.35),transparent_60%)]" />
          <div className="relative flex flex-col gap-4">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.3em] text-amber-200">
              <span>16-bit LUT Engine</span>
              <Hourglass className="size-4" />
              <span>Render Pulse {pulse.toFixed(2)}</span>
            </div>
            <div
              className="h-48 w-full rounded-2xl border border-white/10 shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${activeFilter.swatch.join(', ')})`,
                opacity: pulse,
              }}
            />
            <ul className="space-y-2 text-xs text-amber-100/80">
              {activeFilter.metrics.map((metric) => (
                <li
                  key={metric}
                  className="flex items-center justify-between rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2"
                >
                  <span>{metric}</span>
                  <Camera className="size-4 text-amber-300" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
