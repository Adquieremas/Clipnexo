"use client";

import { useCallback, useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Item = { description: string; amount: string };

const COPY = {
  es: {
    fromTitle: "Tus datos",
    fromName: "Tu nombre o empresa",
    toTitle: "Recibido de",
    toName: "Nombre del pagador",
    receiptNumber: "Número de recibo",
    receiptDate: "Fecha",
    paymentMethod: "Método de pago",
    itemsTitle: "Conceptos pagados",
    description: "Descripción",
    amount: "Monto",
    addItem: "Agregar línea",
    removeItem: "Quitar",
    notes: "Notas (opcional)",
    total: "Total recibido",
    generatePdf: "Generar recibo en PDF",
    docTitle: "RECIBO",
    invalid: "Agrega al menos un concepto con un monto válido.",
    printHint: "Se abrirá una vista de impresión: elige \"Guardar como PDF\" en el diálogo de impresión.",
    privacy: "El recibo se genera en tu navegador. No se envía información a servidores.",
    methodPlaceholder: "Efectivo, transferencia, tarjeta...",
  },
  en: {
    fromTitle: "Your details",
    fromName: "Your name or company",
    toTitle: "Received from",
    toName: "Payer name",
    receiptNumber: "Receipt number",
    receiptDate: "Date",
    paymentMethod: "Payment method",
    itemsTitle: "Items paid for",
    description: "Description",
    amount: "Amount",
    addItem: "Add line",
    removeItem: "Remove",
    notes: "Notes (optional)",
    total: "Total received",
    generatePdf: "Generate PDF receipt",
    docTitle: "RECEIPT",
    invalid: "Add at least one item with a valid amount.",
    printHint: "A print view will open: choose \"Save as PDF\" in the print dialog.",
    privacy: "The receipt is generated in your browser. No information is sent to servers.",
    methodPlaceholder: "Cash, bank transfer, card...",
  },
  pt: {
    fromTitle: "Seus dados",
    fromName: "Seu nome ou empresa",
    toTitle: "Recebido de",
    toName: "Nome do pagador",
    receiptNumber: "Número do recibo",
    receiptDate: "Data",
    paymentMethod: "Forma de pagamento",
    itemsTitle: "Itens pagos",
    description: "Descrição",
    amount: "Valor",
    addItem: "Adicionar linha",
    removeItem: "Remover",
    notes: "Notas (opcional)",
    total: "Total recebido",
    generatePdf: "Gerar recibo em PDF",
    docTitle: "RECIBO",
    invalid: "Adicione ao menos um item com um valor válido.",
    printHint: "Uma visualização de impressão será aberta: escolha \"Salvar como PDF\" no diálogo de impressão.",
    privacy: "O recibo é gerado no seu navegador. Nenhuma informação é enviada a servidores.",
    methodPlaceholder: "Dinheiro, transferência, cartão...",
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

export default function ReceiptGenerator({ lang }: Props) {
  const t = COPY[lang];
  const [fromName, setFromName] = useState("");
  const [toName, setToName] = useState("");
  const [receiptNumber, setReceiptNumber] = useState("001");
  const [receiptDate, setReceiptDate] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [items, setItems] = useState<Item[]>([{ description: "", amount: "" }]);
  const [notes, setNotes] = useState("");

  const updateItem = useCallback((idx: number, field: keyof Item, value: string) => {
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, [field]: value } : it)));
  }, []);

  const addItem = useCallback(() => {
    setItems((prev) => [...prev, { description: "", amount: "" }]);
  }, []);

  const removeItem = useCallback((idx: number) => {
    setItems((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev));
  }, []);

  const totals = useMemo(() => {
    const validItems = items
      .map((it) => ({ ...it, amountNum: Number(it.amount) || 0 }))
      .filter((it) => it.description.trim() && it.amountNum > 0);
    if (validItems.length === 0) return null;
    const total = validItems.reduce((sum, it) => sum + it.amountNum, 0);
    return { validItems, total };
  }, [items]);

  const handleGeneratePdf = useCallback(() => {
    if (!totals) return;
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const rows = totals.validItems
      .map(
        (it) => `<tr>
          <td>${escapeHtml(it.description)}</td>
          <td style="text-align:right">${fmt(it.amountNum)}</td>
        </tr>`
      )
      .join("");

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<title>${t.docTitle} ${escapeHtml(receiptNumber)}</title>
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
  @media print { body { padding: 0; } @page { margin: 2cm; } }
</style>
</head>
<body>
  <h1>${t.docTitle}</h1>
  <div class="muted">${escapeHtml(receiptNumber)}${receiptDate ? " &middot; " + escapeHtml(receiptDate) : ""}${paymentMethod ? " &middot; " + escapeHtml(paymentMethod) : ""}</div>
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
    <thead><tr><th>${t.description}</th><th style="text-align:right">${t.amount}</th></tr></thead>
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
  }, [totals, lang, t, receiptNumber, receiptDate, paymentMethod, fromName, toName, notes]);

  return (
    <div className="tool-card">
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
          <span>{t.receiptNumber}</span>
          <input type="text" value={receiptNumber} onChange={(e) => setReceiptNumber(e.target.value)} />
        </label>
        <label className="tool-field">
          <span>{t.receiptDate}</span>
          <input type="date" value={receiptDate} onChange={(e) => setReceiptDate(e.target.value)} />
        </label>
        <label className="tool-field">
          <span>{t.paymentMethod}</span>
          <input type="text" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} placeholder={t.methodPlaceholder} />
        </label>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3 style={{ fontSize: "14px", margin: "0 0 10px" }}>{t.itemsTitle}</h3>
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
                value={item.amount}
                onChange={(e) => updateItem(idx, "amount", e.target.value)}
                placeholder={t.amount}
                style={{ flex: "0 1 120px", minHeight: "40px", padding: "8px 10px", borderRadius: "8px", border: "1px solid var(--border)" }}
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

      <label className="tool-field" style={{ marginTop: "16px" }}>
        <span>{t.notes}</span>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} style={{ minHeight: "80px" }} />
      </label>

      {totals ? (
        <div className="tool-combined-results">
          <section>
            <p style={{ margin: 0, fontSize: "18px", fontWeight: 700 }}><strong>{t.total}:</strong> {fmt(totals.total)}</p>
          </section>
          <div className="tool-actions" style={{ marginTop: "12px" }}>
            <button type="button" onClick={handleGeneratePdf} className="tool-button-secondary">
              {t.generatePdf}
            </button>
          </div>
          <p style={{ marginTop: "10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.printHint}</p>
        </div>
      ) : (
        <div className="tool-empty">
          <strong>{t.invalid}</strong>
        </div>
      )}

      <div style={{ marginTop: "16px", padding: "12px 16px", borderRadius: "8px", backgroundColor: "var(--surface)", border: "1px solid var(--border)", fontSize: "13px", color: "var(--text-secondary)" }}>
        {t.privacy}
      </div>
    </div>
  );
}
