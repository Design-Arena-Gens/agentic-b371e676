'use client';

import { useMemo, useState } from 'react';
import { Aperture, Gauge, Sun, Moon, CloudFog } from 'lucide-react';

type SettingKey = 'ISO' | 'Shutter' | 'Aperture' | 'WB';

const aiPresets: Record<
  'golden hour' | 'low light' | 'studio',
  Record<SettingKey, string>
> = {
  'golden hour': {
    ISO: '100',
    Shutter: '1/250s',
    Aperture: 'f/2.8',
    WB: '5200K',
  },
  'low light': {
    ISO: '3200',
    Shutter: '1/30s',
    Aperture: 'f/1.4',
    WB: '3400K',
  },
  studio: {
    ISO: '200',
    Shutter: '1/160s',
    Aperture: 'f/5.6',
    WB: '5600K',
  },
};

const overrides: Record<SettingKey, string[]> = {
  ISO: ['100', '200', '400', '800', '1600', '3200', '6400'],
  Shutter: ['1/15s', '1/30s', '1/60s', '1/125s', '1/250s', '1/500s'],
  Aperture: ['f/1.4', 'f/2.0', 'f/2.8', 'f/4', 'f/5.6', 'f/8'],
  WB: ['2800K', '3400K', '4200K', '5200K', '6500K'],
};

export function ProModePanel() {
  const [scene, setScene] = useState<'golden hour' | 'low light' | 'studio'>(
    'golden hour',
  );
  const [manual, setManual] = useState<Partial<Record<SettingKey, string>>>({});

  const activePreset = useMemo(() => aiPresets[scene], [scene]);

  const effectiveSetting = (key: SettingKey) =>
    manual[key] ? `${manual[key]} · manual` : `${activePreset[key]} · AI`;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/60 p-6 shadow-xl shadow-amber-500/10 backdrop-blur dark:bg-zinc-900/60">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-500">
            ProMode+ AI
          </span>
          <h3 className="mt-4 text-2xl font-semibold text-zinc-900 dark:text-white">
            Scene-aware exposure intelligence
          </h3>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            LuminaAI analyses lighting, movement, and subject depth to lock in
            studio-grade exposure—then lets you fine-tune with tactile overrides.
          </p>
        </div>
        <Aperture className="size-10 text-amber-500" />
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {(['golden hour', 'low light', 'studio'] as const).map((mode) => (
          <button
            key={mode}
            onClick={() => setScene(mode)}
            className={`group inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
              scene === mode
                ? 'border-amber-500 bg-amber-500 text-white shadow-lg shadow-amber-500/30 focus-visible:outline-amber-400'
                : 'border-white/20 bg-white/40 text-zinc-700 hover:border-amber-400 hover:text-amber-500 focus-visible:outline-amber-300 dark:bg-zinc-800/60 dark:text-zinc-300'
            }`}
            type="button"
          >
            {mode === 'golden hour' ? (
              <Sun className="size-4" />
            ) : mode === 'low light' ? (
              <Moon className="size-4" />
            ) : (
              <CloudFog className="size-4" />
            )}
            {mode}
          </button>
        ))}
      </div>

      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        {(Object.keys(activePreset) as SettingKey[]).map((key) => (
          <div
            key={key}
            className="rounded-2xl border border-white/10 bg-white/40 p-4 transition hover:border-amber-400 hover:shadow-md hover:shadow-amber-400/20 dark:bg-zinc-800/60"
          >
            <dt className="flex items-center justify-between text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              {key}
              <Gauge className="size-4 text-amber-500" />
            </dt>
            <dd className="mt-2 text-lg font-semibold text-zinc-900 dark:text-white">
              {effectiveSetting(key)}
            </dd>
            <div className="mt-3 flex flex-wrap gap-2">
              {overrides[key].map((option) => (
                <button
                  key={option}
                  onClick={() =>
                    setManual((prev) => ({
                      ...prev,
                      [key]: prev[key] === option ? undefined : option,
                    }))
                  }
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    manual[key] === option
                      ? 'bg-amber-500 text-white shadow shadow-amber-500/40'
                      : 'bg-white/60 text-zinc-700 hover:bg-amber-100 dark:bg-zinc-900/60 dark:text-zinc-300'
                  }`}
                  type="button"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}
