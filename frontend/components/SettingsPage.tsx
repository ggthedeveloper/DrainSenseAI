"use client";

import { SupportedLanguage, getTranslation } from "../lib/i18n";
import { ThemeToggle } from "./ThemeToggle";

interface SettingsPageProps {
  currentLang: SupportedLanguage;
  healthStatus: { status: string; model_version: string } | null;
}

export function SettingsPage({ currentLang, healthStatus }: SettingsPageProps) {
  const t = getTranslation(currentLang);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-normal tracking-tight text-[#181C1E] dark:text-[#F0EDE6]">
            {t.navSettings}
          </h1>
          <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-[#565E63] dark:text-[#9BA3A8]">
            Model retrain stays behind the operator token on the FastAPI backend. No secrets are stored in browser storage.
          </p>
        </div>
        <ThemeToggle />
      </div>

      <div className="rounded-xl border border-[#DFDAD0] bg-[#FCFBF8] p-5 text-sm dark:border-[#272E33] dark:bg-[#171C1F]">
        <div className="font-medium text-[#181C1E] dark:text-[#F0EDE6]">Backend Service</div>
        <p className="mt-1 text-[#565E63] dark:text-[#9BA3A8]">
          {healthStatus
            ? `${healthStatus.status}${healthStatus.model_version ? ` · ${healthStatus.model_version}` : ""}`
            : "The health check has not returned."}
        </p>
      </div>

      <div className="rounded-xl border border-[#DFDAD0] bg-[#FCFBF8] p-5 text-sm dark:border-[#272E33] dark:bg-[#171C1F]">
        <div className="font-medium text-[#181C1E] dark:text-[#F0EDE6]">Active Model Specification (v2.0)</div>
        <dl className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
          <div>
            <dt className="text-[#565E63] dark:text-[#9BA3A8]">Catchment Grid</dt>
            <dd className="font-mono mt-0.5 font-semibold text-[#181C1E] dark:text-[#F0EDE6]">1,100 × 250 m</dd>
          </div>
          <div>
            <dt className="text-[#565E63] dark:text-[#9BA3A8]">Holdout ROC-AUC</dt>
            <dd className="font-mono mt-0.5 font-semibold text-[#134E5E] dark:text-[#4FA3B5]">0.9920</dd>
          </div>
          <div>
            <dt className="text-[#565E63] dark:text-[#9BA3A8]">Precision</dt>
            <dd className="font-mono mt-0.5 font-semibold text-[#181C1E] dark:text-[#F0EDE6]">98.88%</dd>
          </div>
          <div>
            <dt className="text-[#565E63] dark:text-[#9BA3A8]">Brier Score</dt>
            <dd className="font-mono mt-0.5 font-semibold text-[#181C1E] dark:text-[#F0EDE6]">0.0638</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
