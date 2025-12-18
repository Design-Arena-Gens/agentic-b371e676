'use client';

import { useId, useState } from 'react';
import { Droplet, Sparkle, Scan, Wand2 } from 'lucide-react';

const bokehStyles = [
  {
    id: 'cinematic',
    label: 'Cinematic',
    description: 'Anamorphic blur with horizontal flare highlights.',
    icon: Wand2,
  },
  {
    id: 'natural',
    label: 'Natural',
    description: 'Creamy background falloff with smooth transitions.',
    icon: Droplet,
  },
  {
    id: 'artistic',
    label: 'Artistic Swirls',
    description: 'Helical bokeh that wraps highlights with motion.',
    icon: Sparkle,
  },
];

const depthMetrics = [
  { label: 'LiDAR emulation', value: '±3mm precision' },
  { label: 'Dual-pixel fusion', value: '280 depth layers' },
  { label: 'Subject lock', value: 'Up to 4 faces tracked' },
];

export function PortraitPanel() {
  const [activeStyle, setActiveStyle] = useState(bokehStyles[0]);
  const gradientId = useId();

  return (
    <div className="relative overflow-hidden rounded-3xl border border-rose-500/20 bg-gradient-to-br from-pink-50 via-white to-rose-100 p-6 shadow-xl shadow-rose-500/20 dark:from-rose-950 dark:via-zinc-950 dark:to-zinc-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(244,114,182,0.35),transparent_60%)]" />
      <div className="relative flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-rose-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-rose-600 dark:text-rose-200">
              PortraitMode 4.0
            </span>
            <h3 className="mt-4 text-2xl font-semibold text-zinc-900 dark:text-white">
              Depth-mapped artistry with dynamic bokeh
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
              AI-driven LiDAR emulation generates 3D depth meshes in milliseconds, unlocking cinematic blur profiles with laser-sharp subject isolation.
            </p>
          </div>
          <Scan className="size-10 text-rose-500 dark:text-rose-200" />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-rose-200/70 bg-white/70 p-4 backdrop-blur-lg dark:border-rose-500/20 dark:bg-rose-950/40">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-rose-600 dark:text-rose-200">
              Depth Metrics
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-200">
              {depthMetrics.map((metric) => (
                <li key={metric.label} className="flex items-center justify-between gap-4 rounded-xl bg-white/80 px-3 py-2 dark:bg-white/5">
                  <span>{metric.label}</span>
                  <span className="font-semibold text-rose-600 dark:text-rose-200">{metric.value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-rose-200/70 bg-white/80 p-4 backdrop-blur-xl dark:border-rose-500/20 dark:bg-white/5">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-rose-600 dark:text-rose-200">
              Bokeh Stylizer
            </h4>
            <svg viewBox="0 0 200 200" className="mt-3 h-48 w-full">
              <defs>
                <radialGradient id={gradientId} cx="50%" cy="50%" r="70%">
                  <stop offset="0%" stopColor="rgba(244,63,94,0.85)" />
                  <stop offset="60%" stopColor="rgba(236,72,153,0.45)" />
                  <stop offset="100%" stopColor="rgba(244,114,182,0.1)" />
                </radialGradient>
              </defs>
              <rect
                width="200"
                height="200"
                rx="24"
                fill="url(#gradient)"
                className="fill-[url(#gradient)]"
              />
              <circle cx="90" cy="80" r="38" fill="url(#gradient)" opacity="0.6" />
              <circle cx="130" cy="120" r="32" fill="url(#gradient)" opacity="0.4" />
              <circle cx="60" cy="130" r="28" fill="url(#gradient)" opacity="0.35" />
            </svg>
            <div className="mt-3 flex flex-wrap gap-2">
              {bokehStyles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setActiveStyle(style)}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide transition ${
                    activeStyle.id === style.id
                      ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/40'
                      : 'bg-white/70 text-rose-600 hover:bg-rose-100 dark:bg-rose-900/60 dark:text-rose-100'
                  }`}
                  type="button"
                >
                  <style.icon className="size-4" />
                  {style.label}
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-rose-700 dark:text-rose-100/80">
              {activeStyle.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
