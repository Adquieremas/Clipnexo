"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Compounding = "yearly" | "quarterly" | "monthly" | "daily";

const PERIODS_PER_YEAR: Record<Compounding, number> = {
  yearly: 1,
  quarterly: 4,
  monthly: 12,
  daily: 365,
};

const COPY = {
  es: {
    startingLabel: "Monto inicial",
    rateLabel: "Tasa de interés anual",
    yearsLabel: "Años",
    contributionLabel: "Aporte mensual",
    compoundingLabel: "Capitalización",
    yearly: "Anual",
    quarterly: "Trimestral",
    monthly: "Mensual",
    daily: "Diaria",
    finalBalance: "Saldo final",
    multiple: (n: string) => `${n}× lo aportado`,
    totalContributed: "Total aportado",
    interestEarned: "Interés ganado",
    yearByYear: "Saldo año por año",
    year: "Año",
    balance: "Saldo",
    contributed: "Aportado",
    interest: "Interés",
    invalid: "Introduce un monto, tasa y plazo válidos.",
    previewLabel: "Vista previa",
  },
  en: {
    startingLabel: "Starting amount",
    rateLabel: "Annual interest rate",
    yearsLabel: "Years",
    contributionLabel: "Monthly contribution",
    compoundingLabel: "Compounding",
    yearly: "Yearly",
    quarterly: "Quarterly",
    monthly: "Monthly",
    daily: "Daily",
    finalBalance: "Final balance",
    multiple: (n: string) => `${n}× what you put in`,
    totalContributed: "Total contributed",
    interestEarned: "Interest earned",
    yearByYear: "Year-by-year balance",
    year: "Year",
    balance: "Balance",
    contributed: "Contributed",
    interest: "Interest",
    invalid: "Enter a valid amount, rate, and term.",
    previewLabel: "Preview",
  },
  pt: {
    startingLabel: "Valor inicial",
    rateLabel: "Taxa de juros anual",
    yearsLabel: "Anos",
    contributionLabel: "Aporte mensal",
    compoundingLabel: "Capitalização",
    yearly: "Anual",
    quarterly: "Trimestral",
    monthly: "Mensal",
    daily: "Diária",
    finalBalance: "Saldo final",
    multiple: (n: string) => `${n}× o que você aportou`,
    totalContributed: "Total aportado",
    interestEarned: "Juros ganhos",
    yearByYear: "Saldo ano a ano",
    year: "Ano",
    balance: "Saldo",
    contributed: "Aportado",
    interest: "Juros",
    invalid: "Informe um valor, taxa e prazo válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

type YearRow = { year: number; balance: number; contributed: number; interest: number };

export default function CompoundInterestCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [starting, setStarting] = useState("10000");
  const [rate, setRate] = useState("7");
  const [years, setYears] = useState("20");
  const [contribution, setContribution] = useState("200");
  const [compounding, setCompounding] = useState<Compounding>("monthly");

  const result = useMemo(() => {
    const startingValue = Number(starting);
    const rateValue = Number(rate);
    const yearsValue = Number(years);
    const contributionValue = Number(contribution) || 0;

    if (!Number.isFinite(startingValue) || startingValue < 0) return null;
    if (!Number.isFinite(rateValue) || rateValue < 0) return null;
    if (!Number.isFinite(yearsValue) || yearsValue <= 0) return null;

    const periodsPerYear = PERIODS_PER_YEAR[compounding];
    const periodRate = rateValue / 100 / periodsPerYear;
    const subPeriodsPerMonth = periodsPerYear / 12;

    let balance = startingValue;
    let contributed = startingValue;
    const rows: YearRow[] = [];
    const totalMonths = Math.round(yearsValue * 12);

    for (let month = 1; month <= totalMonths; month++) {
      balance *= Math.pow(1 + periodRate, subPeriodsPerMonth);
      balance += contributionValue;
      contributed += contributionValue;
      if (month % 12 === 0) {
        rows.push({
          year: month / 12,
          balance,
          contributed,
          interest: balance - contributed,
        });
      }
    }

    const finalBalance = rows.length > 0 ? rows[rows.length - 1].balance : balance;
    const finalContributed = rows.length > 0 ? rows[rows.length - 1].contributed : contributed;

    return {
      finalBalance,
      totalContributed: finalContributed,
      interestEarned: finalBalance - finalContributed,
      multiple: finalContributed > 0 ? finalBalance / finalContributed : 0,
      rows,
    };
  }, [starting, rate, years, contribution, compounding]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.startingLabel}</span>
            <input type="number" value={starting} onChange={(e) => setStarting(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.rateLabel}</span>
            <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.yearsLabel}</span>
            <input type="number" value={years} onChange={(e) => setYears(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.contributionLabel}</span>
            <input type="number" value={contribution} onChange={(e) => setContribution(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.compoundingLabel}</span>
            <select value={compounding} onChange={(e) => setCompounding(e.target.value as Compounding)}>
              <option value="yearly">{t.yearly}</option>
              <option value="quarterly">{t.quarterly}</option>
              <option value="monthly">{t.monthly}</option>
              <option value="daily">{t.daily}</option>
            </select>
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
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmt(result.finalBalance)}</h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>
                {t.finalBalance} · {t.multiple((Math.round(result.multiple * 100) / 100).toFixed(2))}
              </p>
              <p style={{ margin: 0 }}>
                <strong>{t.totalContributed}:</strong> {fmt(result.totalContributed)}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.interestEarned}:</strong> {fmt(result.interestEarned)}
              </p>

              <p style={{ margin: "16px 0 6px", fontSize: "14px", fontWeight: 600 }}>{t.yearByYear}</p>
              <div style={{ overflowX: "auto", maxHeight: "320px", overflowY: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
                  <thead>
                    <tr>
                      <th style={{ textAlign: "left", padding: "6px" }}>{t.year}</th>
                      <th style={{ textAlign: "right", padding: "6px" }}>{t.balance}</th>
                      <th style={{ textAlign: "right", padding: "6px" }}>{t.contributed}</th>
                      <th style={{ textAlign: "right", padding: "6px" }}>{t.interest}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.map((row) => (
                      <tr key={row.year} style={{ borderTop: "1px solid var(--border-color)" }}>
                        <td style={{ padding: "6px" }}>{row.year}</td>
                        <td style={{ textAlign: "right", padding: "6px" }}>{fmt(row.balance)}</td>
                        <td style={{ textAlign: "right", padding: "6px" }}>{fmt(row.contributed)}</td>
                        <td style={{ textAlign: "right", padding: "6px" }}>{fmt(row.interest)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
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
