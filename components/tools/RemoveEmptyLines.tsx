"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    inputLabel: "Entrada",
    inputPlaceholder: "Pega el texto con líneas vacías que quieres limpiar...",
    copy: "Copiar resultado",
    copied: "Copiado",
    lineCount: (n: number) => (n === 1 ? "1 línea" : `${n} líneas`),
    removedCount: (n: number) => (n === 1 ? "1 línea vacía eliminada" : `${n} líneas vacías eliminadas`),
    emptyTitle: "Tu texto limpio aparecerá aquí",
    emptyText: "Pega un texto para eliminar automáticamente todas las líneas vacías.",
    previewLabel: "Vista previa",
  },
  en: {
    inputLabel: "Input",
    inputPlaceholder: "Paste the text with the empty lines you want to clean up...",
    copy: "Copy result",
    copied: "Copied",
    lineCount: (n: number) => (n === 1 ? "1 line" : `${n} lines`),
    removedCount: (n: number) => (n === 1 ? "1 empty line removed" : `${n} empty lines removed`),
    emptyTitle: "Your clean text will appear here",
    emptyText: "Paste a text to automatically remove every empty line.",
    previewLabel: "Preview",
  },
  pt: {
    inputLabel: "Entrada",
    inputPlaceholder: "Cole o texto com as linhas vazias que deseja limpar...",
    copy: "Copiar resultado",
    copied: "Copiado",
    lineCount: (n: number) => (n === 1 ? "1 linha" : `${n} linhas`),
    removedCount: (n: number) => (n === 1 ? "1 linha vazia removida" : `${n} linhas vazias removidas`),
    emptyTitle: "Seu texto limpo aparecerá aqui",
    emptyText: "Cole um texto para remover automaticamente todas as linhas vazias.",
    previewLabel: "Visualização",
  },
} as const;

export default function RemoveEmptyLines({ lang }: Props) {
  const t = COPY[lang];
  const [input, setInput] = useState("");

  const result = useMemo(() => {
    if (!input) return null;
    const lines = input.split("\n");
    const filtered = lines.filter((l) => l.trim() !== "");
    return { text: filtered.join("\n"), count: filtered.length, removed: lines.length - filtered.length };
  }, [input]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.inputLabel}</span>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.inputPlaceholder}
              className="w-full h-48 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            />
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {result ? (
          <div className="tool-combined-results">
            <section style={{ gridColumn: "1 / -1" }}>
              <div className="flex justify-between items-center mb-2">
                <h3 className="m-0 text-base font-bold text-gray-800">
                  {t.lineCount(result.count)} · {t.removedCount(result.removed)}
                </h3>
                <CopyButton text={result.text} label={t.copy} copiedLabel={t.copied} />
              </div>
              <div
                style={{
                  padding: "16px",
                  borderRadius: "12px",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                }}
              >
                <p style={{ margin: 0, fontSize: "15px", whiteSpace: "pre-wrap" }}>{result.text}</p>
              </div>
            </section>
          </div>
        ) : (
          <div className="tool-empty">
            <strong>{t.emptyTitle}</strong>
            <p>{t.emptyText}</p>
          </div>
        )}
      </div>
    </div>
  );
}
