"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type SortMode = "none" | "az" | "za" | "natural" | "length" | "reverse" | "shuffle";

const URL_REGEX = /https?:\/\/\S+/g;
const EMAIL_REGEX = /[\w.+-]+@[\w-]+\.[\w.-]+/g;
const HTML_TAG_REGEX = /<[^>]*>/g;
const LEADING_NUMBER_REGEX = /^\d+(?:[.):])?\s*/;

const SMART_QUOTE_MAP: Record<string, string> = {
  "“": '"',
  "”": '"',
  "‘": "'",
  "’": "'",
};

const COPY = {
  es: {
    inputLabel: "Entrada",
    inputPlaceholder: "Pega texto, una lista o un archivo de registro",
    outputLabel: "Resultado",
    linesCount: (n: number) => (n === 1 ? "1 línea" : `${n} líneas`),
    whitespaceHeading: "Espacios",
    trimLabel: "Recortar espacios de cada línea",
    collapseLabel: "Quitar espacios extra",
    linesHeading: "Líneas",
    removeEmptyLabel: "Quitar líneas vacías",
    removeDupLabel: "Quitar líneas duplicadas",
    removeDupIgnoreCaseLabel: "Ignorar mayúsculas al deduplicar",
    removeLeadingNumbersLabel: "Quitar numeración al inicio",
    orderHeading: "Orden",
    sortNone: "Sin ordenar",
    sortAZ: "Ordenar A → Z",
    sortZA: "Ordenar Z → A",
    sortNatural: "Orden natural (2 antes de 10)",
    sortLength: "Ordenar por longitud",
    sortReverse: "Invertir orden",
    sortShuffle: "Mezclar líneas",
    contentHeading: "Contenido",
    removeUrlsLabel: "Quitar URLs",
    removeEmailsLabel: "Quitar correos electrónicos",
    stripHtmlLabel: "Quitar etiquetas HTML",
    smartQuotesLabel: "Comillas tipográficas → rectas",
    copy: "Copiar resultado",
    copied: "Copiado",
    emptyTitle: "Tu texto limpio aparecerá aquí",
    emptyText: "Pega texto y elige las operaciones para limpiarlo, ordenarlo o quitar contenido no deseado.",
    previewLabel: "Vista previa",
  },
  en: {
    inputLabel: "Input",
    inputPlaceholder: "Paste text, a list, or a log file",
    outputLabel: "Result",
    linesCount: (n: number) => (n === 1 ? "1 line" : `${n} lines`),
    whitespaceHeading: "Whitespace",
    trimLabel: "Trim whitespace on each line",
    collapseLabel: "Remove extra spaces",
    linesHeading: "Lines",
    removeEmptyLabel: "Remove empty lines",
    removeDupLabel: "Remove duplicate lines",
    removeDupIgnoreCaseLabel: "Remove duplicates (ignore case)",
    removeLeadingNumbersLabel: "Remove leading line numbers",
    orderHeading: "Order",
    sortNone: "No sorting",
    sortAZ: "Sort A → Z",
    sortZA: "Sort Z → A",
    sortNatural: "Sort naturally (2 before 10)",
    sortLength: "Sort by length",
    sortReverse: "Reverse line order",
    sortShuffle: "Shuffle lines",
    contentHeading: "Content",
    removeUrlsLabel: "Remove URLs",
    removeEmailsLabel: "Remove email addresses",
    stripHtmlLabel: "Strip HTML tags",
    smartQuotesLabel: "Smart quotes → straight quotes",
    copy: "Copy result",
    copied: "Copied",
    emptyTitle: "Your cleaned text will appear here",
    emptyText: "Paste text and choose the operations to clean, sort, or remove unwanted content.",
    previewLabel: "Preview",
  },
  pt: {
    inputLabel: "Entrada",
    inputPlaceholder: "Cole texto, uma lista ou um arquivo de log",
    outputLabel: "Resultado",
    linesCount: (n: number) => (n === 1 ? "1 linha" : `${n} linhas`),
    whitespaceHeading: "Espaços",
    trimLabel: "Cortar espaços de cada linha",
    collapseLabel: "Remover espaços extras",
    linesHeading: "Linhas",
    removeEmptyLabel: "Remover linhas vazias",
    removeDupLabel: "Remover linhas duplicadas",
    removeDupIgnoreCaseLabel: "Ignorar maiúsculas ao deduplicar",
    removeLeadingNumbersLabel: "Remover numeração no início",
    orderHeading: "Ordem",
    sortNone: "Sem ordenação",
    sortAZ: "Ordenar A → Z",
    sortZA: "Ordenar Z → A",
    sortNatural: "Ordem natural (2 antes de 10)",
    sortLength: "Ordenar por tamanho",
    sortReverse: "Inverter ordem",
    sortShuffle: "Misturar linhas",
    contentHeading: "Conteúdo",
    removeUrlsLabel: "Remover URLs",
    removeEmailsLabel: "Remover e-mails",
    stripHtmlLabel: "Remover tags HTML",
    smartQuotesLabel: "Aspas tipográficas → retas",
    copy: "Copiar resultado",
    copied: "Copiado",
    emptyTitle: "Seu texto limpo aparecerá aqui",
    emptyText: "Cole o texto e escolha as operações para limpar, ordenar ou remover conteúdo indesejado.",
    previewLabel: "Visualização",
  },
} as const;

