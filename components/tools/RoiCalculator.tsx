"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    investmentLabel: "Monto invertido",
    finalValueLabel: "Valor final (o ganancia)",
    yearsLabel: "Tiempo transcurrido (años, opcional)",
    roiResult: "ROI",
    profitResult: "Ganancia neta",
    annualizedResult: "ROI anualizado",
    invalid: "Introduce un monto invertido y un valor final válidos.",
    previewLabel: "Vista previa",
  },
  en: {
    investmentLabel: "Amount invested",
    finalValueLabel: "Final value (or profit)",
    yearsLabel: "Time elapsed (years, optional)",
    roiResult: "ROI",
    profitResult: "Net profit",
    annualizedResult: "Annualized ROI",
    invalid: "Enter a valid invested amount and final value.",
    previewLabel: "Preview",
  },
  pt: {
    investmentLabel: "Valor investido",
    finalValueLabel: "Valor final (ou lucro)",
    yearsLabel: "Tempo decorrido (anos, opcional)",
    roiResult: "ROI",
    profitResult: "Lucro líquido",
    annualizedResult: "ROI anualizado",
    invalid: "Informe um valor investido e um valor final válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function RoiCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [investment, setInvestment] = useState("1000");
  const [finalValue, setFinalValue] = useState("1500");
  const [years, setYears] = useState("2");

  const result = useMemo(() => {
    const investmentValue = Number(investment);
    const finalValueValue = Number(finalValue);
    const yearsValue = Number(years) || 0;

    if (!Number.isFinite(investmentValue) || investmentValue <= 0) return null;
    if (!Number.isFinite(finalValueValue)) return null;

    const profit = finalValueValue - investmentValue;
    const roi = (profit / investmentValue) * 100;
    const annualized = yearsValue > 0 ? (Math.pow(1 + roi / 100, 1 / yearsValue) - 1) * 100 : null;

    return { profit, roi, annualized };
  }, [investment, finalValue, years]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.investmentLabel}</span>
            <input type="number" value={investment} onChange={(e) => setInvestment(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.finalValueLabel}</span>
            <input type="number" value={finalValue} onChange={(e) => setFinalValue(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.yearsLabel}</span>
            <input type="number" value={years} onChange={(e) => setYears(e.target.value)} />
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {result ? (
          <div className="tool-combined-results">
            <section>
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmt(result.roi)}%</h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.roiResult}</p>
              <p style={{ margin: 0 }}>
                <strong>{t.profitResult}:</strong> {fmt(result.profit)}
              </p>
              {result.annualized !== null && (
                <p style={{ margin: "4px 0 0" }}>
                  <strong>{t.annualizedResult}:</strong> {fmt(result.annualized)}%
                </p>
              )}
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
