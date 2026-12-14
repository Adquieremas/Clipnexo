"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    fixedCostsLabel: "Costos fijos totales",
    priceLabel: "Precio de venta por unidad",
    variableCostLabel: "Costo variable por unidad",
    unitsResult: "Unidades para el punto de equilibrio",
    revenueResult: "Ingresos en el punto de equilibrio",
    contributionResult: "Margen de contribución por unidad",
    contributionRatioResult: "Margen de contribución (%)",
    invalid: "Introduce costos fijos, precio y costo variable válidos (el precio debe ser mayor que el costo variable).",
    previewLabel: "Vista previa",
  },
  en: {
    fixedCostsLabel: "Total fixed costs",
    priceLabel: "Selling price per unit",
    variableCostLabel: "Variable cost per unit",
    unitsResult: "Break-even units",
    revenueResult: "Break-even revenue",
    contributionResult: "Contribution margin per unit",
    contributionRatioResult: "Contribution margin (%)",
    invalid: "Enter valid fixed costs, price, and variable cost (price must be higher than the variable cost).",
    previewLabel: "Preview",
  },
  pt: {
    fixedCostsLabel: "Custos fixos totais",
    priceLabel: "Preço de venda por unidade",
    variableCostLabel: "Custo variável por unidade",
    unitsResult: "Unidades do ponto de equilíbrio",
    revenueResult: "Receita no ponto de equilíbrio",
    contributionResult: "Margem de contribuição por unidade",
    contributionRatioResult: "Margem de contribuição (%)",
    invalid: "Informe custos fixos, preço e custo variável válidos (o preço deve ser maior que o custo variável).",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function BreakEvenCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [fixedCosts, setFixedCosts] = useState("5000");
  const [price, setPrice] = useState("50");
  const [variableCost, setVariableCost] = useState("20");

  const result = useMemo(() => {
    const fixedValue = Number(fixedCosts);
    const priceValue = Number(price);
    const variableValue = Number(variableCost);

    if (!Number.isFinite(fixedValue) || fixedValue < 0) return null;
    if (!Number.isFinite(priceValue) || priceValue <= 0) return null;
    if (!Number.isFinite(variableValue) || variableValue < 0) return null;
    if (variableValue >= priceValue) return null;

    const contribution = priceValue - variableValue;
    const contributionRatio = (contribution / priceValue) * 100;
    const units = fixedValue / contribution;
    const revenue = units * priceValue;

    return { units, revenue, contribution, contributionRatio };
  }, [fixedCosts, price, variableCost]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.fixedCostsLabel}</span>
            <input type="number" value={fixedCosts} onChange={(e) => setFixedCosts(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.priceLabel}</span>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.variableCostLabel}</span>
            <input type="number" value={variableCost} onChange={(e) => setVariableCost(e.target.value)} />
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
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmt(result.units)}</h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.unitsResult}</p>
              <p style={{ margin: 0 }}>
                <strong>{t.revenueResult}:</strong> {fmt(result.revenue)}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.contributionResult}:</strong> {fmt(result.contribution)}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.contributionRatioResult}:</strong> {fmt(result.contributionRatio)}%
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
