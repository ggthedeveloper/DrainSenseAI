"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";

const ease = [0.16, 1, 0.3, 1] as const;

interface LandingPageProps {
  onEnterDashboard: () => void;
}

const VALIDATION_METRICS = [
  {
    value: "0.9920",
    label: "Holdout ROC-AUC",
    detail: "Discriminates dry baselines from severe monsoonal peaks.",
  },
  {
    value: "98.88%",
    label: "Precision",
    detail: "58 false alarms across 11,699 safe cell states (0.50% FPR).",
  },
  {
    value: "0.0638",
    label: "Brier Score",
    detail: "Calibrated probability via 3-fold Platt sigmoid scaling.",
  },
  {
    value: "0.44s",
    label: "Catchment Latency",
    detail: "Full 1,100-cell inference across Vijayawada per run.",
  },
];

const PIPELINE_TIERS = [
  {
    tier: "01",
    title: "Topographic Surface Archetyping",
    model: "K-Means (K = 4)",
    description:
      "Segments the catchment into Steep Upland (3.8%), Commercial Core (26.0%), Alluvial Basin (63.6%), and Permeable Fringe (6.5%) before storm telemetry arrives.",
  },
  {
    tier: "02",
    title: "Calibrated Inundation Nowcasting",
    model: "Platt-Calibrated XGBoost v2.0",
    description:
      "Combines 24h CWC rainfall (42.3% weight), multi-scale TPI-11 (24.7%), elevation (14.1%), topographic trap index (8.9%), and Prakasam Barrage stage.",
  },
  {
    tier: "03",
    title: "Failure Attribution & D8 Routing",
    model: "Manning Cascade + NDMA Form D-4",
    description:
      "Classifies root causes—depression trap, runoff choke, or barrage backwater—traces downstream cascades, and generates NDMA-aligned incident memos.",
  },
];

const DATA_SOURCES = [
  {
    name: "Copernicus GLO-30 DEM",
    spec: "30 m elevation, slope, TPI-11 & depression trapping",
  },
  {
    name: "CWC Daily Rain Gauges",
    spec: "Krishna basin daily precipitation series (mm)",
  },
  {
    name: "Prakasam Barrage SCADA",
    spec: "River stage & backwater head levels (m)",
  },
  {
    name: "Municipal GIS Drainage",
    spec: "Drainage density (km/km²) & USDA SCS Curve Number",
  },
];

