"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    principalLabel: "Capital (principal)",
    rateLabel: "Tasa de interés anual (%)",
    yearsLabel: "Plazo (años)",
    interestResult: "Interés generado",
    totalResult: "Monto final",
    invalid: "Introduce un capital, tasa y plazo válidos.",
    previewLabel: "Vista previa",
  },
  en: {
    principalLabel: "Principal",
    rateLabel: "Annual interest rate (%)",
    yearsLabel: "Term (years)",
    interestResult: "Interest earned",
    totalResult: "Final amount",
    invalid: "Enter a valid principal, rate, and term.",
    previewLabel: "Preview",
  },
  pt: {
    principalLabel: "Capital (principal)",
    rateLabel: "Taxa de juros anual (%)",
    yearsLabel: "Prazo (anos)",
    interestResult: "Juros gerados",
    totalResult: "Valor final",
    invalid: "Informe um capital, taxa e prazo válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function SimpleInterestCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [principal, setPrincipal] = useState("1000");
  const [rate, setRate] = useState("5");
  const [years, setYears] = useState("3");

  const result = useMemo(() => {
    const principalValue = Number(principal);
    const rateValue = Number(rate);
    const yearsValue = Number(years);

    if (!Number.isFinite(principalValue) || principalValue < 0) return null;
    if (!Number.isFinite(rateValue) || rateValue < 0) return null;
    if (!Number.isFinite(yearsValue) || yearsValue < 0) return null;

    const interest = principalValue * (rateValue / 100) * yearsValue;
    const total = principalValue + interest;

    return { interest, total };
  }, [principal, rate, years]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.principalLabel}</span>
            <input type="number" value={principal} onChange={(e) => setPrincipal(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.rateLabel}</span>
            <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} />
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
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmt(result.total)}</h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.totalResult}</p>
              <p style={{ margin: 0 }}>
                <strong>{t.interestResult}:</strong> {fmt(result.interest)}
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
