'use client';

import { useEffect, useMemo, useState } from 'react';
import { Sparkles, Star, Telescope } from 'lucide-react';

const modes = [
  {
    id: 'nightscape',
    title: 'Nightography+',
    description:
      'Multi-frame fusion with neural denoise stack retains crisp highlights while preserving midnight tones.',
    icon: Sparkles,
    exposure: '6 stacked exposures · 0.1s each',
    enhancements: [
      'Neural Radiance Map clean-up',
      'Dynamic sky masking',
      'Shadow tone recovery',
    ],
  },
  {
    id: 'astro',
    title: 'Astrophotography',
    description:
      'Hyperlapse star-trail-builder tracks celestial movement with sub-pixel alignment and deep contrast.',
    icon: Star,
    exposure: '240 stacked frames · 15s each',
    enhancements: ['Star trail composer', 'Color-calibrated Milky Way', 'Hot pixel purge'],
  },
  {
    id: 'deep-astro',
    title: 'Milky Way Composer',
    description:
      'AI tone mapping and HDR bracketing isolate nebula dust lanes for gallery-grade astro captures.',
    icon: Telescope,
    exposure: '180 light frames · 30 dark frames',
    enhancements: ['Adaptive tone lift', 'Nebula color grading', 'Atmospheric haze removal'],
  },
];

export function NightographyPanel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % modes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const active = useMemo(() => modes[activeIndex], [activeIndex]);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-violet-500/30 bg-gradient-to-br from-zinc-900 via-indigo-900 to-black p-6 shadow-2xl shadow-violet-500/30 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(196,181,253,0.25),transparent_60%)]" />
      <div className="relative flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em]">
              Nightography+
            </span>
            <h3 className="mt-4 text-2xl font-semibold">
              Extreme low-light clarity built for nocturnal creators
            </h3>
            <p className="mt-2 text-sm text-zinc-200/90">
              Let LuminaAI stack, align, and denoise every photon. From city glow to deep space, each mode calibrates luminosity and color science automatically.
            </p>
          </div>
          <active.icon className="size-10 text-violet-200" />
        </div>

        <div className="flex flex-wrap gap-2">
          {modes.map((mode, index) => (
            <button
              key={mode.id}
              onClick={() => setActiveIndex(index)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition ${
                index === activeIndex
                  ? 'border-white bg-white text-zinc-900 shadow-xl shadow-violet-500/40'
                  : 'border-white/30 text-white/70 hover:border-white/60 hover:text-white'
              }`}
              type="button"
            >
              {mode.title}
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-white/20 bg-white/5 p-5 backdrop-blur">
          <h4 className="text-lg font-semibold">{active.title}</h4>
          <p className="mt-2 text-sm text-zinc-200/80">{active.description}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-medium text-violet-100/90">
            <span className="rounded-full bg-white/10 px-3 py-1">Capture: {active.exposure}</span>
            {active.enhancements.map((enhancement) => (
              <span key={enhancement} className="rounded-full bg-white/5 px-3 py-1">
                {enhancement}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