type Options = {
  trim: boolean;
  collapse: boolean;
  removeEmpty: boolean;
  removeDup: boolean;
  removeDupIgnoreCase: boolean;
  removeLeadingNumbers: boolean;
  sort: SortMode;
  removeUrls: boolean;
  removeEmails: boolean;
  stripHtml: boolean;
  smartQuotes: boolean;
};

function shuffleArray<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function cleanText(text: string, opts: Options, shuffleSeed: number): string {
  void shuffleSeed;
  let lines = text.split("\n");

  lines = lines.map((line) => {
    let l = line;
    if (opts.trim) l = l.trim();
    if (opts.collapse) l = l.replace(/[ \t]+/g, " ");
    return l;
  });

  if (opts.removeEmpty) {
    lines = lines.filter((line) => line.trim() !== "");
  }

  if (opts.removeDup) {
    const seen = new Set<string>();
    lines = lines.filter((line) => {
      const key = opts.removeDupIgnoreCase ? line.toLowerCase() : line;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  if (opts.removeLeadingNumbers) {
    lines = lines.map((line) => line.replace(LEADING_NUMBER_REGEX, ""));
  }

  if (opts.sort === "az") {
    lines = [...lines].sort((a, b) => a.localeCompare(b));
  } else if (opts.sort === "za") {
    lines = [...lines].sort((a, b) => b.localeCompare(a));
  } else if (opts.sort === "natural") {
    lines = [...lines].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  } else if (opts.sort === "length") {
    lines = [...lines].sort((a, b) => a.length - b.length);
  } else if (opts.sort === "reverse") {
    lines = [...lines].reverse();
  } else if (opts.sort === "shuffle") {
    lines = shuffleArray(lines);
  }

  lines = lines.map((line) => {
    let l = line;
    if (opts.removeUrls) l = l.replace(URL_REGEX, "");
    if (opts.removeEmails) l = l.replace(EMAIL_REGEX, "");
    if (opts.stripHtml) l = l.replace(HTML_TAG_REGEX, "");
    if (opts.smartQuotes) {
      l = l.replace(/[“”‘’]/g, (ch) => SMART_QUOTE_MAP[ch] ?? ch);
    }
    return l;
  });

  return lines.join("\n");
}

export default function TextCleaner({ lang }: Props) {
  const t = COPY[lang];
  const [input, setInput] = useState("");
  const [trim, setTrim] = useState(true);
  const [collapse, setCollapse] = useState(false);
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [removeDup, setRemoveDup] = useState(true);
  const [removeDupIgnoreCase, setRemoveDupIgnoreCase] = useState(false);
  const [removeLeadingNumbers, setRemoveLeadingNumbers] = useState(false);
  const [sort, setSort] = useState<SortMode>("none");
  const [removeUrls, setRemoveUrls] = useState(false);
  const [removeEmails, setRemoveEmails] = useState(false);
  const [stripHtml, setStripHtml] = useState(false);
  const [smartQuotes, setSmartQuotes] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const output = useMemo(
    () =>
      cleanText(
        input,
        {
          trim,
          collapse,
          removeEmpty,
          removeDup,
          removeDupIgnoreCase,
          removeLeadingNumbers,
          sort,
          removeUrls,
          removeEmails,
          stripHtml,
          smartQuotes,
        },
        shuffleSeed
      ),
    [
      input,
      trim,
      collapse,
      removeEmpty,
      removeDup,
      removeDupIgnoreCase,
      removeLeadingNumbers,
      sort,
      removeUrls,
      removeEmails,
      stripHtml,
      smartQuotes,
      shuffleSeed,
    ]
  );

  const outputLineCount = input ? output.split("\n").length : 0;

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

      <div className="tool-grid" style={{ marginTop: "16px" }}>
        <div style={{ gridColumn: "1 / -1" }}>
          <h4 style={{ margin: "0 0 8px", fontSize: "14px", color: "var(--text-secondary)" }}>
            {t.whitespaceHeading}
          </h4>
        </div>
        <label className="tool-field tool-checkbox-field">
          <input type="checkbox" checked={trim} onChange={(e) => setTrim(e.target.checked)} />
          <span>{t.trimLabel}</span>
        </label>
        <label className="tool-field tool-checkbox-field">
          <input type="checkbox" checked={collapse} onChange={(e) => setCollapse(e.target.checked)} />
          <span>{t.collapseLabel}</span>
        </label>

        <div style={{ gridColumn: "1 / -1" }}>
          <h4 style={{ margin: "8px 0", fontSize: "14px", color: "var(--text-secondary)" }}>{t.linesHeading}</h4>
        </div>
        <label className="tool-field tool-checkbox-field">
          <input type="checkbox" checked={removeEmpty} onChange={(e) => setRemoveEmpty(e.target.checked)} />
          <span>{t.removeEmptyLabel}</span>
        </label>
        <label className="tool-field tool-checkbox-field">
          <input type="checkbox" checked={removeDup} onChange={(e) => setRemoveDup(e.target.checked)} />
          <span>{t.removeDupLabel}</span>
        </label>
        <label className="tool-field tool-checkbox-field">
          <input
            type="checkbox"
            checked={removeDupIgnoreCase}
            onChange={(e) => setRemoveDupIgnoreCase(e.target.checked)}
            disabled={!removeDup}
          />
          <span>{t.removeDupIgnoreCaseLabel}</span>
        </label>
        <label className="tool-field tool-checkbox-field">
          <input
            type="checkbox"
            checked={removeLeadingNumbers}
            onChange={(e) => setRemoveLeadingNumbers(e.target.checked)}
          />
          <span>{t.removeLeadingNumbersLabel}</span>
        </label>

        <div style={{ gridColumn: "1 / -1" }}>
          <h4 style={{ margin: "8px 0", fontSize: "14px", color: "var(--text-secondary)" }}>{t.orderHeading}</h4>
        </div>
        <label className="tool-field">
          <select value={sort} onChange={(e) => setSort(e.target.value as SortMode)}>
            <option value="none">{t.sortNone}</option>
            <option value="az">{t.sortAZ}</option>
            <option value="za">{t.sortZA}</option>
            <option value="natural">{t.sortNatural}</option>
            <option value="length">{t.sortLength}</option>
            <option value="reverse">{t.sortReverse}</option>
            <option value="shuffle">{t.sortShuffle}</option>
          </select>
        </label>
        {sort === "shuffle" ? (
          <button
            type="button"
            className="tool-button-secondary"
            onClick={() => setShuffleSeed((s) => s + 1)}
          >
            {t.sortShuffle}
          </button>
        ) : null}

        <div style={{ gridColumn: "1 / -1" }}>
          <h4 style={{ margin: "8px 0", fontSize: "14px", color: "var(--text-secondary)" }}>{t.contentHeading}</h4>
        </div>
        <label className="tool-field tool-checkbox-field">
          <input type="checkbox" checked={removeUrls} onChange={(e) => setRemoveUrls(e.target.checked)} />
          <span>{t.removeUrlsLabel}</span>
        </label>
        <label className="tool-field tool-checkbox-field">
          <input type="checkbox" checked={removeEmails} onChange={(e) => setRemoveEmails(e.target.checked)} />
          <span>{t.removeEmailsLabel}</span>
        </label>
        <label className="tool-field tool-checkbox-field">
          <input type="checkbox" checked={stripHtml} onChange={(e) => setStripHtml(e.target.checked)} />
          <span>{t.stripHtmlLabel}</span>
        </label>
        <label className="tool-field tool-checkbox-field">
          <input type="checkbox" checked={smartQuotes} onChange={(e) => setSmartQuotes(e.target.checked)} />
          <span>{t.smartQuotesLabel}</span>
        </label>
      </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {input ? (
          <div className="tool-combined-results">
            <section>
              <div className="flex justify-between items-center mb-2">
                <h3 className="m-0 text-xl font-bold text-gray-800">{t.linesCount(outputLineCount)}</h3>
                <CopyButton text={output} label={t.copy} copiedLabel={t.copied} />
              </div>
              <div
                style={{
                  padding: "16px",
                  borderRadius: "12px",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                }}
              >
                <p style={{ margin: 0, fontSize: "15px", whiteSpace: "pre-wrap" }}>{output}</p>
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
