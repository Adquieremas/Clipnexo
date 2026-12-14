"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Order = "az" | "za" | "natural" | "lengthAsc" | "lengthDesc";

const COPY = {
  es: {
    inputLabel: "Entrada",
    inputPlaceholder: "Pega las líneas que quieres ordenar...",
    orderLabel: "Orden",
    az: "A → Z",
    za: "Z → A",
    natural: "Natural (2 antes de 10)",
    lengthAsc: "Más corta primero",
    lengthDesc: "Más larga primero",
    caseSensitive: "Sensible a mayúsculas/minúsculas",
    removeEmpty: "Quitar líneas vacías",
    removeDuplicates: "Quitar duplicadas",
    resultLabel: "Resultado",
    copy: "Copiar resultado",
    copied: "Copiado",
    lineCount: (n: number) => (n === 1 ? "1 línea" : `${n} líneas`),
    emptyTitle: "Tus líneas ordenadas aparecerán aquí",
    emptyText: "Pega una lista de líneas para ordenarlas alfabéticamente, por longitud o naturalmente.",
    previewLabel: "Vista previa",
  },
  en: {
    inputLabel: "Input",
    inputPlaceholder: "Paste the lines you want to sort...",
    orderLabel: "Order",
    az: "A → Z",
    za: "Z → A",
    natural: "Natural (2 before 10)",
    lengthAsc: "Shortest first",
    lengthDesc: "Longest first",
    caseSensitive: "Case sensitive",
    removeEmpty: "Remove empty lines",
    removeDuplicates: "Remove duplicates",
    resultLabel: "Result",
    copy: "Copy result",
    copied: "Copied",
    lineCount: (n: number) => (n === 1 ? "1 line" : `${n} lines`),
    emptyTitle: "Your sorted lines will appear here",
    emptyText: "Paste a list of lines to sort them alphabetically, by length, or naturally.",
    previewLabel: "Preview",
  },
  pt: {
    inputLabel: "Entrada",
    inputPlaceholder: "Cole as linhas que deseja ordenar...",
    orderLabel: "Ordem",
    az: "A → Z",
    za: "Z → A",
    natural: "Natural (2 antes de 10)",
    lengthAsc: "Mais curta primeiro",
    lengthDesc: "Mais longa primeiro",
    caseSensitive: "Diferenciar maiúsculas/minúsculas",
    removeEmpty: "Remover linhas vazias",
    removeDuplicates: "Remover duplicatas",
    resultLabel: "Resultado",
    copy: "Copiar resultado",
    copied: "Copiado",
    lineCount: (n: number) => (n === 1 ? "1 linha" : `${n} linhas`),
    emptyTitle: "Suas linhas ordenadas aparecerão aqui",
    emptyText: "Cole uma lista de linhas para ordená-las alfabeticamente, por tamanho ou naturalmente.",
    previewLabel: "Visualização",
  },
} as const;

export default function SortLines({ lang }: Props) {
  const t = COPY[lang];
  const [input, setInput] = useState("");
  const [order, setOrder] = useState<Order>("az");
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [removeDuplicates, setRemoveDuplicates] = useState(false);

  const result = useMemo(() => {
    if (!input) return null;
    let lines = input.split("\n");

    if (removeEmpty) lines = lines.filter((l) => l.trim() !== "");

    if (removeDuplicates) {
      const seen = new Set<string>();
      lines = lines.filter((l) => {
        const key = caseSensitive ? l : l.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }

    const compare = (a: string, b: string): number => {
      const x = caseSensitive ? a : a.toLowerCase();
      const y = caseSensitive ? b : b.toLowerCase();
      return x.localeCompare(y);
    };

    let sorted: string[];
    if (order === "az") sorted = [...lines].sort(compare);
    else if (order === "za") sorted = [...lines].sort((a, b) => compare(b, a));
    else if (order === "natural") {
      sorted = [...lines].sort((a, b) =>
        (caseSensitive ? a : a.toLowerCase()).localeCompare(caseSensitive ? b : b.toLowerCase(), undefined, {
          numeric: true,
        })
      );
    } else if (order === "lengthAsc") sorted = [...lines].sort((a, b) => a.length - b.length);
    else sorted = [...lines].sort((a, b) => b.length - a.length);

    return { text: sorted.join("\n"), count: sorted.length };
  }, [input, order, caseSensitive, removeEmpty, removeDuplicates]);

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
          <label className="tool-field">
            <span>{t.orderLabel}</span>
            <select value={order} onChange={(e) => setOrder(e.target.value as Order)}>
              <option value="az">{t.az}</option>
              <option value="za">{t.za}</option>
              <option value="natural">{t.natural}</option>
              <option value="lengthAsc">{t.lengthAsc}</option>
              <option value="lengthDesc">{t.lengthDesc}</option>
            </select>
          </label>
          <label className="tool-field tool-checkbox-field">
            <input type="checkbox" checked={caseSensitive} onChange={(e) => setCaseSensitive(e.target.checked)} />
            <span>{t.caseSensitive}</span>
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
