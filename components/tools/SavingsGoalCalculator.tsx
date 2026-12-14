"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    currentLabel: "Ahorro actual",
    goalLabel: "Meta de ahorro",
    contributionLabel: "Aporte mensual",
    rateLabel: "Interés anual (%)",
    monthsResult: "Meses para alcanzar la meta",
    yearsResult: "Equivale a",
    years: "años",
    months: "meses",
    totalContributed: "Total aportado",
    totalInterest: "Interés ganado",
    invalid: "Introduce una meta y un aporte mensual válidos.",
    unreachable: "Con estos valores no alcanzarás la meta. Aumenta el aporte mensual o la tasa de interés.",
    previewLabel: "Vista previa",
  },
  en: {
    currentLabel: "Current savings",
    goalLabel: "Savings goal",
    contributionLabel: "Monthly contribution",
    rateLabel: "Annual interest (%)",
    monthsResult: "Months to reach the goal",
    yearsResult: "Equivalent to",
    years: "years",
    months: "months",
    totalContributed: "Total contributed",
    totalInterest: "Interest earned",
    invalid: "Enter a valid goal and monthly contribution.",
    unreachable: "With these values you won't reach the goal. Increase the monthly contribution or the interest rate.",
    previewLabel: "Preview",
  },
  pt: {
    currentLabel: "Poupança atual",
    goalLabel: "Meta de poupança",
    contributionLabel: "Aporte mensal",
    rateLabel: "Juros anual (%)",
    monthsResult: "Meses para atingir a meta",
    yearsResult: "Equivale a",
    years: "anos",
    months: "meses",
    totalContributed: "Total aportado",
    totalInterest: "Juros ganhos",
    invalid: "Informe uma meta e um aporte mensal válidos.",
    unreachable: "Com esses valores você não atingirá a meta. Aumente o aporte mensal ou a taxa de juros.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

const MAX_MONTHS = 1200;

export default function SavingsGoalCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [current, setCurrent] = useState("0");
  const [goal, setGoal] = useState("5000");
  const [contribution, setContribution] = useState("200");
  const [rate, setRate] = useState("3");

  const result = useMemo(() => {
    const currentValue = Number(current) || 0;
    const goalValue = Number(goal);
    const contributionValue = Number(contribution) || 0;
    const rateValue = Number(rate);
    if (!Number.isFinite(goalValue) || goalValue <= 0) return null;
    if (!Number.isFinite(contributionValue) || contributionValue < 0) return null;
    if (!Number.isFinite(rateValue) || rateValue < 0) return null;

    if (currentValue >= goalValue) {
      return { months: 0, totalContributed: 0, totalInterest: 0 };
    }

    const monthlyRate = rateValue / 100 / 12;
    let balance = currentValue;
    let totalContributed = 0;
    let months = 0;
    while (balance < goalValue && months < MAX_MONTHS) {
      balance = balance * (1 + monthlyRate) + contributionValue;
      totalContributed += contributionValue;
      months += 1;
      if (contributionValue === 0 && monthlyRate <= 0) break;
    }

    if (balance < goalValue) return { unreachable: true } as const;

    const totalInterest = balance - currentValue - totalContributed;
    return { months, totalContributed, totalInterest: Math.max(0, totalInterest) };
  }, [current, goal, contribution, rate]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.currentLabel}</span>
            <input type="number" value={current} onChange={(e) => setCurrent(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.goalLabel}</span>
            <input type="number" value={goal} onChange={(e) => setGoal(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.contributionLabel}</span>
            <input type="number" value={contribution} onChange={(e) => setContribution(e.target.value)} />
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
        {result && "unreachable" in result ? (
          <div className="tool-empty">
            <strong>{t.unreachable}</strong>
          </div>
        ) : result ? (
          <div className="tool-combined-results">
            <section>
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{result.months}</h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.monthsResult}</p>
              <p style={{ margin: 0 }}>
                <strong>{t.yearsResult}:</strong> {Math.floor(result.months / 12)} {t.years}, {result.months % 12} {t.months}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.totalContributed}:</strong> {fmt(result.totalContributed)}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.totalInterest}:</strong> {fmt(result.totalInterest)}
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
