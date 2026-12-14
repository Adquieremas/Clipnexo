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
    fromDetails: "Dirección, email, teléfono...",
    toTitle: "Datos del cliente",
    toName: "Nombre del cliente",
    toDetails: "Dirección, email, teléfono...",
    quoteNumber: "Número de cotización",
    quoteDate: "Fecha",
    validUntil: "Válido hasta",
    itemsTitle: "Productos / servicios",
    description: "Descripción",
    qty: "Cantidad",
    price: "Precio",
    addItem: "Agregar línea",
    removeItem: "Quitar",
    taxRate: "Impuesto (%)",
    discount: "Descuento (%)",
    notes: "Notas (opcional)",
    subtotal: "Subtotal",
    discountLabel: "Descuento",
    taxLabel: "Impuesto",
    total: "Total",
    generatePdf: "Generar cotización en PDF",
    docTitle: "COTIZACIÓN",
    invalid: "Agrega al menos un producto o servicio con cantidad y precio válidos.",
    printHint: "Se abrirá una vista de impresión: elige \"Guardar como PDF\" en el diálogo de impresión.",
    privacy: "La cotización se genera en tu navegador. No se envía información a servidores.",
    previewLabel: "Vista previa",
    detailsTitle: "Detalles",
  },
  en: {
    fromTitle: "Your details",
    fromName: "Your name or company",
    fromDetails: "Address, email, phone...",
    toTitle: "Client details",
    toName: "Client name",
    toDetails: "Address, email, phone...",
    quoteNumber: "Quote number",
    quoteDate: "Date",
    validUntil: "Valid until",
    itemsTitle: "Products / services",
    description: "Description",
    qty: "Qty",
    price: "Price",
    addItem: "Add line",
    removeItem: "Remove",
    taxRate: "Tax (%)",
    discount: "Discount (%)",
    notes: "Notes (optional)",
    subtotal: "Subtotal",
    discountLabel: "Discount",
    taxLabel: "Tax",
    total: "Total",
    generatePdf: "Generate PDF quote",
    docTitle: "QUOTE",
    invalid: "Add at least one product or service with a valid quantity and price.",
    printHint: "A print view will open: choose \"Save as PDF\" in the print dialog.",
    privacy: "The quote is generated in your browser. No information is sent to servers.",
    previewLabel: "Preview",
    detailsTitle: "Details",
  },
  pt: {
    fromTitle: "Seus dados",
    fromName: "Seu nome ou empresa",
    fromDetails: "Endereço, email, telefone...",
    toTitle: "Dados do cliente",
    toName: "Nome do cliente",
    toDetails: "Endereço, email, telefone...",
    quoteNumber: "Número do orçamento",
    quoteDate: "Data",
    validUntil: "Válido até",
    itemsTitle: "Produtos / serviços",
    description: "Descrição",
    qty: "Qtd.",
    price: "Preço",
    addItem: "Adicionar linha",
    removeItem: "Remover",
    taxRate: "Imposto (%)",
    discount: "Desconto (%)",
    notes: "Notas (opcional)",
    subtotal: "Subtotal",
    discountLabel: "Desconto",
    taxLabel: "Imposto",
    total: "Total",
    generatePdf: "Gerar orçamento em PDF",
    docTitle: "ORÇAMENTO",
    invalid: "Adicione ao menos um produto ou serviço com quantidade e preço válidos.",
    printHint: "Uma visualização de impressão será aberta: escolha \"Salvar como PDF\" no diálogo de impressão.",
    privacy: "O orçamento é gerado no seu navegador. Nenhuma informação é enviada a servidores.",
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

export default function PriceQuoteGenerator({ lang }: Props) {
  const t = COPY[lang];
  const [fromName, setFromName] = useState("");
  const [fromDetails, setFromDetails] = useState("");
  const [toName, setToName] = useState("");
  const [toDetails, setToDetails] = useState("");
  const [quoteNumber, setQuoteNumber] = useState("001");
  const [quoteDate, setQuoteDate] = useState("");
  const [validUntil, setValidUntil] = useState("");
  const [items, setItems] = useState<Item[]>([{ description: "", qty: "1", price: "" }]);
  const [taxRate, setTaxRate] = useState("0");
  const [discount, setDiscount] = useState("0");
  const [notes, setNotes] = useState("");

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

    const subtotal = validItems.reduce((sum, it) => sum + it.qtyNum * it.priceNum, 0);
    const discountRate = Math.max(0, Number(discount) || 0);
    const discountAmount = subtotal * (discountRate / 100);
    const taxable = subtotal - discountAmount;
    const taxRateNum = Math.max(0, Number(taxRate) || 0);
    const taxAmount = taxable * (taxRateNum / 100);
    const total = taxable + taxAmount;

    return { validItems, subtotal, discountAmount, taxAmount, total };
  }, [items, taxRate, discount]);

  const preview = useMemo(() => {
    const rows = items.map((it) => ({
      description: it.description,
      qtyNum: Number(it.qty) || 0,
      priceNum: Number(it.price) || 0,
    }));
    const subtotal = rows.reduce((sum, it) => sum + it.qtyNum * it.priceNum, 0);
    const discountAmount = subtotal * (Math.max(0, Number(discount) || 0) / 100);
    const taxable = subtotal - discountAmount;
    const taxAmount = taxable * (Math.max(0, Number(taxRate) || 0) / 100);
    const total = taxable + taxAmount;
    return { rows, subtotal, discountAmount, taxAmount, total };
  }, [items, taxRate, discount]);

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
<title>${t.docTitle} ${escapeHtml(quoteNumber)}</title>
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
  .notes { margin-top: 32px; font-size: 13px; color: #444; white-space: pre-wrap; }
  .badge { display: inline-block; margin-top: 8px; padding: 4px 10px; border-radius: 999px; background: #fff3cd; color: #7a5b00; font-size: 12px; font-weight: 600; }
  @media print { body { padding: 0; } @page { margin: 2cm; } }
</style>
</head>
<body>
  <h1>${t.docTitle}</h1>
  <div class="muted">${escapeHtml(quoteNumber)}${quoteDate ? " &middot; " + escapeHtml(quoteDate) : ""}</div>
  ${validUntil ? `<div class="badge">${t.validUntil}: ${escapeHtml(validUntil)}</div>` : ""}
  <div class="row">
    <div class="col">
      <h3>${t.fromTitle}</h3>
      <div>${escapeHtml(fromName)}</div>
      <div class="muted">${escapeHtml(fromDetails)}</div>
    </div>
    <div class="col">
      <h3>${t.toTitle}</h3>
      <div>${escapeHtml(toName)}</div>
      <div class="muted">${escapeHtml(toDetails)}</div>
    </div>
  </div>
  <table>
    <thead><tr><th>${t.description}</th><th style="text-align:center">${t.qty}</th><th style="text-align:right">${t.price}</th><th style="text-align:right">${t.total}</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <div class="totals">
    <div><span>${t.subtotal}</span><span>${fmt(totals.subtotal)}</span></div>
    ${totals.discountAmount > 0 ? `<div><span>${t.discountLabel}</span><span>-${fmt(totals.discountAmount)}</span></div>` : ""}
    ${totals.taxAmount > 0 ? `<div><span>${t.taxLabel}</span><span>${fmt(totals.taxAmount)}</span></div>` : ""}
    <div class="total"><span>${t.total}</span><span>${fmt(totals.total)}</span></div>
  </div>
  ${notes.trim() ? `<div class="notes">${escapeHtml(notes)}</div>` : ""}
  <script>setTimeout(() => { window.print(); }, 500);</script>
</body>
</html>`;

    printWindow.document.write(html);
    printWindow.document.close();
  }, [totals, lang, t, quoteNumber, quoteDate, validUntil, fromName, fromDetails, toName, toDetails, notes]);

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
              <span>{t.fromDetails}</span>
              <input type="text" value={fromDetails} onChange={(e) => setFromDetails(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.toName}</span>
              <input type="text" value={toName} onChange={(e) => setToName(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.toDetails}</span>
              <input type="text" value={toDetails} onChange={(e) => setToDetails(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.quoteNumber}</span>
              <input type="text" value={quoteNumber} onChange={(e) => setQuoteNumber(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.quoteDate}</span>
              <input type="date" value={quoteDate} onChange={(e) => setQuoteDate(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.validUntil}</span>
              <input type="date" value={validUntil} onChange={(e) => setValidUntil(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.taxRate}</span>
              <input type="number" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.discount}</span>
              <input type="number" value={discount} onChange={(e) => setDiscount(e.target.value)} />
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
          <span>{t.notes}</span>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} style={{ minHeight: "80px" }} />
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
            {quoteNumber}
            {quoteDate ? ` · ${quoteDate}` : ""}
          </div>
          {validUntil && (
            <div style={{ display: "inline-block", marginTop: "8px", padding: "4px 10px", borderRadius: "999px", background: "#fff3cd", color: "#7a5b00", fontSize: "12px", fontWeight: 600 }}>
              {t.validUntil}: {validUntil}
            </div>
          )}
          <div className="tpp-row">
            <div className="tpp-col">
              <h5>{t.fromTitle}</h5>
              <div>{fromName || t.fromName}</div>
              <div className="tpp-muted">{fromDetails}</div>
            </div>
            <div className="tpp-col">
              <h5>{t.toTitle}</h5>
              <div>{toName || t.toName}</div>
              <div className="tpp-muted">{toDetails}</div>
            </div>
          </div>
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
            <div><span>{t.subtotal}</span><span>{fmt(preview.subtotal)}</span></div>
            {preview.discountAmount > 0 && <div><span>{t.discountLabel}</span><span>-{fmt(preview.discountAmount)}</span></div>}
            {preview.taxAmount > 0 && <div><span>{t.taxLabel}</span><span>{fmt(preview.taxAmount)}</span></div>}
            <div className="tpp-total"><span>{t.total}</span><span>{fmt(preview.total)}</span></div>
          </div>
          {notes.trim() && <div className="tpp-notes">{notes}</div>}
        </div>
        <button type="button" onClick={handleGeneratePdf} className="tool-button" disabled={!totals} style={{ width: "100%" }}>
          {t.generatePdf}
        </button>
        <p style={{ margin: 0, fontSize: "12px", color: "var(--text-secondary)" }}>{t.printHint}</p>
      </div>
    </div>
  );
}
