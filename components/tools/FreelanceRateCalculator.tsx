"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    incomeLabel: "Ingreso neto deseado al año",
    costsLabel: "Costos del negocio al año",
    taxLabel: "Tasa de impuestos",
    hoursLabel: "Horas facturables por semana",
    weeksOffLabel: "Semanas libres al año",
    hourlyRate: "Tarifa por hora",
    dayRate: "Tarifa por día (8h)",
    revenueNeeded: "Ingresos necesarios al año",
    billableHours: "Horas facturables al año",
    perMonth: "Por mes",
    formulaNote: "Tarifa = (ingreso ÷ (1 − impuesto) + costos) ÷ horas facturables al año",
    hours: "horas",
    invalid: "Introduce valores válidos para ingreso, horas y semanas.",
    previewLabel: "Vista previa",
  },
  en: {
    incomeLabel: "Desired yearly take-home",
    costsLabel: "Yearly business costs",
    taxLabel: "Tax rate",
    hoursLabel: "Billable hours per week",
    weeksOffLabel: "Weeks off per year",
    hourlyRate: "Hourly rate",
    dayRate: "Day rate (8h)",
    revenueNeeded: "Revenue needed per year",
    billableHours: "Billable hours per year",
    perMonth: "Per month",
    formulaNote: "Rate = (income ÷ (1 − tax) + costs) ÷ billable hours per year",
    hours: "hours",
    invalid: "Enter valid income, hours, and weeks.",
    previewLabel: "Preview",
  },
  pt: {
    incomeLabel: "Renda líquida desejada por ano",
    costsLabel: "Custos do negócio por ano",
    taxLabel: "Taxa de imposto",
    hoursLabel: "Horas faturáveis por semana",
    weeksOffLabel: "Semanas de folga por ano",
    hourlyRate: "Tarifa por hora",
    dayRate: "Tarifa por dia (8h)",
    revenueNeeded: "Receita necessária por ano",
    billableHours: "Horas faturáveis por ano",
    perMonth: "Por mês",
    formulaNote: "Tarifa = (renda ÷ (1 − imposto) + custos) ÷ horas faturáveis por ano",
    hours: "horas",
    invalid: "Informe valores válidos para renda, horas e semanas.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function FreelanceRateCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [income, setIncome] = useState("60000");
  const [costs, setCosts] = useState("6000");
  const [taxRate, setTaxRate] = useState("25");
  const [hoursPerWeek, setHoursPerWeek] = useState("25");
  const [weeksOff, setWeeksOff] = useState("6");

  const result = useMemo(() => {
    const incomeValue = Number(income);
    const costsValue = Number(costs) || 0;
    const taxValue = Number(taxRate) || 0;
    const hoursValue = Number(hoursPerWeek);
    const weeksOffValue = Number(weeksOff);

    if (!Number.isFinite(incomeValue) || incomeValue <= 0) return null;
    if (!Number.isFinite(hoursValue) || hoursValue <= 0) return null;
    if (!Number.isFinite(weeksOffValue) || weeksOffValue < 0 || weeksOffValue >= 52) return null;
    if (taxValue >= 100) return null;

    const revenueNeeded = incomeValue / (1 - taxValue / 100) + costsValue;
    const billableHoursPerYear = hoursValue * (52 - weeksOffValue);
    const hourlyRate = revenueNeeded / billableHoursPerYear;

    return {
      revenueNeeded,
      billableHoursPerYear,
      hourlyRate,
      dayRate: hourlyRate * 8,
      perMonth: revenueNeeded / 12,
    };
  }, [income, costs, taxRate, hoursPerWeek, weeksOff]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.incomeLabel}</span>
            <input type="number" value={income} onChange={(e) => setIncome(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.costsLabel}</span>
            <input type="number" value={costs} onChange={(e) => setCosts(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.taxLabel}</span>
            <input type="number" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.hoursLabel}</span>
            <input type="number" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.weeksOffLabel}</span>
            <input type="number" value={weeksOff} onChange={(e) => setWeeksOff(e.target.value)} />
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
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmt(result.hourlyRate)}</h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.hourlyRate}</p>
              <p style={{ margin: 0 }}>
                <strong>{t.dayRate}:</strong> {fmt(result.dayRate)}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.revenueNeeded}:</strong> {fmt(result.revenueNeeded)}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.billableHours}:</strong> {Math.round(result.billableHoursPerYear).toLocaleString()} {t.hours}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.perMonth}:</strong> {fmt(result.perMonth)}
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
