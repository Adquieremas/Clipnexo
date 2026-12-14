"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    impressionsLabel: "Impresiones",
    clicksLabel: "Clics",
    ctr: "CTR",
    ctrNote: "Tasa de clics",
    formulaNote: "CTR = clics ÷ impresiones",
    invalid: "Introduce impresiones y clics válidos.",
    previewLabel: "Vista previa",
  },
  en: {
    impressionsLabel: "Impressions",
    clicksLabel: "Clicks",
    ctr: "CTR",
    ctrNote: "Click-through rate",
    formulaNote: "CTR = clicks ÷ impressions",
    invalid: "Enter valid impressions and clicks.",
    previewLabel: "Preview",
  },
  pt: {
    impressionsLabel: "Impressões",
    clicksLabel: "Cliques",
    ctr: "CTR",
    ctrNote: "Taxa de cliques",
    formulaNote: "CTR = cliques ÷ impressões",
    invalid: "Informe impressões e cliques válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmtPercent(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { maximumFractionDigits: 2 });
}

export default function CtrCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [impressions, setImpressions] = useState("48000");
  const [clicks, setClicks] = useState("960");

  const result = useMemo(() => {
    const impressionsValue = Number(impressions);
    const clicksValue = Number(clicks);
    if (!Number.isFinite(impressionsValue) || impressionsValue <= 0) return null;
    if (!Number.isFinite(clicksValue) || clicksValue < 0) return null;
    return (clicksValue / impressionsValue) * 100;
  }, [impressions, clicks]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.impressionsLabel}</span>
            <input type="number" value={impressions} onChange={(e) => setImpressions(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.clicksLabel}</span>
            <input type="number" value={clicks} onChange={(e) => setClicks(e.target.value)} />
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {result !== null ? (
          <div className="tool-combined-results">
            <section>
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmtPercent(result)}%</h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.ctrNote}</p>
              <p style={{ margin: "16px 0 0", fontSize: "12px", color: "var(--text-secondary)" }}>{t.formulaNote}</p>
            </section>
          </div>
        ) : (
          <div className="tool-empty">
            <strong>{t.invalid}</strong>
          </div>
        )}
      </div>
    </div>
  );
}
