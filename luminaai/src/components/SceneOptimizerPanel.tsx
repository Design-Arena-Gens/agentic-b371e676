'use client';

import { useMemo, useState } from 'react';
import {
  Building2,
  Coffee,
  Flower2,
  HeartPulse,
  Mountain,
  PawPrint,
  Sparkles,
} from 'lucide-react';

const scenes = [
  { id: 'gourmet', label: 'Gourmet', icon: Coffee, spectrum: ['#fb7185', '#f97316', '#facc15'], boost: ['Texture micro-contrast', 'Warm highlight bloom', 'Selective saturation'] },
  { id: 'pets', label: 'Pets', icon: PawPrint, spectrum: ['#34d399', '#22c55e', '#14b8a6'], boost: ['Fur detail lift', 'Eye sparkle enhancer', 'Motion blur guard'] },
  { id: 'flora', label: 'Botanical', icon: Flower2, spectrum: ['#a855f7', '#6366f1', '#22d3ee'], boost: ['Macro sharpness', 'Hue preservation', 'Dew highlight recovery'] },
  { id: 'city', label: 'Architecture', icon: Building2, spectrum: ['#38bdf8', '#0284c7', '#0f172a'], boost: ['Edge definition', 'Perspective balance', 'Sky gradient control'] },
  { id: 'outdoors', label: 'Adventure', icon: Mountain, spectrum: ['#f97316', '#22c55e', '#3b82f6'], boost: ['Dynamic range +3EV', 'Shadow tonal depth', 'Atmospheric dehaze'] },
  { id: 'wellness', label: 'Wellness', icon: HeartPulse, spectrum: ['#ec4899', '#f472b6', '#fde68a'], boost: ['Skin luminance', 'Calming tonality', 'Pulse aware color'] },
];

export function SceneOptimizerPanel() {
  const [active, setActive] = useState(scenes[0]);

  const gradient = useMemo(
    () =>
      `linear-gradient(135deg, ${active.spectrum[0]}, ${active.spectrum[1]}, ${active.spectrum[2]})`,
    [active],
  );

  return (
    <div className="rounded-3xl border border-emerald-500/20 bg-white/80 p-6 shadow-xl shadow-emerald-500/20 backdrop-blur dark:bg-emerald-950/40">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-600 dark:text-emerald-200">
            AI Scene Optimizer
          </span>
          <h3 className="mt-4 text-2xl font-semibold text-zinc-900 dark:text-white">
            1,000+ scene models with real-time tonal mapping
          </h3>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            Each scene profile amplifies mood-specific colors, micro-contrast, and texture detail, all on-device for lag-free creative intent.
          </p>
        </div>
        <Sparkles className="size-10 text-emerald-500 dark:text-emerald-200" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[240px,1fr]">
        <div className="flex flex-col gap-2">
          {scenes.map((scene) => {
            const Icon = scene.icon;
            return (
              <button
                key={scene.id}
                onClick={() => setActive(scene)}
                className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                  active.id === scene.id
                    ? 'border-emerald-500 bg-emerald-500/20 text-emerald-700 shadow-lg shadow-emerald-500/40 dark:text-emerald-100'
                    : 'border-emerald-500/20 bg-white/80 text-zinc-700 hover:border-emerald-500/40 hover:text-emerald-600 dark:bg-white/5 dark:text-emerald-200/70'
                }`}
                type="button"
              >
                <Icon className="size-5" />
                {scene.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-3xl border border-emerald-500/20 bg-white/80 p-6 shadow-inner shadow-emerald-500/10 dark:bg-white/5">
          <div
            className="h-40 w-full rounded-2xl border border-white/50 shadow-lg"
            style={{ background: gradient }}
          />
          <h4 className="mt-4 text-sm font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-200">
            Enhancement Stack
          </h4>
          <ul className="mt-2 space-y-2 text-sm text-zinc-700 dark:text-emerald-100/80">
            {active.boost.map((item) => (
              <li
                key={item}
                className="flex items-center justify-between rounded-xl border border-emerald-500/20 bg-white/70 px-4 py-2 dark:bg-white/5"
              >
                <span>{item}</span>
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-500 dark:text-emerald-200">
                  Active
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
