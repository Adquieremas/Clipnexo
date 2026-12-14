"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Style = "camel" | "lower" | "astyped";

const strings = {
  es: {
    label: "Palabras o frases",
    placeholder: "Escribe o pega palabras y frases, separadas por comas o saltos de línea...",
    styleLabel: "Estilo",
    styleCamel: "#CamelCase",
    styleLower: "#minuscula",
    styleAsTyped: "#TalCual",
    maxLabel: "Máximo",
    sortLabel: "Ordenar A-Z",
    resultLabel: "Hashtags",
    copy: "Copiar",
    copied: "Copiado",
    count: (n: number) => (n === 1 ? "1 hashtag" : `${n} hashtags`),
    emptyTitle: "Tus hashtags aparecerán aquí",
    emptyText: "Escribe palabras o frases separadas por comas o saltos de línea para convertirlas en hashtags limpios.",
    previewLabel: "Vista previa",
  },
  en: {
    label: "Words or phrases",
    placeholder: "Type or paste words and phrases, separated by commas or line breaks...",
    styleLabel: "Style",
    styleCamel: "#CamelCase",
    styleLower: "#lowercase",
    styleAsTyped: "#AsTyped",
    maxLabel: "Max",
    sortLabel: "Sort A-Z",
    resultLabel: "Hashtags",
    copy: "Copy",
    copied: "Copied",
    count: (n: number) => (n === 1 ? "1 hashtag" : `${n} hashtags`),
    emptyTitle: "Your hashtags will appear here",
    emptyText: "Type words or phrases separated by commas or line breaks to turn them into clean hashtags.",
    previewLabel: "Preview",
  },
  pt: {
    label: "Palavras ou frases",
    placeholder: "Digite ou cole palavras e frases, separadas por vírgulas ou quebras de linha...",
    styleLabel: "Estilo",
    styleCamel: "#CamelCase",
    styleLower: "#minuscula",
    styleAsTyped: "#TalQual",
    maxLabel: "Máximo",
    sortLabel: "Ordenar A-Z",
    resultLabel: "Hashtags",
    copy: "Copiar",
    copied: "Copiado",
    count: (n: number) => (n === 1 ? "1 hashtag" : `${n} hashtags`),
    emptyTitle: "Seus hashtags aparecerão aqui",
    emptyText: "Digite palavras ou frases separadas por vírgulas ou quebras de linha para transformá-las em hashtags limpos.",
    previewLabel: "Visualização",
  },
} as const;

function formatPhrase(phrase: string, style: Style): string | null {
  const trimmed = phrase.trim().replace(/^#+/, "").trim();
  if (!trimmed) return null;
  const words = trimmed.split(/\s+/).filter(Boolean);
  if (words.length === 0) return null;

  let body: string;
  if (style === "camel") {
    body = words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("");
  } else if (style === "lower") {
    body = words.join("").toLowerCase();
  } else {
    body = words.join("");
  }
  return `#${body}`;
}

function buildHashtags(input: string, style: Style, max: number, sortAZ: boolean): string[] {
  const phrases = input.split(/[\n,]+/);
  const seen = new Set<string>();
  const hashtags: string[] = [];

  for (const phrase of phrases) {
    const tag = formatPhrase(phrase, style);
    if (!tag) continue;
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    hashtags.push(tag);
  }

  const limited = max > 0 ? hashtags.slice(0, max) : hashtags;
  if (sortAZ) {
    return [...limited].sort((a, b) => a.localeCompare(b));
  }
  return limited;
}

export default function HashtagFormatter({ lang }: Props) {
  const t = strings[lang];
  const [input, setInput] = useState("");
  const [style, setStyle] = useState<Style>("camel");
  const [max, setMax] = useState(30);
  const [sortAZ, setSortAZ] = useState(false);

  const hashtags = useMemo(() => buildHashtags(input, style, max, sortAZ), [input, style, max, sortAZ]);
  const result = hashtags.join(" ");

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.label}</span>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              className="w-full h-32 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            />
          </label>

          <label className="tool-field">
            <span>{t.styleLabel}</span>
            <select value={style} onChange={(e) => setStyle(e.target.value as Style)}>
              <option value="camel">{t.styleCamel}</option>
              <option value="lower">{t.styleLower}</option>
              <option value="astyped">{t.styleAsTyped}</option>
            </select>
          </label>

          <label className="tool-field">
            <span>{t.maxLabel}</span>
            <input
              type="number"
              min={1}
              max={100}
              value={max}
              onChange={(e) => setMax(Math.max(1, Math.min(100, Number(e.target.value) || 1)))}
            />
          </label>

          <label className="tool-field" style={{ flexDirection: "row", alignItems: "center", gap: "8px" }}>
            <input type="checkbox" checked={sortAZ} onChange={(e) => setSortAZ(e.target.checked)} />
            <span>{t.sortLabel}</span>
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {hashtags.length > 0 ? (
          <div className="tool-combined-results">
            <section>
              <div className="flex justify-between items-center mb-2">
                <h3 className="m-0 text-xl font-bold text-gray-800">
                  {t.resultLabel} · {t.count(hashtags.length)}
                </h3>
                <CopyButton text={result} label={t.copy} copiedLabel={t.copied} />
              </div>
              <div className="hashtag-list">
                {hashtags.map((tag, idx) => (
                  <span key={idx}>{tag}</span>
                ))}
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
