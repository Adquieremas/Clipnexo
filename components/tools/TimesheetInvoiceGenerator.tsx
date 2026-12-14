"use client";

import { useCallback, useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Line = { date: string; description: string; hours: string; rate: string };

const COPY = {
  es: {
    fromTitle: "Tus datos",
    fromName: "Tu nombre o empresa",
    toTitle: "Datos del cliente",
    toName: "Nombre del cliente",
    invoiceNumber: "Número de factura",
    invoiceDate: "Fecha de emisión",
    itemsTitle: "Horas trabajadas",
    date: "Fecha",
    description: "Descripción",
    hours: "Horas",
    rate: "Tarifa/hora",
    addItem: "Agregar línea",
    removeItem: "Quitar",
    taxRate: "Impuesto (%)",
    subtotal: "Subtotal",
    taxLabel: "Impuesto",
    total: "Total",
    totalHours: "Horas totales",
    generatePdf: "Generar factura en PDF",
    docTitle: "FACTURA POR HORAS",
    invalid: "Agrega al menos una línea con horas y tarifa válidas.",
    printHint: "Se abrirá una vista de impresión: elige \"Guardar como PDF\" en el diálogo de impresión.",
    privacy: "La factura se genera en tu navegador. No se envía información a servidores.",
    previewLabel: "Vista previa",
    detailsTitle: "Detalles",
  },
  en: {
    fromTitle: "Your details",
    fromName: "Your name or company",
    toTitle: "Client details",
    toName: "Client name",
    invoiceNumber: "Invoice number",
    invoiceDate: "Issue date",
    itemsTitle: "Hours worked",
    date: "Date",
    description: "Description",
    hours: "Hours",
    rate: "Rate/hour",
    addItem: "Add line",
    removeItem: "Remove",
    taxRate: "Tax (%)",
    subtotal: "Subtotal",
    taxLabel: "Tax",
    total: "Total",
    totalHours: "Total hours",
    generatePdf: "Generate PDF invoice",
    docTitle: "TIMESHEET INVOICE",
    invalid: "Add at least one line with valid hours and rate.",
    printHint: "A print view will open: choose \"Save as PDF\" in the print dialog.",
    privacy: "The invoice is generated in your browser. No information is sent to servers.",
    previewLabel: "Preview",
    detailsTitle: "Details",
  },
  pt: {
    fromTitle: "Seus dados",
    fromName: "Seu nome ou empresa",
    toTitle: "Dados do cliente",
    toName: "Nome do cliente",
    invoiceNumber: "Número da fatura",
    invoiceDate: "Data de emissão",
    itemsTitle: "Horas trabalhadas",
    date: "Data",
    description: "Descrição",
    hours: "Horas",
    rate: "Taxa/hora",
    addItem: "Adicionar linha",
    removeItem: "Remover",
    taxRate: "Imposto (%)",
    subtotal: "Subtotal",
    taxLabel: "Imposto",
    total: "Total",
    totalHours: "Total de horas",
    generatePdf: "Gerar fatura em PDF",
    docTitle: "FATURA DE HORAS",
    invalid: "Adicione ao menos uma linha com horas e taxa válidas.",
    printHint: "Uma visualização de impressão será aberta: escolha \"Salvar como PDF\" no diálogo de impressão.",
    privacy: "A fatura é gerada no seu navegador. Nenhuma informação é enviada a servidores.",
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

export default function TimesheetInvoiceGenerator({ lang }: Props) {
  const t = COPY[lang];
  const [fromName, setFromName] = useState("");
  const [toName, setToName] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("001");
  const [invoiceDate, setInvoiceDate] = useState("");
  const [lines, setLines] = useState<Line[]>([{ date: "", description: "", hours: "", rate: "" }]);
  const [taxRate, setTaxRate] = useState("0");

  const updateLine = useCallback((idx: number, field: keyof Line, value: string) => {
    setLines((prev) => prev.map((ln, i) => (i === idx ? { ...ln, [field]: value } : ln)));
  }, []);

  const addLine = useCallback(() => {
    setLines((prev) => [...prev, { date: "", description: "", hours: "", rate: "" }]);
  }, []);

  const removeLine = useCallback((idx: number) => {
    setLines((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev));
  }, []);

  const totals = useMemo(() => {
    const validLines = lines
      .map((ln) => ({ ...ln, hoursNum: Number(ln.hours) || 0, rateNum: Number(ln.rate) || 0 }))
      .filter((ln) => ln.description.trim() && ln.hoursNum > 0 && ln.rateNum >= 0);
    if (validLines.length === 0) return null;

    const totalHours = validLines.reduce((sum, ln) => sum + ln.hoursNum, 0);
    const subtotal = validLines.reduce((sum, ln) => sum + ln.hoursNum * ln.rateNum, 0);
    const taxRateNum = Math.max(0, Number(taxRate) || 0);
    const taxAmount = subtotal * (taxRateNum / 100);
    const total = subtotal + taxAmount;

    return { validLines, totalHours, subtotal, taxAmount, total };
  }, [lines, taxRate]);

  const preview = useMemo(() => {
    const rows = lines.map((ln) => ({
      date: ln.date,
      description: ln.description,
      hoursNum: Number(ln.hours) || 0,
      rateNum: Number(ln.rate) || 0,
    }));
    const totalHours = rows.reduce((sum, ln) => sum + ln.hoursNum, 0);
    const subtotal = rows.reduce((sum, ln) => sum + ln.hoursNum * ln.rateNum, 0);
    const taxAmount = subtotal * (Math.max(0, Number(taxRate) || 0) / 100);
    const total = subtotal + taxAmount;
    return { rows, totalHours, subtotal, taxAmount, total };
  }, [lines, taxRate]);

  const handleGeneratePdf = useCallback(() => {
    if (!totals) return;
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const rows = totals.validLines
      .map(
        (ln) => `<tr>
          <td>${escapeHtml(ln.date)}</td>
          <td>${escapeHtml(ln.description)}</td>
          <td style="text-align:center">${ln.hoursNum}</td>
          <td style="text-align:right">${fmt(ln.rateNum)}</td>
          <td style="text-align:right">${fmt(ln.hoursNum * ln.rateNum)}</td>
        </tr>`
      )
      .join("");

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<title>${t.docTitle} ${escapeHtml(invoiceNumber)}</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: Arial, Helvetica, sans-serif; color: #111; padding: 40px 48px; max-width: 800px; margin: 0 auto; }
  h1 { font-size: 26px; letter-spacing: 1px; margin-bottom: 4px; }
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
  <div class="muted">${escapeHtml(invoiceNumber)}${invoiceDate ? " &middot; " + escapeHtml(invoiceDate) : ""}</div>
  <div class="row">
    <div class="col">
      <h3>${t.fromTitle}</h3>
      <div>${escapeHtml(fromName)}</div>
    </div>
    <div class="col">
      <h3>${t.toTitle}</h3>
      <div>${escapeHtml(toName)}</div>
    </div>
  </div>
  <table>
    <thead><tr><th>${t.date}</th><th>${t.description}</th><th style="text-align:center">${t.hours}</th><th style="text-align:right">${t.rate}</th><th style="text-align:right">${t.total}</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <div class="totals">
    <div><span>${t.totalHours}</span><span>${fmt(totals.totalHours)}</span></div>
    <div><span>${t.subtotal}</span><span>${fmt(totals.subtotal)}</span></div>
    ${totals.taxAmount > 0 ? `<div><span>${t.taxLabel}</span><span>${fmt(totals.taxAmount)}</span></div>` : ""}
    <div class="total"><span>${t.total}</span><span>${fmt(totals.total)}</span></div>
  </div>
  <script>setTimeout(() => { window.print(); }, 500);</script>
</body>
</html>`;

    printWindow.document.write(html);
    printWindow.document.close();
  }, [totals, lang, t, invoiceNumber, invoiceDate, fromName, toName]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-form-group">
          <h3 className="tool-form-group-title">{t.detailsTitle}</h3>
          <div className="tool-grid">
            <label className="tool-field">
              <span>{t.fromName}</span>
              <input type="text" value={fromName} onChange={(e) => setFromName(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.toName}</span>
              <input type="text" value={toName} onChange={(e) => setToName(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.invoiceNumber}</span>
              <input type="text" value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.invoiceDate}</span>
              <input type="date" value={invoiceDate} onChange={(e) => setInvoiceDate(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.taxRate}</span>
              <input type="number" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} />
            </label>
          </div>
        </div>

        <div className="tool-form-group">
          <h3 className="tool-form-group-title">{t.itemsTitle}</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {lines.map((line, idx) => (
              <div key={idx} style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
                <input
                  type="date"
                  value={line.date}
                  onChange={(e) => updateLine(idx, "date", e.target.value)}
                  style={{ flex: "0 1 140px", minHeight: "40px", padding: "8px 10px", borderRadius: "8px", border: "1px solid var(--border)" }}
                />
                <input
                  type="text"
                  value={line.description}
                  onChange={(e) => updateLine(idx, "description", e.target.value)}
                  placeholder={t.description}
                  style={{ flex: "2 1 200px", minHeight: "40px", padding: "8px 10px", borderRadius: "8px", border: "1px solid var(--border)" }}
                />
                <input
                  type="number"
                  value={line.hours}
                  onChange={(e) => updateLine(idx, "hours", e.target.value)}
                  placeholder={t.hours}
                  style={{ flex: "0 1 80px", minHeight: "40px", padding: "8px 10px", borderRadius: "8px", border: "1px solid var(--border)" }}
                />
                <input
                  type="number"
                  value={line.rate}
                  onChange={(e) => updateLine(idx, "rate", e.target.value)}
                  placeholder={t.rate}
                  style={{ flex: "0 1 100px", minHeight: "40px", padding: "8px 10px", borderRadius: "8px", border: "1px solid var(--border)" }}
                />
                <button type="button" className="tool-button-secondary" onClick={() => removeLine(idx)}>
                  {t.removeItem}
                </button>
              </div>
            ))}
          </div>
          <button type="button" className="tool-button-secondary" onClick={addLine} style={{ marginTop: "10px" }}>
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
          <div className="tpp-muted">
            {invoiceNumber}
            {invoiceDate ? ` · ${invoiceDate}` : ""}
          </div>
          <div className="tpp-row">
            <div className="tpp-col">
              <h5>{t.fromTitle}</h5>
              <div>{fromName || t.fromName}</div>
            </div>
            <div className="tpp-col">
              <h5>{t.toTitle}</h5>
              <div>{toName || t.toName}</div>
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>{t.date}</th>
                <th>{t.description}</th>
                <th style={{ textAlign: "center" }}>{t.hours}</th>
                <th style={{ textAlign: "right" }}>{t.rate}</th>
                <th style={{ textAlign: "right" }}>{t.total}</th>
              </tr>
            </thead>
            <tbody>
              {preview.rows.map((ln, idx) => (
                <tr key={idx}>
                  <td>{ln.date || "—"}</td>
                  <td>{ln.description || "—"}</td>
                  <td style={{ textAlign: "center" }}>{ln.hoursNum}</td>
                  <td style={{ textAlign: "right" }}>{fmt(ln.rateNum)}</td>
                  <td style={{ textAlign: "right" }}>{fmt(ln.hoursNum * ln.rateNum)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="tpp-totals">
            <div><span>{t.totalHours}</span><span>{fmt(preview.totalHours)}</span></div>
            <div><span>{t.subtotal}</span><span>{fmt(preview.subtotal)}</span></div>
            {preview.taxAmount > 0 && <div><span>{t.taxLabel}</span><span>{fmt(preview.taxAmount)}</span></div>}
            <div className="tpp-total"><span>{t.total}</span><span>{fmt(preview.total)}</span></div>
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
