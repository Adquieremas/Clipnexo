"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    amountLabel: "Monto inicial",
    rateLabel: "Tasa de inflación anual (%)",
    yearsLabel: "Número de años",
    resultLabel: "Valor ajustado por inflación",
    lossLabel: "Pérdida de poder de compra",
    invalid: "El monto debe ser mayor que 0 y los años mayores o iguales a 0.",
    previewLabel: "Vista previa",
  },
  en: {
    amountLabel: "Starting amount",
    rateLabel: "Annual inflation rate (%)",
    yearsLabel: "Number of years",
    resultLabel: "Inflation-adjusted value",
    lossLabel: "Loss of purchasing power",
    invalid: "The amount must be greater than 0 and years must be 0 or more.",
    previewLabel: "Preview",
  },
  pt: {
    amountLabel: "Valor inicial",
    rateLabel: "Taxa de inflação anual (%)",
    yearsLabel: "Número de anos",
    resultLabel: "Valor ajustado pela inflação",
    lossLabel: "Perda de poder de compra",
    invalid: "O valor deve ser maior que 0 e os anos devem ser 0 ou mais.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function InflationCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState("4");
  const [years, setYears] = useState("10");

  const result = useMemo(() => {
    const a = Number(amount);
    const r = Number(rate);
    const n = Number(years);
    if (!Number.isFinite(a) || a <= 0 || !Number.isFinite(r) || !Number.isFinite(n) || n < 0) return null;

    const futureValue = a * Math.pow(1 + r / 100, n);
    const realValue = a * Math.pow(1 + r / 100, -n);
    const loss = a - realValue;
    return { futureValue, realValue, loss };
  }, [amount, rate, years]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.amountLabel}</span>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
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
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmt(result.futureValue)}</h3>
              <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>{t.resultLabel}</p>
              <p style={{ margin: "12px 0 0", fontSize: "14px" }}>
                <strong>{t.lossLabel}:</strong> {fmt(result.loss)}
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
