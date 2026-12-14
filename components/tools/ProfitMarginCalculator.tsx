"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Mode = "fromPrice" | "fromMargin";

const COPY = {
  es: {
    modeLabel: "Calcular a partir de",
    fromPrice: "Costo y precio de venta",
    fromMargin: "Costo y margen deseado",
    costLabel: "Costo",
    priceLabel: "Precio de venta",
    marginLabel: "Margen deseado (%)",
    priceResult: "Precio de venta",
    marginResult: "Margen de beneficio",
    markupResult: "Markup",
    profitResult: "Ganancia por unidad",
    invalid: "Introduce un costo y precio (o margen) válidos.",
    previewLabel: "Vista previa",
  },
  en: {
    modeLabel: "Calculate from",
    fromPrice: "Cost and selling price",
    fromMargin: "Cost and target margin",
    costLabel: "Cost",
    priceLabel: "Selling price",
    marginLabel: "Target margin (%)",
    priceResult: "Selling price",
    marginResult: "Profit margin",
    markupResult: "Markup",
    profitResult: "Profit per unit",
    invalid: "Enter a valid cost and price (or margin).",
    previewLabel: "Preview",
  },
  pt: {
    modeLabel: "Calcular a partir de",
    fromPrice: "Custo e preço de venda",
    fromMargin: "Custo e margem desejada",
    costLabel: "Custo",
    priceLabel: "Preço de venda",
    marginLabel: "Margem desejada (%)",
    priceResult: "Preço de venda",
    marginResult: "Margem de lucro",
    markupResult: "Markup",
    profitResult: "Lucro por unidade",
    invalid: "Informe um custo e preço (ou margem) válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function ProfitMarginCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [mode, setMode] = useState<Mode>("fromPrice");
  const [cost, setCost] = useState("20");
  const [price, setPrice] = useState("50");
  const [targetMargin, setTargetMargin] = useState("40");

  const result = useMemo(() => {
    const costValue = Number(cost);
    if (!Number.isFinite(costValue) || costValue < 0) return null;

    let priceValue: number;
    if (mode === "fromPrice") {
      priceValue = Number(price);
      if (!Number.isFinite(priceValue) || priceValue <= 0) return null;
    } else {
      const marginValue = Number(targetMargin);
      if (!Number.isFinite(marginValue) || marginValue >= 100 || marginValue < 0) return null;
      priceValue = costValue / (1 - marginValue / 100);
    }

    const profit = priceValue - costValue;
    const margin = priceValue > 0 ? (profit / priceValue) * 100 : 0;
    const markup = costValue > 0 ? (profit / costValue) * 100 : 0;

    return { price: priceValue, margin, markup, profit };
  }, [mode, cost, price, targetMargin]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.modeLabel}</span>
            <select value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
              <option value="fromPrice">{t.fromPrice}</option>
              <option value="fromMargin">{t.fromMargin}</option>
            </select>
          </label>
          <label className="tool-field">
            <span>{t.costLabel}</span>
            <input type="number" value={cost} onChange={(e) => setCost(e.target.value)} />
          </label>
          {mode === "fromPrice" ? (
            <label className="tool-field">
              <span>{t.priceLabel}</span>
              <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
            </label>
          ) : (
            <label className="tool-field">
              <span>{t.marginLabel}</span>
              <input type="number" value={targetMargin} onChange={(e) => setTargetMargin(e.target.value)} />
            </label>
          )}
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {result ? (
          <div className="tool-combined-results">
            <section>
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmt(result.margin)}%</h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.marginResult}</p>
              <p style={{ margin: 0 }}>
                <strong>{t.priceResult}:</strong> {fmt(result.price)}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.markupResult}:</strong> {fmt(result.markup)}%
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.profitResult}:</strong> {fmt(result.profit)}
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
