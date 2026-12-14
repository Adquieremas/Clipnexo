"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    startValueLabel: "Valor inicial",
    endValueLabel: "Valor final",
    yearsLabel: "Número de años",
    resultLabel: "CAGR (tasa de crecimiento anual compuesto)",
    totalGrowthLabel: "Crecimiento total",
    invalid: "El valor inicial debe ser mayor que 0 y los años mayores que 0.",
    previewLabel: "Vista previa",
  },
  en: {
    startValueLabel: "Starting value",
    endValueLabel: "Ending value",
    yearsLabel: "Number of years",
    resultLabel: "CAGR (compound annual growth rate)",
    totalGrowthLabel: "Total growth",
    invalid: "The starting value must be greater than 0 and years greater than 0.",
    previewLabel: "Preview",
  },
  pt: {
    startValueLabel: "Valor inicial",
    endValueLabel: "Valor final",
    yearsLabel: "Número de anos",
    resultLabel: "CAGR (taxa de crescimento anual composta)",
    totalGrowthLabel: "Crescimento total",
    invalid: "O valor inicial deve ser maior que 0 e os anos maiores que 0.",
    previewLabel: "Visualização",
  },
} as const;

function fmtPercent(n: number): string {
  return (Math.round(n * 100 * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function CagrCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [startValue, setStartValue] = useState("10000");
  const [endValue, setEndValue] = useState("16000");
  const [years, setYears] = useState("3");

  const result = useMemo(() => {
    const start = Number(startValue);
    const end = Number(endValue);
    const n = Number(years);
    if (!Number.isFinite(start) || start <= 0 || !Number.isFinite(end) || end < 0 || !Number.isFinite(n) || n <= 0) {
      return null;
    }

    const cagr = Math.pow(end / start, 1 / n) - 1;
    const totalGrowth = (end - start) / start;
    return { cagr, totalGrowth };
  }, [startValue, endValue, years]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.startValueLabel}</span>
            <input type="number" value={startValue} onChange={(e) => setStartValue(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.endValueLabel}</span>
            <input type="number" value={endValue} onChange={(e) => setEndValue(e.target.value)} />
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
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmtPercent(result.cagr)}%</h3>
              <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>{t.resultLabel}</p>
              <p style={{ margin: "12px 0 0", fontSize: "14px" }}>
                <strong>{t.totalGrowthLabel}:</strong> {fmtPercent(result.totalGrowth)}%
              </p>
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
