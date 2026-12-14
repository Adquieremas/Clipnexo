"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type TermUnit = "years" | "months";

const COPY = {
  es: {
    amountLabel: "Monto del préstamo",
    rateLabel: "Tasa de interés anual",
    termLabel: "Plazo",
    years: "Años",
    months: "Meses",
    extraLabel: "Pago extra mensual",
    monthlyPayment: "Pago mensual",
    totalInterest: "Interés total",
    totalPaid: "Total pagado",
    principalVsInterest: "Capital vs. interés",
    principal: "Capital",
    interest: "Interés",
    payoffNote: (months: number) => `Con el pago extra, el préstamo se paga en ${months} meses.`,
    scheduleTitle: "Tabla de amortización",
    downloadCsv: "Descargar CSV",
    month: "Mes",
    payment: "Pago",
    balance: "Saldo",
    invalid: "Introduce un monto, tasa y plazo válidos.",
    previewLabel: "Vista previa",
  },
  en: {
    amountLabel: "Loan amount",
    rateLabel: "Annual interest rate",
    termLabel: "Term",
    years: "Years",
    months: "Months",
    extraLabel: "Extra monthly payment",
    monthlyPayment: "Monthly payment",
    totalInterest: "Total interest",
    totalPaid: "Total paid",
    principalVsInterest: "Principal vs. interest",
    principal: "Principal",
    interest: "Interest",
    payoffNote: (months: number) => `With the extra payment, the loan is paid off in ${months} months.`,
    scheduleTitle: "Amortization schedule",
    downloadCsv: "Download CSV",
    month: "Month",
    payment: "Payment",
    balance: "Balance",
    invalid: "Enter a valid amount, rate, and term.",
    previewLabel: "Preview",
  },
  pt: {
    amountLabel: "Valor do empréstimo",
    rateLabel: "Taxa de juros anual",
    termLabel: "Prazo",
    years: "Anos",
    months: "Meses",
    extraLabel: "Pagamento extra mensal",
    monthlyPayment: "Pagamento mensal",
    totalInterest: "Juros totais",
    totalPaid: "Total pago",
    principalVsInterest: "Capital vs. juros",
    principal: "Capital",
    interest: "Juros",
    payoffNote: (months: number) => `Com o pagamento extra, o empréstimo é pago em ${months} meses.`,
    scheduleTitle: "Tabela de amortização",
    downloadCsv: "Baixar CSV",
    month: "Mês",
    payment: "Pagamento",
    balance: "Saldo",
    invalid: "Informe um valor, taxa e prazo válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

type ScheduleRow = { month: number; payment: number; principal: number; interest: number; balance: number };

export default function LoanCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [amount, setAmount] = useState("250000");
  const [rate, setRate] = useState("6.5");
  const [term, setTerm] = useState("30");
  const [termUnit, setTermUnit] = useState<TermUnit>("years");
  const [extraPayment, setExtraPayment] = useState("0");

  const result = useMemo(() => {
    const principal = Number(amount);
    const annualRate = Number(rate);
    const termValue = Number(term);
    const extra = Number(extraPayment) || 0;

    if (!Number.isFinite(principal) || principal <= 0) return null;
    if (!Number.isFinite(annualRate) || annualRate < 0) return null;
    if (!Number.isFinite(termValue) || termValue <= 0) return null;

    const n = Math.round(termUnit === "years" ? termValue * 12 : termValue);
    const r = annualRate / 100 / 12;

    const monthlyPayment = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

    const schedule: ScheduleRow[] = [];
    let balance = principal;
    let totalInterest = 0;
    let month = 0;

    while (balance > 0.005 && month < 1200) {
      month += 1;
      const interestPortion = balance * r;
      let principalPortion = monthlyPayment - interestPortion + extra;
      let paymentThisMonth = monthlyPayment + extra;

      if (principalPortion >= balance) {
        principalPortion = balance;
        paymentThisMonth = balance + interestPortion;
      }

      balance -= principalPortion;
      totalInterest += interestPortion;

      schedule.push({
        month,
        payment: paymentThisMonth,
        principal: principalPortion,
        interest: interestPortion,
        balance: Math.max(balance, 0),
      });
    }

    const totalPaid = principal + totalInterest;
    const principalPct = (principal / totalPaid) * 100;
    const interestPct = 100 - principalPct;

    return {
      monthlyPayment,
      totalInterest,
      totalPaid,
      principalPct,
      interestPct,
      schedule,
      payoffMonths: schedule.length,
      scheduledMonths: n,
    };
  }, [amount, rate, term, termUnit, extraPayment]);

  const handleDownloadCsv = () => {
    if (!result) return;
    const header = `${t.month},${t.payment},${t.principal},${t.interest},${t.balance}\n`;
    const rows = result.schedule
      .map((row) => `${row.month},${fmt(row.payment)},${fmt(row.principal)},${fmt(row.interest)},${fmt(row.balance)}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "amortization-schedule.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
      <div className="tool-grid">
        <label className="tool-field">
          <span>{t.amountLabel}</span>
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </label>
        <label className="tool-field">
          <span>{t.rateLabel}</span>
          <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} />
        </label>
        <label className="tool-field">
          <span>{t.termLabel}</span>
          <input type="number" value={term} onChange={(e) => setTerm(e.target.value)} />
        </label>
        <label className="tool-field">
          <span>&nbsp;</span>
          <select value={termUnit} onChange={(e) => setTermUnit(e.target.value as TermUnit)}>
            <option value="years">{t.years}</option>
            <option value="months">{t.months}</option>
          </select>
        </label>
        <label className="tool-field">
          <span>{t.extraLabel}</span>
          <input type="number" value={extraPayment} onChange={(e) => setExtraPayment(e.target.value)} />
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
            <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmt(result.monthlyPayment)}</h3>
            <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.monthlyPayment}</p>
            <p style={{ margin: 0 }}>
              <strong>{t.totalInterest}:</strong> {fmt(result.totalInterest)}
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.totalPaid}:</strong> {fmt(result.totalPaid)}
            </p>
            {Number(extraPayment) > 0 && result.payoffMonths < result.scheduledMonths && (
              <p style={{ margin: "8px 0 0", fontSize: "13px", color: "var(--text-secondary)" }}>
                {t.payoffNote(result.payoffMonths)}
              </p>
            )}

            <p style={{ margin: "16px 0 6px", fontSize: "13px", fontWeight: 600 }}>{t.principalVsInterest}</p>
            <div style={{ display: "flex", height: "10px", borderRadius: "6px", overflow: "hidden", background: "var(--border-color)" }}>
              <div style={{ width: `${result.principalPct}%`, background: "var(--brand-primary)" }} />
              <div style={{ width: `${result.interestPct}%`, background: "var(--text-secondary)" }} />
            </div>
            <p style={{ margin: "6px 0 0", fontSize: "12px", color: "var(--text-secondary)" }}>
              {t.principal} {result.principalPct.toFixed(0)}% · {t.interest} {result.interestPct.toFixed(0)}%
            </p>

            <div className="flex justify-between items-center" style={{ marginTop: "20px" }}>
              <p style={{ margin: 0, fontSize: "14px", fontWeight: 600 }}>{t.scheduleTitle}</p>
              <button type="button" className="tool-button-secondary" onClick={handleDownloadCsv}>
                {t.downloadCsv}
              </button>
            </div>
            <div style={{ overflowX: "auto", marginTop: "10px", maxHeight: "320px", overflowY: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: "left", padding: "6px" }}>{t.month}</th>
                    <th style={{ textAlign: "right", padding: "6px" }}>{t.payment}</th>
                    <th style={{ textAlign: "right", padding: "6px" }}>{t.principal}</th>
                    <th style={{ textAlign: "right", padding: "6px" }}>{t.interest}</th>
                    <th style={{ textAlign: "right", padding: "6px" }}>{t.balance}</th>
                  </tr>
                </thead>
                <tbody>
                  {result.schedule.map((row) => (
                    <tr key={row.month} style={{ borderTop: "1px solid var(--border-color)" }}>
                      <td style={{ padding: "6px" }}>{row.month}</td>
                      <td style={{ textAlign: "right", padding: "6px" }}>{fmt(row.payment)}</td>
                      <td style={{ textAlign: "right", padding: "6px" }}>{fmt(row.principal)}</td>
                      <td style={{ textAlign: "right", padding: "6px" }}>{fmt(row.interest)}</td>
                      <td style={{ textAlign: "right", padding: "6px" }}>{fmt(row.balance)}</td>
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