export function LandingPage({ onEnterDashboard }: LandingPageProps) {
  const reduce = useReducedMotion();

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay, ease },
        };

  return (
    <div className="min-h-[100dvh] bg-[#F6F4EF] text-[#181C1E] transition-colors duration-200 dark:bg-[#101416] dark:text-[#F0EDE6]">
      {/* Editorial Masthead */}
      <header className="sticky top-0 z-30 border-b border-[#DFDAD0] bg-[#F6F4EF]/90 backdrop-blur-md dark:border-[#272E33] dark:bg-[#101416]/90">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-baseline gap-3">
            <span className="text-base font-semibold tracking-tight text-[#181C1E] dark:text-[#F0EDE6]">
              DrainSenseAI
            </span>
            <span className="hidden font-mono text-[11px] text-[#565E63] sm:inline dark:text-[#9BA3A8]">
              16.5062° N, 80.6480° E
            </span>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-[#565E63] md:flex dark:text-[#9BA3A8]">
            <a href="#validation" className="hover:text-[#181C1E] dark:hover:text-[#F0EDE6]">
              Validation
            </a>
            <a href="#pipeline" className="hover:text-[#181C1E] dark:hover:text-[#F0EDE6]">
              Pipeline
            </a>
            <a href="#sources" className="hover:text-[#181C1E] dark:hover:text-[#F0EDE6]">
              Telemetry
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <Button
              type="button"
              onClick={onEnterDashboard}
              className="bg-[#134E5E] px-4 text-[#FCFBF8] hover:bg-[#0E3B47] dark:bg-[#4FA3B5] dark:text-[#101416] dark:hover:bg-[#65B4C5]"
            >
              Open console
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </header>

      {/* Asymmetric Editorial Hero */}
      <main className="mx-auto max-w-[1320px] px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <motion.p
              className="font-mono text-xs uppercase tracking-[0.14em] text-[#B45309] dark:text-[#D97706]"
              {...rise(0)}
            >
              Vijayawada · Krishna River Basin
            </motion.p>

            <motion.h1
              className="font-display mt-4 max-w-[14ch] text-5xl font-normal leading-[1.02] tracking-[-0.02em] text-[#181C1E] sm:text-6xl lg:text-[4.25rem] dark:text-[#F0EDE6]"
              {...rise(0.04)}
            >
              Anticipate urban flooding{" "}
              <span className="italic text-[#134E5E] dark:text-[#4FA3B5]">
                before wards go under.
              </span>
            </motion.h1>

            <motion.p
              className="mt-6 max-w-[50ch] text-base leading-relaxed text-[#4E565B] sm:text-lg dark:text-[#9BA3A8]"
              {...rise(0.08)}
            >
              DrainSenseAI resolves short-term waterlogging risk across 1,100 municipal grid sectors
              (250 m × 250 m) in Vijayawada using SCS Curve Number hydrology, terrain trapping, and
              calibrated machine learning.
            </motion.p>

            <motion.div className="mt-8 flex flex-wrap items-center gap-5" {...rise(0.12)}>
              <Button
                type="button"
                size="lg"
                onClick={onEnterDashboard}
                className="bg-[#134E5E] px-6 text-[#FCFBF8] hover:bg-[#0E3B47] dark:bg-[#4FA3B5] dark:text-[#101416] dark:hover:bg-[#65B4C5]"
              >
                Open command console
                <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Button>
              <a
                href="#pipeline"
                className="text-sm font-medium text-[#181C1E] underline decoration-[#DFDAD0] underline-offset-4 hover:decoration-[#134E5E] dark:text-[#F0EDE6] dark:decoration-[#272E33] dark:hover:decoration-[#4FA3B5]"
              >
                How the 3-tier model works
              </a>
            </motion.div>

            {/* Hairline Telemetry Ledger */}
            <motion.dl
              className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-[#DFDAD0] border-t border-[#DFDAD0] pt-6 dark:divide-[#272E33] dark:border-[#272E33]"
              {...rise(0.16)}
            >
              <div className="pr-4">
                <dt className="text-xs text-[#565E63] dark:text-[#9BA3A8]">Holdout ROC-AUC</dt>
                <dd className="font-mono mt-1 text-2xl font-semibold text-[#181C1E] tabular dark:text-[#F0EDE6]">
                  0.9920
                </dd>
              </div>
              <div className="px-4">
                <dt className="text-xs text-[#565E63] dark:text-[#9BA3A8]">Alert precision</dt>
                <dd className="font-mono mt-1 text-2xl font-semibold text-[#134E5E] tabular dark:text-[#4FA3B5]">
                  98.88%
                </dd>
              </div>
              <div className="pl-4">
                <dt className="text-xs text-[#565E63] dark:text-[#9BA3A8]">250 m sectors</dt>
                <dd className="font-mono mt-1 text-2xl font-semibold text-[#181C1E] tabular dark:text-[#F0EDE6]">
                  1,100
                </dd>
              </div>
            </motion.dl>
          </div>

          {/* Real Documentary Photograph */}
          <motion.figure className="space-y-3" {...rise(0.1)}>
            <div className="overflow-hidden rounded-lg border border-[#DFDAD0] bg-[#E8E4DA] dark:border-[#272E33] dark:bg-[#171C1F]">
              <img
                src="/vijayawada-barrage.jpg"
                alt="Prakasam Barrage masonry piers over the Krishna River looking toward Indrakiladri Hill in Vijayawada"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#565E63] dark:text-[#9BA3A8]">
              <span>Prakasam Barrage &amp; Krishna River, Vijayawada</span>
              <span className="font-mono">SCADA stage anchor · v2.0</span>
            </figcaption>
          </motion.figure>
        </div>
      </main>

      {/* Holdout Validation Ledger */}
      <section
        id="validation"
        className="border-y border-[#DFDAD0] bg-[#FCFBF8] dark:border-[#272E33] dark:bg-[#151A1D]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 border-b border-[#DFDAD0] pb-6 sm:flex-row sm:items-end dark:border-[#272E33]">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#B45309] dark:text-[#D97706]">
                Out-of-Time Holdout · Jul–Oct 2025
              </p>
              <h2 className="font-display mt-1.5 text-3xl font-normal tracking-tight text-[#181C1E] dark:text-[#F0EDE6]">
                Validated across 17,600 spatiotemporal cell states
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#565E63] dark:text-[#9BA3A8]">
              Platt sigmoid scaling cut false alarms from 464 to 58 across safe test instances.
            </p>
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {VALIDATION_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1.5">
                <p className="font-mono text-3xl font-semibold tracking-tight text-[#181C1E] tabular dark:text-[#F0EDE6]">
                  {metric.value}
                </p>
                <p className="text-sm font-semibold text-[#134E5E] dark:text-[#4FA3B5]">
                  {metric.label}
                </p>
                <p className="text-xs leading-relaxed text-[#565E63] dark:text-[#9BA3A8]">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three-Tier Pipeline */}
      <section id="pipeline" className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="font-mono text-xs uppercase tracking-wider text-[#B45309] dark:text-[#D97706]">
              Hydrological Architecture
            </p>
            <h2 className="font-display mt-2 max-w-[14ch] text-3xl font-normal tracking-tight text-[#181C1E] sm:text-4xl dark:text-[#F0EDE6]">
              Rain, ground slope, and river backwater in sequence.
            </h2>
            <p className="mt-4 max-w-[42ch] text-base leading-relaxed text-[#4E565B] dark:text-[#9BA3A8]">
              Each cell score ranks short-term waterlogging susceptibility rather than synthetic
              water depth, pairing physical runoff equations with calibrated classification.
            </p>
          </div>

          <div className="divide-y divide-[#DFDAD0] border-y border-[#DFDAD0] dark:divide-[#272E33] dark:border-[#272E33]">
            {PIPELINE_TIERS.map((item) => (
              <article key={item.tier} className="grid gap-4 py-7 sm:grid-cols-[64px_1fr]">
                <span className="font-mono text-sm font-semibold text-[#B45309] dark:text-[#D97706]">
                  {item.tier}
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-[#181C1E] dark:text-[#F0EDE6]">
                      {item.title}
                    </h3>
                    <span className="font-mono text-xs text-[#134E5E] dark:text-[#4FA3B5]">
                      {item.model}
                    </span>
                  </div>
                  <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#4E565B] dark:text-[#9BA3A8]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Catchment Sources */}
      <section
        id="sources"
        className="border-t border-[#DFDAD0] bg-[#FCFBF8] dark:border-[#272E33] dark:bg-[#151A1D]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-wider text-[#B45309] dark:text-[#D97706]">
            Catchment Inputs
          </p>
          <h2 className="font-display mt-1.5 text-3xl font-normal tracking-tight text-[#181C1E] dark:text-[#F0EDE6]">
            Grounded in satellite terrain and basin gauges
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DATA_SOURCES.map((source) => (
              <div
                key={source.name}
                className="border-l-2 border-[#134E5E] pl-4 dark:border-[#4FA3B5]"
              >
                <h3 className="text-sm font-semibold text-[#181C1E] dark:text-[#F0EDE6]">
                  {source.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#565E63] dark:text-[#9BA3A8]">
                  {source.spec}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet CTA Strip */}
      <section className="bg-[#134E5E] text-[#FCFBF8] dark:border-t dark:border-[#272E33] dark:bg-[#171C1F]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#C7E0E6] dark:text-[#4FA3B5]">
              No sign-in required
            </p>
            <h2 className="font-display mt-1.5 text-3xl font-normal tracking-tight">
              Inspect ranked wards, cascade traces, and model diagnostics.
            </h2>
          </div>
          <Button
            type="button"
            size="lg"
            onClick={onEnterDashboard}
            className="shrink-0 bg-[#FCFBF8] px-6 font-semibold text-[#134E5E] hover:bg-[#EDE9E0] dark:bg-[#4FA3B5] dark:text-[#101416] dark:hover:bg-[#65B4C5]"
          >
            Open console
            <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#DFDAD0] bg-[#F6F4EF] py-6 text-xs text-[#565E63] dark:border-[#272E33] dark:bg-[#101416] dark:text-[#9BA3A8]">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <span>
            Built by <strong className="font-medium text-[#181C1E] dark:text-[#F0EDE6]">Gaurav Gautam</strong> &middot; DrainSenseAI v2.0
          </span>
          <span className="font-mono">Vijayawada, Andhra Pradesh &middot; 250 m Urban Flood Nowcasting</span>
        </div>
      </footer>
    </div>
  );
}
