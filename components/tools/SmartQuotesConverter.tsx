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
    inputPlaceholder: "Pega el texto con comillas tipográficas que quieres convertir...",
    copy: "Copiar resultado",
    copied: "Copiado",
    replacedCount: (n: number) => (n === 1 ? "1 comilla convertida" : `${n} comillas convertidas`),
    emptyTitle: "Tu texto convertido aparecerá aquí",
    emptyText: "Pega un texto con comillas curvas para convertirlas a comillas rectas.",
    previewLabel: "Vista previa",
  },
  en: {
    inputLabel: "Input",
    inputPlaceholder: "Paste the text with the smart quotes you want to convert...",
    copy: "Copy result",
    copied: "Copied",
    replacedCount: (n: number) => (n === 1 ? "1 quote converted" : `${n} quotes converted`),
    emptyTitle: "Your converted text will appear here",
    emptyText: "Paste a text with curly quotes to convert them to straight quotes.",
    previewLabel: "Preview",
  },
  pt: {
    inputLabel: "Entrada",
    inputPlaceholder: "Cole o texto com as aspas tipográficas que deseja converter...",
    copy: "Copiar resultado",
    copied: "Copiado",
    replacedCount: (n: number) => (n === 1 ? "1 aspa convertida" : `${n} aspas convertidas`),
    emptyTitle: "Seu texto convertido aparecerá aqui",
    emptyText: "Cole um texto com aspas curvas para convertê-las em aspas retas.",
    previewLabel: "Visualização",
  },
} as const;

const SMART_QUOTES_REGEX = /[‘’‚‛“”„‟]/g;

function convertQuotes(text: string): string {
  return text.replace(SMART_QUOTES_REGEX, (char) => {
    if (char === "‘" || char === "’" || char === "‚" || char === "‛") return "'";
    return '"';
  });
}

export default function SmartQuotesConverter({ lang }: Props) {
  const t = COPY[lang];
  const [input, setInput] = useState("");

  const result = useMemo(() => {
    if (!input) return null;
    const matches = input.match(SMART_QUOTES_REGEX) || [];
    return { text: convertQuotes(input), count: matches.length };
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
                <h3 className="m-0 text-base font-bold text-gray-800">{t.replacedCount(result.count)}</h3>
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
