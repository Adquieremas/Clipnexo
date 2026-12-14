"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    saleLabel: "Monto de la venta",
    rateLabel: "Porcentaje de comisión (%)",
    commissionResult: "Comisión",
    netResult: "Neto para el vendedor",
    invalid: "Introduce un monto de venta y porcentaje de comisión válidos.",
    previewLabel: "Vista previa",
  },
  en: {
    saleLabel: "Sale amount",
    rateLabel: "Commission percentage (%)",
    commissionResult: "Commission",
    netResult: "Net to the seller",
    invalid: "Enter a valid sale amount and commission percentage.",
    previewLabel: "Preview",
  },
  pt: {
    saleLabel: "Valor da venda",
    rateLabel: "Percentual de comissão (%)",
    commissionResult: "Comissão",
    netResult: "Líquido para o vendedor",
    invalid: "Informe um valor de venda e percentual de comissão válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function CommissionCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [sale, setSale] = useState("1000");
  const [rate, setRate] = useState("10");

  const result = useMemo(() => {
    const saleValue = Number(sale);
    const rateValue = Number(rate);

    if (!Number.isFinite(saleValue) || saleValue < 0) return null;
    if (!Number.isFinite(rateValue) || rateValue < 0) return null;

    const commission = (saleValue * rateValue) / 100;
    const net = saleValue - commission;

    return { commission, net };
  }, [sale, rate]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.saleLabel}</span>
            <input type="number" value={sale} onChange={(e) => setSale(e.target.value)} />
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
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmt(result.commission)}</h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.commissionResult}</p>
              <p style={{ margin: 0 }}>
                <strong>{t.netResult}:</strong> {fmt(result.net)}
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
