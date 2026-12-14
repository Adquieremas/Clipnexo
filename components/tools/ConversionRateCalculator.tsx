"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    visitorsLabel: "Visitantes",
    conversionsLabel: "Conversiones",
    conversionRate: "Tasa de conversión",
    visitorsPerConversion: "Visitantes por conversión",
    formulaNote: "Tasa de conversión = conversiones ÷ visitantes",
    invalid: "Introduce visitantes y conversiones válidos.",
    previewLabel: "Vista previa",
  },
  en: {
    visitorsLabel: "Visitors",
    conversionsLabel: "Conversions",
    conversionRate: "Conversion rate",
    visitorsPerConversion: "Visitors per conversion",
    formulaNote: "Conversion rate = conversions ÷ visitors",
    invalid: "Enter valid visitors and conversions.",
    previewLabel: "Preview",
  },
  pt: {
    visitorsLabel: "Visitantes",
    conversionsLabel: "Conversões",
    conversionRate: "Taxa de conversão",
    visitorsPerConversion: "Visitantes por conversão",
    formulaNote: "Taxa de conversão = conversões ÷ visitantes",
    invalid: "Informe visitantes e conversões válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmtPercent(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { maximumFractionDigits: 2 });
}

function fmtRatio(n: number): string {
  return n.toLocaleString(undefined, { maximumFractionDigits: 6 });
}

export default function ConversionRateCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [visitors, setVisitors] = useState("12500");
  const [conversions, setConversions] = useState("310");

  const result = useMemo(() => {
    const visitorsValue = Number(visitors);
    const conversionsValue = Number(conversions);
    if (!Number.isFinite(visitorsValue) || visitorsValue <= 0) return null;
    if (!Number.isFinite(conversionsValue) || conversionsValue < 0) return null;
    return {
      rate: (conversionsValue / visitorsValue) * 100,
      visitorsPerConversion: conversionsValue > 0 ? visitorsValue / conversionsValue : null,
    };
  }, [visitors, conversions]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.visitorsLabel}</span>
            <input type="number" value={visitors} onChange={(e) => setVisitors(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.conversionsLabel}</span>
            <input type="number" value={conversions} onChange={(e) => setConversions(e.target.value)} />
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
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmtPercent(result.rate)}%</h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.conversionRate}</p>
              {result.visitorsPerConversion !== null && (
                <p style={{ margin: 0 }}>
                  <strong>{t.visitorsPerConversion}:</strong> {fmtRatio(result.visitorsPerConversion)}
                </p>
              )}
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
