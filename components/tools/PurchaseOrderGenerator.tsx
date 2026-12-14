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
    toTitle: "Datos del proveedor",
    toName: "Nombre del proveedor",
    orderNumber: "Número de orden",
    orderDate: "Fecha",
    deliveryDate: "Fecha de entrega deseada",
    itemsTitle: "Artículos / servicios solicitados",
    description: "Descripción",
    qty: "Cantidad",
    price: "Precio unitario",
    addItem: "Agregar línea",
    removeItem: "Quitar",
    notes: "Notas (opcional)",
    total: "Total",
    generatePdf: "Generar orden de compra en PDF",
    docTitle: "ORDEN DE COMPRA",
    invalid: "Agrega al menos un artículo con cantidad y precio válidos.",
    printHint: "Se abrirá una vista de impresión: elige \"Guardar como PDF\" en el diálogo de impresión.",
    privacy: "El documento se genera en tu navegador. No se envía información a servidores.",
    previewLabel: "Vista previa",
    detailsTitle: "Detalles",
  },
  en: {
    fromTitle: "Your details",
    fromName: "Your name or company",
    toTitle: "Supplier details",
    toName: "Supplier name",
    orderNumber: "Order number",
    orderDate: "Date",
    deliveryDate: "Requested delivery date",
    itemsTitle: "Items / services requested",
    description: "Description",
    qty: "Qty",
    price: "Unit price",
    addItem: "Add line",
    removeItem: "Remove",
    notes: "Notes (optional)",
    total: "Total",
    generatePdf: "Generate PDF purchase order",
    docTitle: "PURCHASE ORDER",
    invalid: "Add at least one item with a valid quantity and price.",
    printHint: "A print view will open: choose \"Save as PDF\" in the print dialog.",
    privacy: "The document is generated in your browser. No information is sent to servers.",
    previewLabel: "Preview",
    detailsTitle: "Details",
  },
  pt: {
    fromTitle: "Seus dados",
    fromName: "Seu nome ou empresa",
    toTitle: "Dados do fornecedor",
    toName: "Nome do fornecedor",
    orderNumber: "Número da ordem",
    orderDate: "Data",
    deliveryDate: "Data de entrega desejada",
    itemsTitle: "Itens / serviços solicitados",
    description: "Descrição",
    qty: "Qtd.",
    price: "Preço unitário",
    addItem: "Adicionar linha",
    removeItem: "Remover",
    notes: "Notas (opcional)",
    total: "Total",
    generatePdf: "Gerar ordem de compra em PDF",
    docTitle: "ORDEM DE COMPRA",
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

export default function PurchaseOrderGenerator({ lang }: Props) {
  const t = COPY[lang];
  const [fromName, setFromName] = useState("");
  const [toName, setToName] = useState("");
  const [orderNumber, setOrderNumber] = useState("001");
  const [orderDate, setOrderDate] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [items, setItems] = useState<Item[]>([{ description: "", qty: "1", price: "" }]);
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
<title>${t.docTitle} ${escapeHtml(orderNumber)}</title>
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
  .notes { margin-top: 32px; font-size: 13px; color: #444; white-space: pre-wrap; }
  @media print { body { padding: 0; } @page { margin: 2cm; } }
</style>
</head>
<body>
  <h1>${t.docTitle}</h1>
  <div class="muted">${escapeHtml(orderNumber)}${orderDate ? " &middot; " + escapeHtml(orderDate) : ""}${deliveryDate ? " &middot; " + escapeHtml(deliveryDate) : ""}</div>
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
    <thead><tr><th>${t.description}</th><th style="text-align:center">${t.qty}</th><th style="text-align:right">${t.price}</th><th style="text-align:right">${t.total}</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <div class="totals">
    <div class="total"><span>${t.total}</span><span>${fmt(totals.total)}</span></div>
  </div>
  ${notes.trim() ? `<div class="notes">${escapeHtml(notes)}</div>` : ""}
  <script>setTimeout(() => { window.print(); }, 500);</script>
</body>
</html>`;

    printWindow.document.write(html);
    printWindow.document.close();
  }, [totals, lang, t, orderNumber, orderDate, deliveryDate, fromName, toName, notes]);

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
              <span>{t.orderNumber}</span>
              <input type="text" value={orderNumber} onChange={(e) => setOrderNumber(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.orderDate}</span>
              <input type="date" value={orderDate} onChange={(e) => setOrderDate(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.deliveryDate}</span>
              <input type="date" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} />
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
            {orderNumber}
            {orderDate ? ` · ${orderDate}` : ""}
            {deliveryDate ? ` · ${deliveryDate}` : ""}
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
