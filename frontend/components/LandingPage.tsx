"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Activity,
  ArrowRight,
  Cpu,
  Droplets,
  FileText,
  Layers,
  MapPin,
  Radar,
  ShieldCheck,
  Waves,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { RainField } from "@/components/RainField";
import { ThemeToggle } from "@/components/ThemeToggle";

const ease = [0.16, 1, 0.3, 1] as const;

interface LandingPageProps {
  onEnterDashboard: () => void;
}

const VALIDATION_METRICS = [
  {
    value: "0.9920",
    label: "ROC-AUC",
    detail: "Dry baseline to severe storm discrimination",
  },
  {
    value: "98.88%",
    label: "Precision",
    detail: "0.50% false alarm rate on 11,699 safe cells",
  },
  {
    value: "0.0638",
    label: "Brier Score",
    detail: "3-fold Platt sigmoid probability calibration",
  },
  {
    value: "0.44s",
    label: "Catchment Latency",
    detail: "Full 1,100-cell inference per run",
  },
];

const PIPELINE_TIERS = [
  {
    tier: "TIER 01",
    title: "Topographic Surface Archetyping",
    model: "K-Means Clustering (K = 4)",
    description:
      "Segments Vijayawada into four physical terrain regimes before evaluating rainfall, separating steep runoff ridges from low-lying alluvial sinks.",
    tags: ["Steep Upland 3.8%", "Commercial Core 26.0%", "Alluvial Basin 63.6%", "Permeable Fringe 6.5%"],
  },
  {
    tier: "TIER 02",
    title: "Calibrated Inundation Nowcasting",
    model: "Platt-Calibrated XGBoost (v2.0)",
    description:
      "Combines 7 static terrain & drainage features with 24h CWC rainfall and Prakasam Barrage stage telemetry to score inundation probability on each 250 m cell.",
    tags: ["rain_24h_mm (42.3%)", "tpi_11 (24.7%)", "elevation_m (14.1%)", "topographic_trap_index (8.9%)"],
  },
  {
    tier: "TIER 03",
    title: "Failure Attribution & D8 Routing",
    model: "Multi-Class Attribution + Manning Cascade",
    description:
      "Pinpoints why a sector floods—depression pooling, runoff choke, or barrage backwater—then traces downstream cascades and generates NDMA Form D-4 action plans.",
    tags: ["DEPRESSION_TRAP", "SURFACE_RUNOFF_CHOKE", "BARRAGE_BACKWATER", "COMBINED_COMPOUND"],
  },
];

const DATA_SOURCES = [
  {
    icon: Layers,
    name: "Copernicus GLO-30 DEM",
    spec: "30 m terrain elevation, slope & TPI-11",
  },
  {
    icon: Droplets,
    name: "CWC Daily Rain Gauges",
    spec: "Krishna catchment precipitation (mm)",
  },
  {
    icon: Waves,
    name: "Prakasam Barrage SCADA",
    spec: "Live river stage & backwater head (m)",
  },
  {
    icon: MapPin,
    name: "Municipal GIS Drainage",
    spec: "Drainage density & SCS Curve Number",
  },
];

const FEATURE_DRIVERS = [
  { label: "rain_24h_mm", pct: 42.3 },
  { label: "tpi_11", pct: 24.7 },
  { label: "elevation_m", pct: 14.1 },
  { label: "topographic_trap_index", pct: 8.9 },
];

