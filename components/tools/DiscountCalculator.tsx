"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    originalLabel: "Precio original",
    discountLabel: "Descuento",
    percentOff: "% dto.",
    extraDiscountLabel: "Luego otro",
    stackButton: "Añadir otro descuento",
    removeButton: "Quitar",
    taxLabel: "Impuesto de venta",
    taxNote: "Opcional, se aplica después de los descuentos.",
    stackNote: "Los descuentos se multiplican, no se suman.",
    youPay: "Pagas",
    beforeTax: (n: string) => `${n} antes de impuesto`,
    youSave: "Ahorras",
    effectiveDiscount: "Descuento efectivo",
    salePrice: "Precio final",
    invalid: "Introduce un precio válido.",
    previewLabel: "Vista previa",
  },
  en: {
    originalLabel: "Original price",
    discountLabel: "Discount",
    percentOff: "% off",
    extraDiscountLabel: "Then an extra",
    stackButton: "Stack another discount",
    removeButton: "Remove",
    taxLabel: "Sales tax",
    taxNote: "Optional, applied after discounts.",
    stackNote: "Stacked discounts multiply, they don't add.",
    youPay: "You pay",
    beforeTax: (n: string) => `${n} before tax`,
    youSave: "You save",
    effectiveDiscount: "Effective discount",
    salePrice: "Sale price",
    invalid: "Enter a valid price.",
    previewLabel: "Preview",
  },
  pt: {
    originalLabel: "Preço original",
    discountLabel: "Desconto",
    percentOff: "% off",
    extraDiscountLabel: "Depois mais",
    stackButton: "Adicionar outro desconto",
    removeButton: "Remover",
    taxLabel: "Imposto sobre venda",
    taxNote: "Opcional, aplicado após os descontos.",
    stackNote: "Os descontos se multiplicam, não se somam.",
    youPay: "Você paga",
    beforeTax: (n: string) => `${n} antes do imposto`,
    youSave: "Você economiza",
    effectiveDiscount: "Desconto efetivo",
    salePrice: "Preço final",
    invalid: "Informe um preço válido.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function DiscountCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [original, setOriginal] = useState("80");
  const [discounts, setDiscounts] = useState<string[]>(["25"]);
  const [tax, setTax] = useState("0");

  const result = useMemo(() => {
    const originalValue = Number(original);
    if (!Number.isFinite(originalValue) || originalValue < 0) return null;

    let discounted = originalValue;
    for (const d of discounts) {
      const pct = Number(d) || 0;
      discounted *= 1 - pct / 100;
    }

    const taxPct = Number(tax) || 0;
    const youPay = discounted * (1 + taxPct / 100);
    const youSave = originalValue - discounted;
    const effectiveDiscount = originalValue !== 0 ? (youSave / originalValue) * 100 : 0;

    return { discounted, youPay, youSave, effectiveDiscount, hasTax: taxPct !== 0 };
  }, [original, discounts, tax]);

  const addDiscount = () => setDiscounts((prev) => [...prev, "10"]);
  const removeDiscount = (index: number) => setDiscounts((prev) => prev.filter((_, i) => i !== index));
  const updateDiscount = (index: number, value: string) =>
    setDiscounts((prev) => prev.map((d, i) => (i === index ? value : d)));

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.originalLabel}</span>
            <input type="number" value={original} onChange={(e) => setOriginal(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{discounts.length > 1 ? t.discountLabel : `${t.discountLabel} (${t.percentOff})`}</span>
            <input type="number" value={discounts[0]} onChange={(e) => updateDiscount(0, e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.taxLabel}</span>
            <input type="number" value={tax} onChange={(e) => setTax(e.target.value)} />
          </label>
        </div>

        {discounts.slice(1).map((d, i) => (
          <div className="tool-grid" key={i + 1} style={{ marginTop: "12px" }}>
            <label className="tool-field">
              <span>{t.extraDiscountLabel} ({t.percentOff})</span>
              <input type="number" value={d} onChange={(e) => updateDiscount(i + 1, e.target.value)} />
            </label>
            <button type="button" className="tool-button-secondary" onClick={() => removeDiscount(i + 1)} style={{ alignSelf: "end" }}>
              {t.removeButton}
            </button>
          </div>
        ))}

        <div className="tool-actions">
          <button type="button" className="tool-button-secondary" onClick={addDiscount}>
            {t.stackButton}
          </button>
        </div>

        <p style={{ margin: "12px 0 0", fontSize: "13px", color: "var(--text-secondary)" }}>{t.taxNote}</p>
        {discounts.length > 1 && (
          <p style={{ margin: "4px 0 0", fontSize: "13px", color: "var(--text-secondary)" }}>{t.stackNote}</p>
        )}
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {result ? (
          <div className="tool-combined-results">
            <section>
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmt(result.youPay)}</h3>
              {result.hasTax && (
                <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>
                  {t.beforeTax(fmt(result.discounted))}
                </p>
              )}
              <p style={{ margin: 0 }}>
                <strong>{t.youPay}:</strong> {fmt(result.youPay)}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.youSave}:</strong> {fmt(result.youSave)}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.effectiveDiscount}:</strong> {(Math.round(result.effectiveDiscount * 10) / 10).toFixed(1)}%
              </p>
              <p style={{ margin: "4px 0 0", fontSize: "13px", color: "var(--text-secondary)" }}>
                {t.salePrice}: {fmt(result.discounted)}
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
