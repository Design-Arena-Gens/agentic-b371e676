'use client';

import { useState } from 'react';
import { Clapperboard, Film, Waves } from 'lucide-react';

const focusTracks = [
  {
    id: 'director',
    title: 'Director Focus',
    summary: 'Tracks foreground talent with adaptive rack focus between subjects.',
    depthShift: '0.4s transition',
  },
  {
    id: 'orbit',
    title: 'Orbit Follow',
    summary: 'Keeps subject sharp while simulating cinematic dolly orbit.',
    depthShift: '0.7s transition',
  },
  {
    id: 'vogue',
    title: 'Vogue Glider',
    summary: 'Slow-sweeping focus drift crafted for fashion reels.',
    depthShift: '1.1s transition',
  },
];

const colorGrades = [
  { name: 'Aurora HDR', palette: ['#fb7185', '#f9a8d4', '#fcd34d'] },
  { name: 'Noir Lux', palette: ['#f3f4f6', '#111827', '#4b5563'] },
  { name: 'Emerald Pulse', palette: ['#34d399', '#10b981', '#064e3b'] },
];

export function CinematicVideoPanel() {
  const [track, setTrack] = useState(focusTracks[0]);
  const [grade, setGrade] = useState(colorGrades[0]);

  return (
    <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 p-6 text-white shadow-2xl shadow-cyan-500/20">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200">
            CinematicVideo Pro
          </span>
          <h3 className="mt-4 text-2xl font-semibold">
            8K HDR with director-grade stabilization
          </h3>
          <p className="mt-2 text-sm text-cyan-100/80">
            AI gimbal logic stabilizes handheld shots, while live depth sensing orchestrates Hollywood-style focus pulls and background defocus.
          </p>
        </div>
        <Clapperboard className="size-10 text-cyan-300" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-cyan-200">
            Dynamic Focus Profiles
          </h4>
          <div className="mt-3 space-y-3">
            {focusTracks.map((option) => (
              <button
                key={option.id}
                onClick={() => setTrack(option)}
                className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
                  track.id === option.id
                    ? 'border-cyan-300/80 bg-cyan-500/20 shadow-lg shadow-cyan-500/30'
                    : 'border-white/10 bg-white/5 text-cyan-100/80 hover:border-cyan-300/40'
                }`}
                type="button"
              >
                <div className="flex items-center justify-between gap-2 text-sm font-semibold uppercase tracking-wide">
                  {option.title}
                  <Film className="size-4" />
                </div>
                <p className="mt-2 text-xs text-cyan-100/70">{option.summary}</p>
                <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-cyan-200">
                  Depth shift: {option.depthShift}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-cyan-200">
            Hollywood Color Science
          </h4>
          <div className="mt-3 space-y-3">
            {colorGrades.map((option) => (
              <button
                key={option.name}
                onClick={() => setGrade(option)}
                className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
                  grade.name === option.name
                    ? 'border-cyan-300/80 bg-cyan-500/20 shadow-lg shadow-cyan-500/30'
                    : 'border-white/10 bg-white/5 text-cyan-100/80 hover:border-cyan-300/40'
                }`}
                type="button"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold uppercase tracking-wide">
                    {option.name}
                  </span>
                  <div className="flex items-center gap-2">
                    {option.palette.map((color) => (
                      <span
                        key={color}
                        className="size-5 rounded-full border border-white/20"
                        style={{ background: color }}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-[11px] uppercase tracking-[0.3em] text-cyan-200">
                  8K HDR Tone Engine active
                </p>
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4 text-xs uppercase tracking-[0.25em] text-cyan-200">
            <span>Active Stabilizer</span>
            <Waves className="size-5" />
            <span>Gyro Vector Lock</span>
          </div>
        </div>
      </div>
    </div>
  );
}
