"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    costLabel: "Costo de la campaña",
    clicksLabel: "Clics",
    cpc: "CPC",
    cpcNote: "Costo por cada clic",
    formulaNote: "CPC = costo ÷ clics",
    invalid: "Introduce un costo y unos clics válidos.",
    previewLabel: "Vista previa",
  },
  en: {
    costLabel: "Campaign cost",
    clicksLabel: "Clicks",
    cpc: "CPC",
    cpcNote: "Cost per click",
    formulaNote: "CPC = cost ÷ clicks",
    invalid: "Enter a valid cost and clicks.",
    previewLabel: "Preview",
  },
  pt: {
    costLabel: "Custo da campanha",
    clicksLabel: "Cliques",
    cpc: "CPC",
    cpcNote: "Custo por clique",
    formulaNote: "CPC = custo ÷ cliques",
    invalid: "Informe um custo e cliques válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function CpcCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [cost, setCost] = useState("750");
  const [clicks, setClicks] = useState("1200");

  const result = useMemo(() => {
    const costValue = Number(cost);
    const clicksValue = Number(clicks);
    if (!Number.isFinite(costValue) || costValue < 0) return null;
    if (!Number.isFinite(clicksValue) || clicksValue <= 0) return null;
    return costValue / clicksValue;
  }, [cost, clicks]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.costLabel}</span>
            <input type="number" value={cost} onChange={(e) => setCost(e.target.value)} />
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
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmt(result)}</h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.cpcNote}</p>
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
