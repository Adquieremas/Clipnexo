"use client";

import { useCallback, useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Item = { description: string; qty: string; price: string };

const COPY = {
  es: {
    fromTitle: "Tus datos",
    fromName: "Tu nombre o empresa",
    toTitle: "Datos del cliente",
    toName: "Nombre del cliente",
    creditNoteNumber: "Número de nota de crédito",
    creditNoteDate: "Fecha",
    originalInvoice: "Factura original (número)",
    originalInvoiceDate: "Fecha de la factura original",
    reason: "Motivo del ajuste",
    reasonPlaceholder: "Devolución, error de cobro, descuento...",
    itemsTitle: "Conceptos a acreditar",
    description: "Descripción",
    qty: "Cantidad",
    price: "Precio",
    addItem: "Agregar línea",
    removeItem: "Quitar",
    total: "Total a acreditar",
    generatePdf: "Generar nota de crédito en PDF",
    docTitle: "NOTA DE CRÉDITO",
    invalid: "Agrega al menos un concepto con cantidad y precio válidos.",
    printHint: "Se abrirá una vista de impresión: elige \"Guardar como PDF\" en el diálogo de impresión.",
    privacy: "El documento se genera en tu navegador. No se envía información a servidores.",
    previewLabel: "Vista previa",
    detailsTitle: "Detalles",
  },
  en: {
    fromTitle: "Your details",
    fromName: "Your name or company",
    toTitle: "Client details",
    toName: "Client name",
    creditNoteNumber: "Credit note number",
    creditNoteDate: "Date",
    originalInvoice: "Original invoice (number)",
    originalInvoiceDate: "Original invoice date",
    reason: "Reason for adjustment",
    reasonPlaceholder: "Return, billing error, discount...",
    itemsTitle: "Items to credit",
    description: "Description",
    qty: "Qty",
    price: "Price",
    addItem: "Add line",
    removeItem: "Remove",
    total: "Total credited",
    generatePdf: "Generate PDF credit note",
    docTitle: "CREDIT NOTE",
    invalid: "Add at least one item with a valid quantity and price.",
    printHint: "A print view will open: choose \"Save as PDF\" in the print dialog.",
    privacy: "The document is generated in your browser. No information is sent to servers.",
    previewLabel: "Preview",
    detailsTitle: "Details",
  },
  pt: {
    fromTitle: "Seus dados",
    fromName: "Seu nome ou empresa",
    toTitle: "Dados do cliente",
    toName: "Nome do cliente",
    creditNoteNumber: "Número da nota de crédito",
    creditNoteDate: "Data",
    originalInvoice: "Fatura original (número)",
    originalInvoiceDate: "Data da fatura original",
    reason: "Motivo do ajuste",
    reasonPlaceholder: "Devolução, erro de cobrança, desconto...",
    itemsTitle: "Itens a creditar",
    description: "Descrição",
    qty: "Qtd.",
    price: "Preço",
    addItem: "Adicionar linha",
    removeItem: "Remover",
    total: "Total creditado",
    generatePdf: "Gerar nota de crédito em PDF",
    docTitle: "NOTA DE CRÉDITO",
    invalid: "Adicione ao menos um item com quantidade e preço válidos.",
    printHint: "Uma visualização de impressão será aberta: escolha \"Salvar como PDF\" no diálogo de impressão.",
    privacy: "O documento é gerado no seu navegador. Nenhuma informação é enviada a servidores.",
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

export default function CreditNoteGenerator({ lang }: Props) {
  const t = COPY[lang];
  const [fromName, setFromName] = useState("");
  const [toName, setToName] = useState("");
  const [creditNoteNumber, setCreditNoteNumber] = useState("001");
  const [creditNoteDate, setCreditNoteDate] = useState("");
  const [originalInvoice, setOriginalInvoice] = useState("");
  const [originalInvoiceDate, setOriginalInvoiceDate] = useState("");
  const [reason, setReason] = useState("");
  const [items, setItems] = useState<Item[]>([{ description: "", qty: "1", price: "" }]);

  const updateItem = useCallback((idx: number, field: keyof Item, value: string) => {
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, [field]: value } : it)));
  }, []);

  const addItem = useCallback(() => {
    setItems((prev) => [...prev, { description: "", qty: "1", price: "" }]);
  }, []);

  const removeItem = useCallback((idx: number) => {
    setItems((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev));
  }, []);

  const totals = useMemo(() => {
    const validItems = items
      .map((it) => ({ ...it, qtyNum: Number(it.qty) || 0, priceNum: Number(it.price) || 0 }))
      .filter((it) => it.description.trim() && it.qtyNum > 0 && it.priceNum >= 0);
    if (validItems.length === 0) return null;
    const total = validItems.reduce((sum, it) => sum + it.qtyNum * it.priceNum, 0);
    return { validItems, total };
  }, [items]);

  const preview = useMemo(() => {
    const rows = items.map((it) => ({
      description: it.description,
      qtyNum: Number(it.qty) || 0,
      priceNum: Number(it.price) || 0,
    }));
    const total = rows.reduce((sum, it) => sum + it.qtyNum * it.priceNum, 0);
    return { rows, total };
  }, [items]);

  const handleGeneratePdf = useCallback(() => {
    if (!totals) return;
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const rows = totals.validItems
      .map(
        (it) => `<tr>
          <td>${escapeHtml(it.description)}</td>
          <td style="text-align:center">${it.qtyNum}</td>
          <td style="text-align:right">${fmt(it.priceNum)}</td>
          <td style="text-align:right">${fmt(it.qtyNum * it.priceNum)}</td>
        </tr>`
      )
      .join("");

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<title>${t.docTitle} ${escapeHtml(creditNoteNumber)}</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: Arial, Helvetica, sans-serif; color: #111; padding: 40px 48px; max-width: 800px; margin: 0 auto; }
  h1 { font-size: 26px; letter-spacing: 1px; margin-bottom: 4px; }
  .muted { color: #666; font-size: 13px; }
  .row { display: flex; justify-content: space-between; margin-top: 24px; gap: 24px; }
  .col { flex: 1; }
  .col h3 { font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; color: #666; margin-bottom: 6px; }
  .ref { margin-top: 16px; padding: 10px 14px; background: #f4f4f4; border-radius: 6px; font-size: 13px; }
  table { width: 100%; border-collapse: collapse; margin-top: 24px; }
  th, td { padding: 8px 10px; border-bottom: 1px solid #ddd; font-size: 14px; }
  th { text-align: left; background: #f4f4f4; font-size: 12px; text-transform: uppercase; }
  .totals { margin-top: 16px; width: 100%; max-width: 320px; margin-left: auto; }
  .totals div { display: flex; justify-content: space-between; padding: 6px 0; font-size: 14px; }
  .totals .total { font-size: 18px; font-weight: 700; border-top: 2px solid #111; margin-top: 6px; padding-top: 10px; }
  .reason { margin-top: 24px; font-size: 13px; color: #444; }
  @media print { body { padding: 0; } @page { margin: 2cm; } }
</style>
</head>
<body>
  <h1>${t.docTitle}</h1>
  <div class="muted">${escapeHtml(creditNoteNumber)}${creditNoteDate ? " &middot; " + escapeHtml(creditNoteDate) : ""}</div>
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
  ${originalInvoice.trim() ? `<div class="ref"><strong>${t.originalInvoice}:</strong> ${escapeHtml(originalInvoice)}${originalInvoiceDate ? " &middot; " + escapeHtml(originalInvoiceDate) : ""}</div>` : ""}
  <table>
    <thead><tr><th>${t.description}</th><th style="text-align:center">${t.qty}</th><th style="text-align:right">${t.price}</th><th style="text-align:right">${t.total}</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <div class="totals">
    <div class="total"><span>${t.total}</span><span>${fmt(totals.total)}</span></div>
  </div>
  ${reason.trim() ? `<div class="reason"><strong>${t.reason}:</strong> ${escapeHtml(reason)}</div>` : ""}
  <script>setTimeout(() => { window.print(); }, 500);</script>
</body>
</html>`;

    printWindow.document.write(html);
    printWindow.document.close();
  }, [totals, lang, t, creditNoteNumber, creditNoteDate, originalInvoice, originalInvoiceDate, fromName, toName, reason]);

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
              <span>{t.creditNoteNumber}</span>
              <input type="text" value={creditNoteNumber} onChange={(e) => setCreditNoteNumber(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.creditNoteDate}</span>
              <input type="date" value={creditNoteDate} onChange={(e) => setCreditNoteDate(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.originalInvoice}</span>
              <input type="text" value={originalInvoice} onChange={(e) => setOriginalInvoice(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.originalInvoiceDate}</span>
              <input type="date" value={originalInvoiceDate} onChange={(e) => setOriginalInvoiceDate(e.target.value)} />
            </label>
          </div>
        </div>

        <div className="tool-form-group">
          <h3 className="tool-form-group-title">{t.itemsTitle}</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {items.map((item, idx) => (
              <div key={idx} style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) => updateItem(idx, "description", e.target.value)}
                  placeholder={t.description}
                  style={{ flex: "2 1 200px", minHeight: "40px", padding: "8px 10px", borderRadius: "8px", border: "1px solid var(--border)" }}
                />
                <input
                  type="number"
                  value={item.qty}
                  onChange={(e) => updateItem(idx, "qty", e.target.value)}
                  placeholder={t.qty}
                  style={{ flex: "0 1 80px", minHeight: "40px", padding: "8px 10px", borderRadius: "8px", border: "1px solid var(--border)" }}
                />
                <input
                  type="number"
                  value={item.price}
                  onChange={(e) => updateItem(idx, "price", e.target.value)}
                  placeholder={t.price}
                  style={{ flex: "0 1 100px", minHeight: "40px", padding: "8px 10px", borderRadius: "8px", border: "1px solid var(--border)" }}
                />
                <button type="button" className="tool-button-secondary" onClick={() => removeItem(idx)}>
                  {t.removeItem}
                </button>
              </div>
            ))}
          </div>
          <button type="button" className="tool-button-secondary" onClick={addItem} style={{ marginTop: "10px" }}>
            {t.addItem}
          </button>
        </div>

        <label className="tool-field">
          <span>{t.reason}</span>
          <textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder={t.reasonPlaceholder} style={{ minHeight: "80px" }} />
        </label>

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
            {creditNoteNumber}
            {creditNoteDate ? ` · ${creditNoteDate}` : ""}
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
          {originalInvoice.trim() && (
            <div className="tpp-muted" style={{ marginTop: "12px" }}>
              <strong>{t.originalInvoice}:</strong> {originalInvoice}
              {originalInvoiceDate ? ` · ${originalInvoiceDate}` : ""}
            </div>
          )}
          <table>
            <thead>
              <tr>
                <th>{t.description}</th>
                <th style={{ textAlign: "center" }}>{t.qty}</th>
                <th style={{ textAlign: "right" }}>{t.price}</th>
                <th style={{ textAlign: "right" }}>{t.total}</th>
              </tr>
            </thead>
            <tbody>
              {preview.rows.map((it, idx) => (
                <tr key={idx}>
                  <td>{it.description || "—"}</td>
                  <td style={{ textAlign: "center" }}>{it.qtyNum}</td>
                  <td style={{ textAlign: "right" }}>{fmt(it.priceNum)}</td>
                  <td style={{ textAlign: "right" }}>{fmt(it.qtyNum * it.priceNum)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="tpp-totals">
            <div className="tpp-total"><span>{t.total}</span><span>{fmt(preview.total)}</span></div>
          </div>
          {reason.trim() && (
            <div className="tpp-notes">
              <strong>{t.reason}:</strong> {reason}
            </div>
          )}
        </div>
        <button type="button" onClick={handleGeneratePdf} className="tool-button" disabled={!totals} style={{ width: "100%" }}>
          {t.generatePdf}
        </button>
        <p style={{ margin: 0, fontSize: "12px", color: "var(--text-secondary)" }}>{t.printHint}</p>
      </div>
    </div>
  );
}
