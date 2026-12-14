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
    inputPlaceholder: "Pega una lista de líneas, emails o hashtags...",
    ignoreCase: "Ignorar mayúsculas/minúsculas",
    trim: "Recortar espacios antes de comparar",
    removeEmpty: "Quitar líneas vacías",
    resultLabel: "Resultado",
    copy: "Copiar resultado",
    copied: "Copiado",
    summary: (input: number, removed: number, output: number) =>
      `${input} líneas de entrada · ${removed} ${removed === 1 ? "duplicada eliminada" : "duplicadas eliminadas"} · ${output} líneas únicas`,
    emptyTitle: "Tu lista sin duplicados aparecerá aquí",
    emptyText: "Pega una lista de líneas para quitar las que están repetidas.",
    previewLabel: "Vista previa",
  },
  en: {
    inputLabel: "Input",
    inputPlaceholder: "Paste a list of lines, emails or hashtags...",
    ignoreCase: "Ignore case",
    trim: "Trim whitespace before comparing",
    removeEmpty: "Remove empty lines",
    resultLabel: "Result",
    copy: "Copy result",
    copied: "Copied",
    summary: (input: number, removed: number, output: number) =>
      `${input} input lines · ${removed} duplicate${removed === 1 ? "" : "s"} removed · ${output} unique lines`,
    emptyTitle: "Your deduplicated list will appear here",
    emptyText: "Paste a list of lines to remove the ones that repeat.",
    previewLabel: "Preview",
  },
  pt: {
    inputLabel: "Entrada",
    inputPlaceholder: "Cole uma lista de linhas, e-mails ou hashtags...",
    ignoreCase: "Ignorar maiúsculas/minúsculas",
    trim: "Cortar espaços antes de comparar",
    removeEmpty: "Remover linhas vazias",
    resultLabel: "Resultado",
    copy: "Copiar resultado",
    copied: "Copiado",
    summary: (input: number, removed: number, output: number) =>
      `${input} linhas de entrada · ${removed} ${removed === 1 ? "duplicada removida" : "duplicadas removidas"} · ${output} linhas únicas`,
    emptyTitle: "Sua lista sem duplicatas aparecerá aqui",
    emptyText: "Cole uma lista de linhas para remover as que se repetem.",
    previewLabel: "Visualização",
  },
} as const;

export default function RemoveDuplicateLines({ lang }: Props) {
  const t = COPY[lang];
  const [input, setInput] = useState("");
  const [ignoreCase, setIgnoreCase] = useState(false);
  const [trim, setTrim] = useState(true);
  const [removeEmpty, setRemoveEmpty] = useState(true);

  const result = useMemo(() => {
    if (!input) return null;
    let lines = input.split("\n");
    const inputCount = lines.length;

    if (trim) lines = lines.map((l) => l.trim());
    if (removeEmpty) lines = lines.filter((l) => l.trim() !== "");

    const seen = new Set<string>();
    const output: string[] = [];
    for (const line of lines) {
      const key = ignoreCase ? line.toLowerCase() : line;
      if (seen.has(key)) continue;
      seen.add(key);
      output.push(line);
    }

    return {
      text: output.join("\n"),
      inputCount,
      outputCount: output.length,
      removedCount: lines.length - output.length,
    };
  }, [input, ignoreCase, trim, removeEmpty]);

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
            <input type="checkbox" checked={ignoreCase} onChange={(e) => setIgnoreCase(e.target.checked)} />
            <span>{t.ignoreCase}</span>
          </label>
          <label className="tool-field tool-checkbox-field">
            <input type="checkbox" checked={trim} onChange={(e) => setTrim(e.target.checked)} />
            <span>{t.trim}</span>
          </label>
          <label className="tool-field tool-checkbox-field">
            <input type="checkbox" checked={removeEmpty} onChange={(e) => setRemoveEmpty(e.target.checked)} />
            <span>{t.removeEmpty}</span>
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
                <h3 className="m-0 text-base font-bold text-gray-800">{t.resultLabel}</h3>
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
              <p style={{ margin: "10px 0 0", fontSize: "13px", color: "var(--text-secondary)" }}>
                {t.summary(result.inputCount, result.removedCount, result.outputCount)}
              </p>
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
