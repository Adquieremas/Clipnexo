"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    currentLabel: "Ingreso mensual actual",
    growthLabel: "Crecimiento mensual esperado (%)",
    monthsLabel: "Meses a proyectar",
    monthCol: "Mes",
    revenueCol: "Ingreso proyectado",
    finalLabel: "Ingreso proyectado al final",
    totalLabel: "Ingreso acumulado total",
    invalid: "Escribe un ingreso actual positivo y un número de meses válido.",
    previewLabel: "Vista previa",
  },
  en: {
    currentLabel: "Current monthly income",
    growthLabel: "Expected monthly growth (%)",
    monthsLabel: "Months to project",
    monthCol: "Month",
    revenueCol: "Projected revenue",
    finalLabel: "Projected income at the end",
    totalLabel: "Total accumulated income",
    invalid: "Type a positive current income and a valid number of months.",
    previewLabel: "Preview",
  },
  pt: {
    currentLabel: "Renda mensal atual",
    growthLabel: "Crescimento mensal esperado (%)",
    monthsLabel: "Meses a projetar",
    monthCol: "Mês",
    revenueCol: "Receita projetada",
    finalLabel: "Receita projetada no final",
    totalLabel: "Receita acumulada total",
    invalid: "Digite uma renda atual positiva e um número de meses válido.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function RevenueCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [current, setCurrent] = useState("1000");
  const [growth, setGrowth] = useState("5");
  const [months, setMonths] = useState("12");

  const result = useMemo(() => {
    const currentValue = Number(current);
    const growthRate = Number(growth) / 100;
    const monthsValue = Math.round(Number(months));

    if (!Number.isFinite(currentValue) || currentValue <= 0) return null;
    if (!Number.isFinite(growthRate)) return null;
    if (!Number.isFinite(monthsValue) || monthsValue < 1 || monthsValue > 240) return null;

    const rows: { month: number; revenue: number }[] = [];
    let total = 0;
    let revenue = currentValue;
    for (let m = 1; m <= monthsValue; m += 1) {
      revenue = m === 1 ? currentValue : revenue * (1 + growthRate);
      total += revenue;
      rows.push({ month: m, revenue });
    }

    return { rows, total, final: revenue };
  }, [current, growth, months]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.currentLabel}</span>
            <input type="number" value={current} onChange={(e) => setCurrent(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.growthLabel}</span>
            <input type="number" value={growth} onChange={(e) => setGrowth(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.monthsLabel}</span>
            <input type="number" value={months} onChange={(e) => setMonths(e.target.value)} min={1} max={240} />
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
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmt(result.final)}</h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.finalLabel}</p>
              <p style={{ margin: 0 }}>
                <strong>{t.totalLabel}:</strong> {fmt(result.total)}
              </p>
            </section>

            <div style={{ marginTop: "16px", maxHeight: "260px", overflowY: "auto" }}>
              <table style={{ width: "100%", fontSize: "13px", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: "left", padding: "6px 8px", borderBottom: "1px solid var(--border)" }}>{t.monthCol}</th>
                    <th style={{ textAlign: "right", padding: "6px 8px", borderBottom: "1px solid var(--border)" }}>{t.revenueCol}</th>
                  </tr>
                </thead>
                <tbody>
                  {result.rows.map((row) => (
                    <tr key={row.month}>
                      <td style={{ padding: "4px 8px", borderBottom: "1px solid var(--border)" }}>{row.month}</td>
                      <td style={{ textAlign: "right", padding: "4px 8px", borderBottom: "1px solid var(--border)" }}>{fmt(row.revenue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