export function LandingPage({ onEnterDashboard }: LandingPageProps) {
  const reduce = useReducedMotion();

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease },
        };

  return (
    <div className="relative min-h-[100dvh] overflow-x-clip bg-[#F3F7F6] text-[#12262A] transition-colors duration-200 dark:bg-[#091316] dark:text-[#E6F1EF]">
      <RainField />

      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 border-b border-[#D5E2E0]/80 bg-[#F3F7F6]/85 backdrop-blur-md dark:border-[#1E353A]/85 dark:bg-[#091316]/85">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#115E59] text-[#FBFDFC] shadow-sm dark:bg-[#14B8A6] dark:text-[#071316]">
              <Radar className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold tracking-tight text-[#12262A] dark:text-[#E6F1EF]">
              DrainSense<span className="text-[#115E59] dark:text-[#2DD4BF]">AI</span>
            </span>
            <span className="hidden rounded-md border border-[#D5E2E0] bg-[#FBFDFC] px-2 py-0.5 font-mono text-[11px] font-medium text-[#4C5E62] sm:inline-block dark:border-[#1E353A] dark:bg-[#0F1E22] dark:text-[#96B0AC]">
              v2.0 · Vijayawada
            </span>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#4C5E62] md:flex dark:text-[#96B0AC]">
            <a href="#validation" className="hover:text-[#115E59] dark:hover:text-[#5EEAD4]">
              Validation
            </a>
            <a href="#pipeline" className="hover:text-[#115E59] dark:hover:text-[#5EEAD4]">
              3-Tier Pipeline
            </a>
            <a href="#sources" className="hover:text-[#115E59] dark:hover:text-[#5EEAD4]">
              Catchment Data
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Button
              type="button"
              onClick={onEnterDashboard}
              className="bg-[#115E59] text-[#FBFDFC] hover:bg-[#0D4A46] dark:bg-[#14B8A6] dark:text-[#071316] dark:hover:bg-[#2DD4BF]"
            >
              Open console
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 mx-auto max-w-[1360px] px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          {/* Left Narrative */}
          <div>
            <motion.div
              className="inline-flex items-center gap-2 rounded-full border border-[#C2D8D4] bg-[#FBFDFC] px-3 py-1 text-xs font-medium text-[#115E59] dark:border-[#1E353A] dark:bg-[#0F1E22] dark:text-[#5EEAD4]"
              {...rise(0)}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#115E59] dark:bg-[#2DD4BF]" />
              <span>Krishna River Basin · 250 m × 250 m Municipal Grid</span>
            </motion.div>

            <motion.h1
              className="mt-5 max-w-[15ch] text-4xl font-semibold leading-[1.04] tracking-tight text-[#12262A] sm:text-5xl lg:text-6xl dark:text-[#F0F7F6]"
              {...rise(0.05)}
            >
              Physics-informed urban flood{" "}
              <span className="text-[#115E59] dark:text-[#2DD4BF]">nowcasting.</span>
            </motion.h1>

            <motion.p
              className="mt-5 max-w-[52ch] text-base leading-relaxed text-[#4C5E62] sm:text-lg dark:text-[#96B0AC]"
              {...rise(0.1)}
            >
              Resolve short-term urban waterlogging risk across 1,100 municipal sectors in
              Vijayawada—combining USDA Curve Number runoff, topographic trapping, and calibrated
              machine learning for NDMA-ready dispatch.
            </motion.p>

            <motion.div className="mt-8 flex flex-wrap items-center gap-3" {...rise(0.15)}>
              <Button
                type="button"
                size="lg"
                onClick={onEnterDashboard}
                className="bg-[#115E59] px-6 text-[#FBFDFC] shadow-[0_8px_20px_-6px_rgba(17,94,89,0.45)] hover:bg-[#0D4A46] dark:bg-[#14B8A6] dark:text-[#071316] dark:shadow-[0_10px_24px_-6px_rgba(20,184,166,0.4)] dark:hover:bg-[#2DD4BF]"
              >
                Launch command console
                <ArrowRight className="ml-2 h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </Button>
              <a
                href="#pipeline"
                className="inline-flex h-11 items-center justify-center rounded-md border border-[#C6D8D5] bg-[#FBFDFC] px-5 text-sm font-medium text-[#12262A] hover:border-[#115E59]/40 hover:bg-[#EAF2F0] dark:border-[#1E353A] dark:bg-[#0F1E22] dark:text-[#E6F1EF] dark:hover:border-[#2DD4BF]/40 dark:hover:bg-[#152A2F]"
              >
                Inspect 3-tier model
              </a>
            </motion.div>

            {/* Compact Hero KPIs */}
            <motion.div
              className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-[#D5E2E0] pt-6 dark:border-[#1E353A]"
              {...rise(0.2)}
            >
              <div>
                <p className="font-mono text-2xl font-semibold tracking-tight text-[#12262A] tabular dark:text-[#F0F7F6]">
                  0.9920
                </p>
                <p className="mt-0.5 text-xs text-[#4C5E62] dark:text-[#96B0AC]">Holdout ROC-AUC</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold tracking-tight text-[#115E59] tabular dark:text-[#2DD4BF]">
                  98.88%
                </p>
                <p className="mt-0.5 text-xs text-[#4C5E62] dark:text-[#96B0AC]">Alert precision</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold tracking-tight text-[#12262A] tabular dark:text-[#F0F7F6]">
                  1,100
                </p>
                <p className="mt-0.5 text-xs text-[#4C5E62] dark:text-[#96B0AC]">250 m ward sectors</p>
              </div>
            </motion.div>
          </div>

          {/* Right Layered Visual Specimen */}
          <motion.div className="relative" {...rise(0.12)}>
            <figure className="relative overflow-hidden rounded-2xl border border-[#C8D9D6] bg-[#12262A] shadow-[0_24px_56px_-20px_rgba(18,38,42,0.28)]">
              <img
                src="/monsoon_backdrop.jpg"
                alt="Monsoon cloud corridor over the Krishna River basin in Vijayawada"
                className="h-[340px] w-full object-cover opacity-85 sm:h-[420px]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1E22] via-[#12262A]/45 to-transparent" />

              {/* Top Telemetry Pill */}
              <div className="absolute left-4 right-4 top-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#0D1E22]/80 px-2.5 py-1 font-mono text-[11px] text-[#E6F1EF] backdrop-blur-sm">
                  <Activity className="h-3.5 w-3.5 text-[#5EEAD4]" strokeWidth={2} />
                  CATCHMENT: VJA-KRISHNA
                </span>
                <span className="rounded-md border border-[#5EEAD4]/30 bg-[#115E59]/85 px-2.5 py-1 font-mono text-[11px] text-[#FBFDFC] backdrop-blur-sm">
                  PLATT CALIBRATED v2.0
                </span>
              </div>

              {/* Bottom Feature Attribution Overlay */}
              <figcaption className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/15 bg-[#0D1E22]/88 p-4 text-[#F3F7F6] backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#99C2BC]">
                    Model Feature Importance (v2.0)
                  </span>
                  <span className="font-mono text-[11px] text-[#5EEAD4]">N = 17,600 holdout</span>
                </div>
                <div className="mt-3 space-y-2">
                  {FEATURE_DRIVERS.map((item) => (
                    <div key={item.label} className="grid grid-cols-[1fr_auto] items-center gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between font-mono text-[11px]">
                          <span className="text-[#E6F1EF]">{item.label}</span>
                          <span className="text-[#99C2BC] tabular">{item.pct}%</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-[#2DD4BF]"
                            style={{ width: `${Math.min(100, item.pct * 2)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </main>

      {/* Out-of-Time Holdout Validation Strip */}
      <section
        id="validation"
        className="relative z-10 border-y border-[#D5E2E0] bg-[#FBFDFC] dark:border-[#1E353A] dark:bg-[#0D1A1E]"
      >
        <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#115E59] dark:text-[#2DD4BF]">
                Holdout Evaluation · Jul–Oct 2025
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#12262A] dark:text-[#F0F7F6]">
                Verified against 17,600 spatiotemporal cell states
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#4C5E62] dark:text-[#96B0AC]">
              False alarms reduced from 464 to 58 (0.50% FPR) via 3-fold Platt sigmoid scaling.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALIDATION_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-[#DCE7E5] bg-[#F3F7F6]/65 p-5 dark:border-[#1E353A] dark:bg-[#112227]"
              >
                <p className="font-mono text-3xl font-semibold tracking-tight text-[#12262A] tabular dark:text-[#F0F7F6]">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#115E59] dark:text-[#5EEAD4]">
                  {metric.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4C5E62] dark:text-[#96B0AC]">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three-Tier Physics-Informed Architecture */}
      <section id="pipeline" className="relative z-10 mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#115E59] dark:text-[#2DD4BF]">
              Architecture
            </p>
            <h2 className="mt-2 max-w-[16ch] text-3xl font-semibold tracking-tight text-[#12262A] sm:text-4xl dark:text-[#F0F7F6]">
              Rain, terrain, and historical floods in three tiers.
            </h2>
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[#4C5E62] dark:text-[#96B0AC]">
              Rather than treating cities as flat statistical planes, DrainSenseAI embeds SCS Curve
              Number runoff, multi-scale Topographic Position Index, and Manning D8 flow routing
              directly into inference.
            </p>

            <div className="mt-8 space-y-3 rounded-xl border border-[#D5E2E0] bg-[#FBFDFC] p-5 dark:border-[#1E353A] dark:bg-[#0F1E22]">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#12262A] dark:text-[#F0F7F6]">
                <FileText className="h-4 w-4 text-[#115E59] dark:text-[#2DD4BF]" strokeWidth={1.85} />
                <span>NDMA Form D-4 Operational Output</span>
              </div>
              <p className="text-xs leading-relaxed text-[#4C5E62] dark:text-[#96B0AC]">
                Every high-risk cluster generates structured incident memorandums with pump
                allocation priorities and downstream cascade traces.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {PIPELINE_TIERS.map((item) => (
              <article
                key={item.tier}
                className="rounded-2xl border border-[#D5E2E0] bg-[#FBFDFC] p-6 shadow-[0_8px_24px_-16px_rgba(18,38,42,0.14)] dark:border-[#1E353A] dark:bg-[#0F1E22] dark:shadow-[0_12px_30px_-16px_rgba(0,0,0,0.45)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#115E59] dark:text-[#2DD4BF]">
                    {item.tier}
                  </span>
                  <span className="rounded-md bg-[#EAF2F0] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#115E59] dark:bg-[#132E33] dark:text-[#5EEAD4]">
                    {item.model}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-[#12262A] dark:text-[#F0F7F6]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4C5E62] dark:text-[#96B0AC]">
                  {item.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#DCE7E5] bg-[#F3F7F6] px-2.5 py-1 font-mono text-[11px] text-[#354B4F] dark:border-[#1E353A] dark:bg-[#091316] dark:text-[#99C2BC]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Catchment Data Sources */}
      <section
        id="sources"
        className="relative z-10 border-t border-[#D5E2E0] bg-[#FBFDFC] dark:border-[#1E353A] dark:bg-[#0D1A1E]"
      >
        <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#115E59] dark:text-[#2DD4BF]">
              Catchment Telemetry &amp; Terrain
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#12262A] dark:text-[#F0F7F6]">
              Grounded in satellite elevation and river-basin gauges
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DATA_SOURCES.map((source) => {
              const Icon = source.icon;
              return (
                <div
                  key={source.name}
                  className="rounded-xl border border-[#DCE7E5] bg-[#F3F7F6]/55 p-5 dark:border-[#1E353A] dark:bg-[#112227]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF2F0] text-[#115E59] dark:bg-[#132E33] dark:text-[#5EEAD4]">
                    <Icon className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                  </span>
                  <h3 className="mt-3.5 text-sm font-semibold text-[#12262A] dark:text-[#F0F7F6]">
                    {source.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4C5E62] dark:text-[#96B0AC]">
                    {source.spec}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="relative z-10 bg-[#115E59] text-[#FBFDFC] dark:border-t dark:border-[#1E353A] dark:bg-[#0D3D3A]">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-[#99F6E4]">
              <ShieldCheck className="h-4 w-4" strokeWidth={1.85} />
              <span>NO SIGN-IN REQUIRED · LIVE 250 M GRID</span>
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Inspect ranked wards, cascade traces, and model diagnostics.
            </h2>
          </div>
          <Button
            type="button"
            size="lg"
            onClick={onEnterDashboard}
            className="shrink-0 bg-[#FBFDFC] px-6 font-semibold text-[#115E59] shadow-md hover:bg-[#EAF2F0] dark:bg-[#14B8A6] dark:text-[#071316] dark:hover:bg-[#2DD4BF]"
          >
            Open command console
            <ArrowRight className="ml-2 h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#D5E2E0] bg-[#F3F7F6] py-6 text-xs text-[#4C5E62] dark:border-[#1E353A] dark:bg-[#091316] dark:text-[#96B0AC]">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Cpu className="h-3.5 w-3.5 text-[#115E59] dark:text-[#2DD4BF]" strokeWidth={1.85} />
            <span>DrainSenseAI v2.0 · Physics-Informed Urban Flood Nowcasting</span>
          </div>
          <span className="font-mono">Krishna River Basin · Vijayawada, AP</span>
        </div>
      </footer>
    </div>
  );
}
