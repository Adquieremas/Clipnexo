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
    inputPlaceholder: "Pega el texto con espacios extra que quieres limpiar...",
    trimLabel: "Recortar espacios al inicio y final de cada línea",
    copy: "Copiar resultado",
    copied: "Copiado",
    charCount: (n: number) => (n === 1 ? "1 carácter" : `${n} caracteres`),
    emptyTitle: "Tu texto limpio aparecerá aquí",
    emptyText: "Pega un texto para convertir los espacios dobles o extra en un solo espacio.",
    previewLabel: "Vista previa",
  },
  en: {
    inputLabel: "Input",
    inputPlaceholder: "Paste the text with the extra spaces you want to clean up...",
    trimLabel: "Trim spaces at the start and end of each line",
    copy: "Copy result",
    copied: "Copied",
    charCount: (n: number) => (n === 1 ? "1 character" : `${n} characters`),
    emptyTitle: "Your clean text will appear here",
    emptyText: "Paste a text to collapse double or extra spaces into a single space.",
    previewLabel: "Preview",
  },
  pt: {
    inputLabel: "Entrada",
    inputPlaceholder: "Cole o texto com os espaços extras que deseja limpar...",
    trimLabel: "Cortar espaços no início e fim de cada linha",
    copy: "Copiar resultado",
    copied: "Copiado",
    charCount: (n: number) => (n === 1 ? "1 caractere" : `${n} caracteres`),
    emptyTitle: "Seu texto limpo aparecerá aqui",
    emptyText: "Cole um texto para transformar espaços duplos ou extras em um único espaço.",
    previewLabel: "Visualização",
  },
} as const;

export default function RemoveExtraSpaces({ lang }: Props) {
  const t = COPY[lang];
  const [input, setInput] = useState("");
  const [trimLines, setTrimLines] = useState(true);

  const result = useMemo(() => {
    if (!input) return null;
    let lines = input.split("\n").map((line) => line.replace(/[ \t]{2,}/g, " "));
    if (trimLines) lines = lines.map((line) => line.trim());
    const text = lines.join("\n");
    return { text, count: text.length };
  }, [input, trimLines]);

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
          <label className="tool-field tool-checkbox-field">
            <input type="checkbox" checked={trimLines} onChange={(e) => setTrimLines(e.target.checked)} />
            <span>{t.trimLabel}</span>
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
                <h3 className="m-0 text-base font-bold text-gray-800">{t.charCount(result.count)}</h3>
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
