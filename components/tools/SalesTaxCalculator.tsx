"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Mode = "add" | "remove";

const COPY = {
  es: {
    modeLabel: "El precio que tengo",
    add: "No incluye el impuesto",
    remove: "Ya incluye el impuesto",
    priceLabel: "Precio",
    rateLabel: "Tasa de impuesto (%)",
    netResult: "Precio sin impuesto",
    taxResult: "Monto del impuesto",
    totalResult: "Precio con impuesto",
    invalid: "Introduce un precio y una tasa de impuesto válidos.",
    previewLabel: "Vista previa",
  },
  en: {
    modeLabel: "The price I have",
    add: "Does not include tax",
    remove: "Already includes tax",
    priceLabel: "Price",
    rateLabel: "Tax rate (%)",
    netResult: "Price without tax",
    taxResult: "Tax amount",
    totalResult: "Price with tax",
    invalid: "Enter a valid price and tax rate.",
    previewLabel: "Preview",
  },
  pt: {
    modeLabel: "O preço que tenho",
    add: "Não inclui o imposto",
    remove: "Já inclui o imposto",
    priceLabel: "Preço",
    rateLabel: "Taxa de imposto (%)",
    netResult: "Preço sem imposto",
    taxResult: "Valor do imposto",
    totalResult: "Preço com imposto",
    invalid: "Informe um preço e uma taxa de imposto válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function SalesTaxCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [mode, setMode] = useState<Mode>("add");
  const [price, setPrice] = useState("100");
  const [rate, setRate] = useState("21");

  const result = useMemo(() => {
    const priceValue = Number(price);
    const rateValue = Number(rate);

    if (!Number.isFinite(priceValue) || priceValue < 0) return null;
    if (!Number.isFinite(rateValue) || rateValue < 0) return null;

    let net: number;
    let total: number;
    if (mode === "add") {
      net = priceValue;
      total = priceValue * (1 + rateValue / 100);
    } else {
      total = priceValue;
      net = priceValue / (1 + rateValue / 100);
    }

    return { net, total, tax: total - net };
  }, [mode, price, rate]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.modeLabel}</span>
            <select value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
              <option value="add">{t.add}</option>
              <option value="remove">{t.remove}</option>
            </select>
          </label>
          <label className="tool-field">
            <span>{t.priceLabel}</span>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.rateLabel}</span>
            <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} />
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
                <strong>{t.netResult}:</strong> {fmt(result.net)}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.taxResult}:</strong> {fmt(result.tax)}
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
