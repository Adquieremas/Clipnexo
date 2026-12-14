"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    costLabel: "Costo de la campaña",
    impressionsLabel: "Impresiones",
    cpm: "CPM",
    cpmNote: "Costo por cada 1,000 impresiones",
    formulaNote: "CPM = costo ÷ impresiones × 1,000",
    invalid: "Introduce un costo y unas impresiones válidas.",
    previewLabel: "Vista previa",
  },
  en: {
    costLabel: "Campaign cost",
    impressionsLabel: "Impressions",
    cpm: "CPM",
    cpmNote: "Cost per 1,000 impressions",
    formulaNote: "CPM = cost ÷ impressions × 1,000",
    invalid: "Enter a valid cost and impressions.",
    previewLabel: "Preview",
  },
  pt: {
    costLabel: "Custo da campanha",
    impressionsLabel: "Impressões",
    cpm: "CPM",
    cpmNote: "Custo por 1.000 impressões",
    formulaNote: "CPM = custo ÷ impressões × 1.000",
    invalid: "Informe um custo e impressões válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function CpmCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [cost, setCost] = useState("750");
  const [impressions, setImpressions] = useState("150000");

  const result = useMemo(() => {
    const costValue = Number(cost);
    const impressionsValue = Number(impressions);
    if (!Number.isFinite(costValue) || costValue < 0) return null;
    if (!Number.isFinite(impressionsValue) || impressionsValue <= 0) return null;
    return (costValue / impressionsValue) * 1000;
  }, [cost, impressions]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.costLabel}</span>
            <input type="number" value={cost} onChange={(e) => setCost(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.impressionsLabel}</span>
            <input type="number" value={impressions} onChange={(e) => setImpressions(e.target.value)} />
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
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmt(result)}</h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.cpmNote}</p>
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
