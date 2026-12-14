"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Mode = "fromMarkup" | "fromPrice";

const COPY = {
  es: {
    modeLabel: "Calcular a partir de",
    fromMarkup: "Costo y markup deseado",
    fromPrice: "Costo y precio de venta",
    costLabel: "Costo",
    markupLabel: "Markup deseado (%)",
    priceLabel: "Precio de venta",
    priceResult: "Precio de venta",
    markupResult: "Markup",
    marginResult: "Margen de beneficio equivalente",
    profitResult: "Ganancia por unidad",
    invalid: "Introduce un costo y markup (o precio) válidos.",
    previewLabel: "Vista previa",
  },
  en: {
    modeLabel: "Calculate from",
    fromMarkup: "Cost and target markup",
    fromPrice: "Cost and selling price",
    costLabel: "Cost",
    markupLabel: "Target markup (%)",
    priceLabel: "Selling price",
    priceResult: "Selling price",
    markupResult: "Markup",
    marginResult: "Equivalent profit margin",
    profitResult: "Profit per unit",
    invalid: "Enter a valid cost and markup (or price).",
    previewLabel: "Preview",
  },
  pt: {
    modeLabel: "Calcular a partir de",
    fromMarkup: "Custo e markup desejado",
    fromPrice: "Custo e preço de venda",
    costLabel: "Custo",
    markupLabel: "Markup desejado (%)",
    priceLabel: "Preço de venda",
    priceResult: "Preço de venda",
    markupResult: "Markup",
    marginResult: "Margem de lucro equivalente",
    profitResult: "Lucro por unidade",
    invalid: "Informe um custo e markup (ou preço) válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function MarkupCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [mode, setMode] = useState<Mode>("fromMarkup");
  const [cost, setCost] = useState("20");
  const [markup, setMarkup] = useState("50");
  const [price, setPrice] = useState("30");

  const result = useMemo(() => {
    const costValue = Number(cost);
    if (!Number.isFinite(costValue) || costValue < 0) return null;

    let priceValue: number;
    if (mode === "fromMarkup") {
      const markupValue = Number(markup);
      if (!Number.isFinite(markupValue) || markupValue < 0) return null;
      priceValue = costValue * (1 + markupValue / 100);
    } else {
      priceValue = Number(price);
      if (!Number.isFinite(priceValue) || priceValue <= 0) return null;
    }

    const profit = priceValue - costValue;
    const markupPct = costValue > 0 ? (profit / costValue) * 100 : 0;
    const marginPct = priceValue > 0 ? (profit / priceValue) * 100 : 0;

    return { price: priceValue, markup: markupPct, margin: marginPct, profit };
  }, [mode, cost, markup, price]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.modeLabel}</span>
            <select value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
              <option value="fromMarkup">{t.fromMarkup}</option>
              <option value="fromPrice">{t.fromPrice}</option>
            </select>
          </label>
          <label className="tool-field">
            <span>{t.costLabel}</span>
            <input type="number" value={cost} onChange={(e) => setCost(e.target.value)} />
          </label>
          {mode === "fromMarkup" ? (
            <label className="tool-field">
              <span>{t.markupLabel}</span>
              <input type="number" value={markup} onChange={(e) => setMarkup(e.target.value)} />
            </label>
          ) : (
            <label className="tool-field">
              <span>{t.priceLabel}</span>
              <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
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
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmt(result.price)}</h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.priceResult}</p>
              <p style={{ margin: 0 }}>
                <strong>{t.markupResult}:</strong> {fmt(result.markup)}%
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.marginResult}:</strong> {fmt(result.margin)}%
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
