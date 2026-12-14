"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    spendLabel: "Gasto en anuncios",
    revenueLabel: "Ingresos generados por los anuncios",
    roas: "Retorno de inversión publicitaria",
    roasPercent: "ROAS en porcentaje",
    profit: "Ingresos menos gasto",
    formulaNote: "ROAS = ingresos ÷ gasto en anuncios",
    invalid: "Introduce un gasto e ingresos válidos.",
    previewLabel: "Vista previa",
  },
  en: {
    spendLabel: "Ad spend",
    revenueLabel: "Revenue from ads",
    roas: "Return on ad spend",
    roasPercent: "ROAS as a percentage",
    profit: "Revenue minus spend",
    formulaNote: "ROAS = revenue ÷ ad spend",
    invalid: "Enter a valid spend and revenue.",
    previewLabel: "Preview",
  },
  pt: {
    spendLabel: "Gasto com anúncios",
    revenueLabel: "Receita gerada pelos anúncios",
    roas: "Retorno sobre o investimento publicitário",
    roasPercent: "ROAS em porcentagem",
    profit: "Receita menos gasto",
    formulaNote: "ROAS = receita ÷ gasto com anúncios",
    invalid: "Informe um gasto e receita válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function RoasCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [spend, setSpend] = useState("2000");
  const [revenue, setRevenue] = useState("7400");

  const result = useMemo(() => {
    const spendValue = Number(spend);
    const revenueValue = Number(revenue);
    if (!Number.isFinite(spendValue) || spendValue <= 0) return null;
    if (!Number.isFinite(revenueValue) || revenueValue < 0) return null;
    const roas = revenueValue / spendValue;
    return { roas, roasPercent: roas * 100, profit: revenueValue - spendValue };
  }, [spend, revenue]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.spendLabel}</span>
            <input type="number" value={spend} onChange={(e) => setSpend(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.revenueLabel}</span>
            <input type="number" value={revenue} onChange={(e) => setRevenue(e.target.value)} />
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
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmt(result.roas)}×</h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.roas}</p>
              <p style={{ margin: 0 }}>
                <strong>{t.roasPercent}:</strong> {fmt(result.roasPercent)}%
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.profit}:</strong> {fmt(result.profit)}
              </p>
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
