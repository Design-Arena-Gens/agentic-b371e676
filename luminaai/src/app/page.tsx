import { ArrowRight, Camera, Sparkles } from "lucide-react";
import Link from "next/link";

import { CinematicVideoPanel } from "@/components/CinematicVideoPanel";
import { NightographyPanel } from "@/components/NightographyPanel";
import { PortraitPanel } from "@/components/PortraitPanel";
import { ProModePanel } from "@/components/ProModePanel";
import { RealtimeFiltersPanel } from "@/components/RealtimeFiltersPanel";
import { SceneOptimizerPanel } from "@/components/SceneOptimizerPanel";

const featureHighlights = [
  {
    name: "ProMode+ AI",
    summary: "Automatic exposure intelligence with tactile manual overrides.",
  },
  {
    name: "Nightography+",
    summary: "Stacked noise reduction and astrophotography-grade alignment.",
  },
  {
    name: "PortraitMode 4.0",
    summary: "LiDAR-like depth mapping with signature bokeh styles.",
  },
  {
    name: "CinematicVideo Pro",
    summary: "8K HDR capture with AI stabilization and focus choreography.",
  },
  {
    name: "AI Scene Optimizer",
    summary: "Recognises 1,000+ scenes and tunes tone, texture, and contrast.",
  },
  {
    name: "Real-Time AI Filters",
    summary: "Adaptive filters like Golden Hour Simul rendered at 16-bit.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-950 to-black text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(250,204,21,0.08),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.12),transparent_70%)] blur-3xl" />

      <header className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 pb-20 pt-24 md:px-12 lg:pt-28">
        <nav className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-emerald-400" />
            LuminaAI
          </div>
          <div className="hidden gap-6 md:flex">
            <Link
              href="#features"
              className="transition hover:text-white"
            >
              Features
            </Link>
            <Link
              href="#technology"
              className="transition hover:text-white"
            >
              Technology
            </Link>
            <Link
              href="#create"
              className="transition hover:text-white"
            >
              Create
            </Link>
          </div>
          <Link
            href="mailto:hello@lumina.ai"
            className="rounded-full border border-white/20 px-4 py-2 text-[11px] font-semibold tracking-[0.25em] transition hover:border-white hover:text-white"
          >
            Early Access
          </Link>
        </nav>

        <div className="mx-auto grid w-full gap-10 text-center md:grid-cols-[1.1fr,0.9fr] md:text-left">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-zinc-300">
              Capture Brilliance, Powered by AI
            </span>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
              Computational artistry for the next generation of image makers.
            </h1>
            <p className="text-lg text-zinc-300 md:text-xl">
              LuminaAI unifies exposure science, depth perception, and real-time color intelligence so you can craft iconic footage in any light.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:justify-start">
              <Link
                href="#create"
                className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-zinc-900 transition hover:bg-zinc-200"
              >
                Begin Shooting
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="#technology"
                className="inline-flex items-center gap-3 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:border-white"
              >
                See the AI Stack
              </Link>
            </div>
          </div>
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 rounded-[48px] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent blur-3xl" />
            <div className="relative flex h-full w-full flex-col gap-4 rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-zinc-300">
                <span className="inline-flex items-center gap-2">
                  <Camera className="size-4" />
                  Live Preview
                </span>
                <span>8K HDR</span>
              </div>
              <div className="h-48 rounded-3xl bg-[radial-gradient(circle_at_top,rgba(250,204,21,0.35),transparent_55%)]" />
              <div className="grid gap-2 text-left text-[11px] uppercase tracking-[0.3em] text-zinc-300">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <span>AI Stabilizer</span>
                  <span>Locked</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <span>Dynamic Focus</span>
                  <span>Active</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <span>Color Engine</span>
                  <span>Hollywood</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 pb-32 md:px-12">
        <section
          id="features"
          className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl md:grid-cols-3"
        >
          {featureHighlights.map((feature) => (
            <div
              key={feature.name}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 text-left transition hover:border-white/30 hover:bg-white/10"
            >
              <h3 className="text-lg font-semibold text-white">{feature.name}</h3>
              <p className="mt-3 text-sm text-zinc-300">{feature.summary}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-10">
          <ProModePanel />
          <NightographyPanel />
          <PortraitPanel />
          <CinematicVideoPanel />
          <SceneOptimizerPanel />
          <RealtimeFiltersPanel />
        </section>

        <section
          id="create"
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-amber-400 via-rose-500 to-indigo-500 p-[1px]"
        >
          <div className="rounded-3xl bg-zinc-950 p-10 md:p-14">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl space-y-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-white">
                  Join LuminaAI Labs
                </span>
                <h2 className="text-3xl font-semibold md:text-4xl">
                  Be first to harness pro-grade AI cinematography.
                </h2>
                <p className="text-sm text-zinc-300 md:text-base">
                  Priority access unlocks tailored LUTs, on-device inferencing for Nightography+, and cross-device project syncing.
                </p>
              </div>
              <Link
                href="https://lumina.ai/signup"
                className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-zinc-900 transition hover:bg-zinc-200"
              >
                Request Access
                <Sparkles className="size-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative border-t border-white/10 bg-black/40 py-12 text-center text-xs uppercase tracking-[0.3em] text-zinc-500">
        LuminaAI © {new Date().getFullYear()} · Crafted for creators chasing brilliance.
      </footer>
    </div>
  );
}
