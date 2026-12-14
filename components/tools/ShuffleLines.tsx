"use client";

import { useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    inputLabel: "Entrada",
    inputPlaceholder: "Pega la lista de líneas que quieres mezclar...",
    removeEmpty: "Quitar líneas vacías",
    removeDuplicates: "Quitar duplicadas",
    shuffle: "Mezclar",
    copy: "Copiar resultado",
    copied: "Copiado",
    lineCount: (n: number) => (n === 1 ? "1 línea" : `${n} líneas`),
    emptyTitle: "Tus líneas mezcladas aparecerán aquí",
    emptyText: "Pega una lista de líneas y haz clic en mezclar para obtener un orden aleatorio.",
    previewLabel: "Vista previa",
  },
  en: {
    inputLabel: "Input",
    inputPlaceholder: "Paste the list of lines you want to shuffle...",
    removeEmpty: "Remove empty lines",
    removeDuplicates: "Remove duplicates",
    shuffle: "Shuffle",
    copy: "Copy result",
    copied: "Copied",
    lineCount: (n: number) => (n === 1 ? "1 line" : `${n} lines`),
    emptyTitle: "Your shuffled lines will appear here",
    emptyText: "Paste a list of lines and click shuffle to get a random order.",
    previewLabel: "Preview",
  },
  pt: {
    inputLabel: "Entrada",
    inputPlaceholder: "Cole a lista de linhas que deseja misturar...",
    removeEmpty: "Remover linhas vazias",
    removeDuplicates: "Remover duplicatas",
    shuffle: "Misturar",
    copy: "Copiar resultado",
    copied: "Copiado",
    lineCount: (n: number) => (n === 1 ? "1 linha" : `${n} linhas`),
    emptyTitle: "Suas linhas misturadas aparecerão aqui",
    emptyText: "Cole uma lista de linhas e clique em misturar para obter uma ordem aleatória.",
    previewLabel: "Visualização",
  },
} as const;

function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export default function ShuffleLines({ lang }: Props) {
  const t = COPY[lang];
  const [input, setInput] = useState("");
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [removeDuplicates, setRemoveDuplicates] = useState(false);
  const [result, setResult] = useState<{ text: string; count: number } | null>(null);

  const handleShuffle = () => {
    if (!input.trim()) {
      setResult(null);
      return;
    }
    let lines = input.split("\n");
    if (removeEmpty) lines = lines.filter((l) => l.trim() !== "");
    if (removeDuplicates) {
      const seen = new Set<string>();
      lines = lines.filter((l) => {
        if (seen.has(l)) return false;
        seen.add(l);
        return true;
      });
    }
    const shuffled = shuffleArray(lines);
    setResult({ text: shuffled.join("\n"), count: shuffled.length });
  };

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
            <input type="checkbox" checked={removeEmpty} onChange={(e) => setRemoveEmpty(e.target.checked)} />
            <span>{t.removeEmpty}</span>
          </label>
          <label className="tool-field tool-checkbox-field">
            <input
              type="checkbox"
              checked={removeDuplicates}
              onChange={(e) => setRemoveDuplicates(e.target.checked)}
            />
            <span>{t.removeDuplicates}</span>
          </label>
        </div>

        <div className="tool-actions">
          <button type="button" className="tool-button" onClick={handleShuffle}>
            {t.shuffle}
          </button>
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
                <h3 className="m-0 text-base font-bold text-gray-800">{t.lineCount(result.count)}</h3>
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
