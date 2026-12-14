"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Mode = "hourly" | "annual";

const COPY = {
  es: {
    iKnowLabel: "Conozco mi",
    hourlyRate: "Tarifa por hora",
    annualSalary: "Salario anual",
    amountLabel: "Monto",
    hoursPerWeekLabel: "Horas por semana",
    weeksPerYearLabel: "Semanas pagadas al año",
    annualSalaryResult: "Salario anual",
    hourlyRateResult: "Tarifa por hora",
    monthly: "Mensual",
    weekly: "Semanal",
    daily: "Diario (semana de 5 días)",
    formulaNote: "Anual = tarifa por hora × horas por semana × semanas al año",
    invalid: "Introduce valores válidos.",
    previewLabel: "Vista previa",
  },
  en: {
    iKnowLabel: "I know my",
    hourlyRate: "Hourly rate",
    annualSalary: "Annual salary",
    amountLabel: "Amount",
    hoursPerWeekLabel: "Hours per week",
    weeksPerYearLabel: "Paid weeks per year",
    annualSalaryResult: "Annual salary",
    hourlyRateResult: "Hourly rate",
    monthly: "Monthly",
    weekly: "Weekly",
    daily: "Daily (5-day week)",
    formulaNote: "Annual = hourly × hours per week × weeks per year",
    invalid: "Enter valid values.",
    previewLabel: "Preview",
  },
  pt: {
    iKnowLabel: "Eu sei meu",
    hourlyRate: "Valor por hora",
    annualSalary: "Salário anual",
    amountLabel: "Valor",
    hoursPerWeekLabel: "Horas por semana",
    weeksPerYearLabel: "Semanas pagas por ano",
    annualSalaryResult: "Salário anual",
    hourlyRateResult: "Valor por hora",
    monthly: "Mensal",
    weekly: "Semanal",
    daily: "Diário (semana de 5 dias)",
    formulaNote: "Anual = valor por hora × horas por semana × semanas por ano",
    invalid: "Informe valores válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function SalaryCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [mode, setMode] = useState<Mode>("hourly");
  const [amount, setAmount] = useState("35");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [weeksPerYear, setWeeksPerYear] = useState("52");

  const result = useMemo(() => {
    const amountValue = Number(amount);
    const hoursValue = Number(hoursPerWeek);
    const weeksValue = Number(weeksPerYear);

    if (!Number.isFinite(amountValue) || amountValue <= 0) return null;
    if (!Number.isFinite(hoursValue) || hoursValue <= 0) return null;
    if (!Number.isFinite(weeksValue) || weeksValue <= 0) return null;

    const annual = mode === "hourly" ? amountValue * hoursValue * weeksValue : amountValue;
    const hourly = mode === "hourly" ? amountValue : amountValue / (hoursValue * weeksValue);

    return {
      annual,
      hourly,
      monthly: annual / 12,
      weekly: annual / weeksValue,
      daily: annual / weeksValue / 5,
    };
  }, [mode, amount, hoursPerWeek, weeksPerYear]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.iKnowLabel}</span>
            <select value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
              <option value="hourly">{t.hourlyRate}</option>
              <option value="annual">{t.annualSalary}</option>
            </select>
          </label>
          <label className="tool-field">
            <span>{t.amountLabel}</span>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.hoursPerWeekLabel}</span>
            <input type="number" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.weeksPerYearLabel}</span>
            <input type="number" value={weeksPerYear} onChange={(e) => setWeeksPerYear(e.target.value)} />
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
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">
                {fmt(mode === "hourly" ? result.annual : result.hourly)}
              </h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>
                {mode === "hourly" ? t.annualSalaryResult : t.hourlyRateResult}
              </p>
              <p style={{ margin: 0 }}>
                <strong>{t.monthly}:</strong> {fmt(result.monthly)}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.weekly}:</strong> {fmt(result.weekly)}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.daily}:</strong> {fmt(result.daily)}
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
