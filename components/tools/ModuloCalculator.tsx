"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    dividendLabel: "Dividendo (a)",
    divisorLabel: "Divisor (b)",
    resultLabel: "a mod b",
    quotientLabel: "Cociente entero",
    formula: (a: number, b: number, q: number, r: number) => `${a} = ${q} × ${b} + ${r}`,
    invalid: "El divisor no puede ser 0.",
    previewLabel: "Vista previa",
  },
  en: {
    dividendLabel: "Dividend (a)",
    divisorLabel: "Divisor (b)",
    resultLabel: "a mod b",
    quotientLabel: "Integer quotient",
    formula: (a: number, b: number, q: number, r: number) => `${a} = ${q} × ${b} + ${r}`,
    invalid: "The divisor cannot be 0.",
    previewLabel: "Preview",
  },
  pt: {
    dividendLabel: "Dividendo (a)",
    divisorLabel: "Divisor (b)",
    resultLabel: "a mod b",
    quotientLabel: "Quociente inteiro",
    formula: (a: number, b: number, q: number, r: number) => `${a} = ${q} × ${b} + ${r}`,
    invalid: "O divisor não pode ser 0.",
    previewLabel: "Visualização",
  },
} as const;

export default function ModuloCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [dividend, setDividend] = useState("17");
  const [divisor, setDivisor] = useState("5");

  const result = useMemo(() => {
    const a = Number(dividend);
    const b = Number(divisor);
    if (!Number.isFinite(a) || !Number.isFinite(b) || b === 0) return null;

    const remainder = ((a % b) + b) % b;
    const quotient = (a - remainder) / b;
    return { a, b, remainder, quotient };
  }, [dividend, divisor]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.dividendLabel}</span>
            <input type="number" value={dividend} onChange={(e) => setDividend(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.divisorLabel}</span>
            <input type="number" value={divisor} onChange={(e) => setDivisor(e.target.value)} />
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
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{result.remainder}</h3>
              <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>{t.resultLabel}</p>
              <p style={{ margin: "12px 0 0", fontSize: "14px" }}>
                <strong>{t.quotientLabel}:</strong> {result.quotient}
              </p>
              <p style={{ margin: "4px 0 0", fontSize: "13px", color: "var(--text-secondary)", fontFamily: "monospace" }}>
                {t.formula(result.a, result.b, result.quotient, result.remainder)}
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
