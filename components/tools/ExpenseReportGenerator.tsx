"use client";

import { useCallback, useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Expense = { date: string; category: string; description: string; amount: string };

const COPY = {
  es: {
    reportTitle: "Título del informe",
    reportTitlePlaceholder: "Gastos de viaje - noviembre 2026",
    submittedBy: "Presentado por",
    period: "Periodo",
    itemsTitle: "Gastos",
    date: "Fecha",
    category: "Categoría",
    description: "Descripción",
    amount: "Monto",
    addItem: "Agregar gasto",
    removeItem: "Quitar",
    byCategoryTitle: "Totales por categoría",
    total: "Total general",
    generatePdf: "Generar informe en PDF",
    docTitle: "INFORME DE GASTOS",
    invalid: "Agrega al menos un gasto con descripción y monto válidos.",
    printHint: "Se abrirá una vista de impresión: elige \"Guardar como PDF\" en el diálogo de impresión.",
    privacy: "El informe se genera en tu navegador. No se envía información a servidores.",
    previewLabel: "Vista previa",
    detailsTitle: "Detalles",
  },
  en: {
    reportTitle: "Report title",
    reportTitlePlaceholder: "Travel expenses - November 2026",
    submittedBy: "Submitted by",
    period: "Period",
    itemsTitle: "Expenses",
    date: "Date",
    category: "Category",
    description: "Description",
    amount: "Amount",
    addItem: "Add expense",
    removeItem: "Remove",
    byCategoryTitle: "Totals by category",
    total: "Grand total",
    generatePdf: "Generate PDF report",
    docTitle: "EXPENSE REPORT",
    invalid: "Add at least one expense with a valid description and amount.",
    printHint: "A print view will open: choose \"Save as PDF\" in the print dialog.",
    privacy: "The report is generated in your browser. No information is sent to servers.",
    previewLabel: "Preview",
    detailsTitle: "Details",
  },
  pt: {
    reportTitle: "Título do relatório",
    reportTitlePlaceholder: "Despesas de viagem - novembro 2026",
    submittedBy: "Apresentado por",
    period: "Período",
    itemsTitle: "Despesas",
    date: "Data",
    category: "Categoria",
    description: "Descrição",
    amount: "Valor",
    addItem: "Adicionar despesa",
    removeItem: "Remover",
    byCategoryTitle: "Totais por categoria",
    total: "Total geral",
    generatePdf: "Gerar relatório em PDF",
    docTitle: "RELATÓRIO DE DESPESAS",
    invalid: "Adicione ao menos uma despesa com descrição e valor válidos.",
    printHint: "Uma visualização de impressão será aberta: escolha \"Salvar como PDF\" no diálogo de impressão.",
    privacy: "O relatório é gerado no seu navegador. Nenhuma informação é enviada a servidores.",
    previewLabel: "Visualização",
    detailsTitle: "Detalhes",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, "<br>");
}

export default function ExpenseReportGenerator({ lang }: Props) {
  const t = COPY[lang];
  const [reportTitle, setReportTitle] = useState("");
  const [submittedBy, setSubmittedBy] = useState("");
  const [period, setPeriod] = useState("");
  const [expenses, setExpenses] = useState<Expense[]>([{ date: "", category: "", description: "", amount: "" }]);

  const updateExpense = useCallback((idx: number, field: keyof Expense, value: string) => {
    setExpenses((prev) => prev.map((it, i) => (i === idx ? { ...it, [field]: value } : it)));
  }, []);

  const addExpense = useCallback(() => {
    setExpenses((prev) => [...prev, { date: "", category: "", description: "", amount: "" }]);
  }, []);

  const removeExpense = useCallback((idx: number) => {
    setExpenses((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev));
  }, []);

  const totals = useMemo(() => {
    const validItems = expenses
      .map((it) => ({ ...it, amountNum: Number(it.amount) || 0 }))
      .filter((it) => it.description.trim() && it.amountNum > 0);
    if (validItems.length === 0) return null;

    const grandTotal = validItems.reduce((sum, it) => sum + it.amountNum, 0);

    const byCategory = new Map<string, number>();
    for (const it of validItems) {
      const key = it.category.trim() || "-";
      byCategory.set(key, (byCategory.get(key) || 0) + it.amountNum);
    }

    return { validItems, grandTotal, byCategory: Array.from(byCategory.entries()) };
  }, [expenses]);

  const preview = useMemo(() => {
    const rows = expenses.map((it) => ({ ...it, amountNum: Number(it.amount) || 0 }));
    const grandTotal = rows.reduce((sum, it) => sum + it.amountNum, 0);
    const byCategory = new Map<string, number>();
    for (const it of rows) {
      const key = it.category.trim() || "-";
      byCategory.set(key, (byCategory.get(key) || 0) + it.amountNum);
    }
    return { rows, grandTotal, byCategory: Array.from(byCategory.entries()) };
  }, [expenses]);

  const handleGeneratePdf = useCallback(() => {
    if (!totals) return;
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const rows = totals.validItems
      .map(
        (it) => `<tr>
          <td>${escapeHtml(it.date)}</td>
          <td>${escapeHtml(it.category)}</td>
          <td>${escapeHtml(it.description)}</td>
          <td style="text-align:right">${fmt(it.amountNum)}</td>
        </tr>`
      )
      .join("");

    const categoryRows = totals.byCategory
      .map(([category, amount]) => `<div><span>${escapeHtml(category)}</span><span>${fmt(amount)}</span></div>`)
      .join("");

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<title>${t.docTitle}</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: Arial, Helvetica, sans-serif; color: #111; padding: 40px 48px; max-width: 800px; margin: 0 auto; }
  h1 { font-size: 28px; letter-spacing: 2px; margin-bottom: 4px; }
  .muted { color: #666; font-size: 13px; }
  .row { display: flex; justify-content: space-between; margin-top: 24px; gap: 24px; }
  .col { flex: 1; }
  .col h3 { font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; color: #666; margin-bottom: 6px; }
  table { width: 100%; border-collapse: collapse; margin-top: 32px; }
  th, td { padding: 8px 10px; border-bottom: 1px solid #ddd; font-size: 14px; }
  th { text-align: left; background: #f4f4f4; font-size: 12px; text-transform: uppercase; }
  .totals { margin-top: 16px; width: 100%; max-width: 320px; margin-left: auto; }
  .totals div { display: flex; justify-content: space-between; padding: 6px 0; font-size: 14px; }
  .totals .total { font-size: 18px; font-weight: 700; border-top: 2px solid #111; margin-top: 6px; padding-top: 10px; }
  @media print { body { padding: 0; } @page { margin: 2cm; } }
</style>
</head>
<body>
  <h1>${t.docTitle}</h1>
  <div class="muted">${escapeHtml(reportTitle)}</div>
  <div class="row">
    <div class="col">
      <h3>${t.submittedBy}</h3>
      <div>${escapeHtml(submittedBy)}</div>
    </div>
    <div class="col">
      <h3>${t.period}</h3>
      <div>${escapeHtml(period)}</div>
    </div>
  </div>
  <table>
    <thead><tr><th>${t.date}</th><th>${t.category}</th><th>${t.description}</th><th style="text-align:right">${t.amount}</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <div class="totals">
    <h3 style="margin-bottom:6px;">${t.byCategoryTitle}</h3>
    ${categoryRows}
    <div class="total"><span>${t.total}</span><span>${fmt(totals.grandTotal)}</span></div>
  </div>
  <script>setTimeout(() => { window.print(); }, 500);</script>
</body>
</html>`;

    printWindow.document.write(html);
    printWindow.document.close();
  }, [totals, lang, t, reportTitle, submittedBy, period]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-form-group">
          <h3 className="tool-form-group-title">{t.detailsTitle}</h3>
          <div className="tool-grid">
            <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
              <span>{t.reportTitle}</span>
              <input type="text" value={reportTitle} onChange={(e) => setReportTitle(e.target.value)} placeholder={t.reportTitlePlaceholder} />
            </label>
            <label className="tool-field">
              <span>{t.submittedBy}</span>
              <input type="text" value={submittedBy} onChange={(e) => setSubmittedBy(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.period}</span>
              <input type="text" value={period} onChange={(e) => setPeriod(e.target.value)} />
            </label>
          </div>
        </div>

        <div className="tool-form-group">
          <h3 className="tool-form-group-title">{t.itemsTitle}</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {expenses.map((item, idx) => (
              <div key={idx} style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
                <input
                  type="date"
                  value={item.date}
                  onChange={(e) => updateExpense(idx, "date", e.target.value)}
                  style={{ flex: "0 1 150px", minHeight: "40px", padding: "8px 10px", borderRadius: "8px", border: "1px solid var(--border)" }}
                />
                <input
                  type="text"
                  value={item.category}
                  onChange={(e) => updateExpense(idx, "category", e.target.value)}
                  placeholder={t.category}
                  style={{ flex: "1 1 120px", minHeight: "40px", padding: "8px 10px", borderRadius: "8px", border: "1px solid var(--border)" }}
                />
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) => updateExpense(idx, "description", e.target.value)}
                  placeholder={t.description}
                  style={{ flex: "2 1 200px", minHeight: "40px", padding: "8px 10px", borderRadius: "8px", border: "1px solid var(--border)" }}
                />
                <input
                  type="number"
                  value={item.amount}
                  onChange={(e) => updateExpense(idx, "amount", e.target.value)}
                  placeholder={t.amount}
                  style={{ flex: "0 1 100px", minHeight: "40px", padding: "8px 10px", borderRadius: "8px", border: "1px solid var(--border)" }}
                />
                <button type="button" className="tool-button-secondary" onClick={() => removeExpense(idx)}>
                  {t.removeItem}
                </button>
              </div>
            ))}
          </div>
          <button type="button" className="tool-button-secondary" onClick={addExpense} style={{ marginTop: "10px" }}>
            {t.addItem}
          </button>
        </div>

        {!totals && (
          <div className="tool-empty">
            <strong>{t.invalid}</strong>
          </div>
        )}

        <div style={{ padding: "12px 16px", borderRadius: "8px", backgroundColor: "var(--surface)", border: "1px solid var(--border)", fontSize: "13px", color: "var(--text-secondary)" }}>
          {t.privacy}
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        <div className="tool-preview-paper">
          <h4>{t.docTitle}</h4>
          <div className="tpp-muted">{reportTitle}</div>
          <div className="tpp-row">
            <div className="tpp-col">
              <h5>{t.submittedBy}</h5>
              <div>{submittedBy || "—"}</div>
            </div>
            <div className="tpp-col">
              <h5>{t.period}</h5>
              <div>{period || "—"}</div>
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>{t.date}</th>
                <th>{t.category}</th>
                <th>{t.description}</th>
                <th style={{ textAlign: "right" }}>{t.amount}</th>
              </tr>
            </thead>
            <tbody>
              {preview.rows.map((it, idx) => (
                <tr key={idx}>
                  <td>{it.date || "—"}</td>
                  <td>{it.category || "—"}</td>
                  <td>{it.description || "—"}</td>
                  <td style={{ textAlign: "right" }}>{fmt(it.amountNum)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="tpp-totals">
            <h5 style={{ marginBottom: "4px" }}>{t.byCategoryTitle}</h5>
            {preview.byCategory.map(([category, amount]) => (
              <div key={category}><span>{category}</span><span>{fmt(amount)}</span></div>
            ))}
            <div className="tpp-total"><span>{t.total}</span><span>{fmt(preview.grandTotal)}</span></div>
          </div>
        </div>
        <button type="button" onClick={handleGeneratePdf} className="tool-button" disabled={!totals} style={{ width: "100%" }}>
          {t.generatePdf}
        </button>
        <p style={{ margin: 0, fontSize: "12px", color: "var(--text-secondary)" }}>{t.printHint}</p>
      </div>
    </div>
  );
}
