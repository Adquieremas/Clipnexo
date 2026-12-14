"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    findLabel: "Buscar",
    findPlaceholder: "Texto o patrón a buscar",
    replaceLabel: "Reemplazar con",
    replacePlaceholder: "Texto de reemplazo",
    regexLabel: "Expresión regular",
    caseLabel: "Distinguir mayúsculas",
    wholeWordLabel: "Palabras completas",
    inputLabel: "Texto de entrada",
    inputPlaceholder: "Pega o escribe el texto donde quieres buscar y reemplazar...",
    outputLabel: "Resultado",
    copy: "Copiar resultado",
    copied: "Copiado",
    replacedCount: (n: number) => (n === 1 ? "1 reemplazo" : `${n} reemplazos`),
    errorLabel: "Expresión regular no válida",
    emptyTitle: "Tu resultado aparecerá aquí",
    emptyText: "Escribe qué buscar y con qué reemplazarlo para transformar tu texto al instante.",
    previewLabel: "Vista previa",
  },
  en: {
    findLabel: "Find",
    findPlaceholder: "Text or pattern to find",
    replaceLabel: "Replace with",
    replacePlaceholder: "Replacement text",
    regexLabel: "Regex",
    caseLabel: "Match case",
    wholeWordLabel: "Whole words",
    inputLabel: "Input text",
    inputPlaceholder: "Paste or type the text where you want to find and replace...",
    outputLabel: "Output",
    copy: "Copy output",
    copied: "Copied",
    replacedCount: (n: number) => (n === 1 ? "1 replacement" : `${n} replacements`),
    errorLabel: "Invalid regular expression",
    emptyTitle: "Your result will appear here",
    emptyText: "Type what to find and what to replace it with to transform your text instantly.",
    previewLabel: "Preview",
  },
  pt: {
    findLabel: "Localizar",
    findPlaceholder: "Texto ou padrão a localizar",
    replaceLabel: "Substituir por",
    replacePlaceholder: "Texto de substituição",
    regexLabel: "Expressão regular",
    caseLabel: "Diferenciar maiúsculas",
    wholeWordLabel: "Palavras inteiras",
    inputLabel: "Texto de entrada",
    inputPlaceholder: "Cole ou digite o texto onde deseja localizar e substituir...",
    outputLabel: "Resultado",
    copy: "Copiar resultado",
    copied: "Copiado",
    replacedCount: (n: number) => (n === 1 ? "1 substituição" : `${n} substituições`),
    errorLabel: "Expressão regular inválida",
    emptyTitle: "Seu resultado aparecerá aqui",
    emptyText: "Digite o que localizar e por que substituir para transformar seu texto instantaneamente.",
    previewLabel: "Visualização",
  },
} as const;

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildRegex(
  find: string,
  isRegex: boolean,
  matchCase: boolean,
  wholeWords: boolean
): RegExp | null {
  if (!find) return null;
  let pattern = isRegex ? find : escapeRegExp(find);
  if (wholeWords) pattern = `\\b(?:${pattern})\\b`;
  const flags = matchCase ? "g" : "gi";
  try {
    return new RegExp(pattern, flags);
  } catch {
    return null;
  }
}

export default function FindReplace({ lang }: Props) {
  const t = COPY[lang];
  const [find, setFind] = useState("");
  const [replace, setReplace] = useState("");
  const [isRegex, setIsRegex] = useState(false);
  const [matchCase, setMatchCase] = useState(false);
  const [wholeWords, setWholeWords] = useState(false);
  const [input, setInput] = useState("");

  const { output, count, error } = useMemo(() => {
    if (!find.trim() && !input) return { output: "", count: 0, error: false };

    const regex = buildRegex(find, isRegex, matchCase, wholeWords);
    if (!regex) {
      return { output: input, count: 0, error: Boolean(find) && isRegex };
    }

    const matches = input.match(regex);
    const result = input.replace(regex, replace);
    return { output: result, count: matches ? matches.length : 0, error: false };
  }, [find, replace, isRegex, matchCase, wholeWords, input]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.findLabel}</span>
            <input
              type="text"
              value={find}
              onChange={(e) => setFind(e.target.value)}
              placeholder={t.findPlaceholder}
            />
          </label>

          <label className="tool-field">
            <span>{t.replaceLabel}</span>
            <input
              type="text"
              value={replace}
              onChange={(e) => setReplace(e.target.value)}
              placeholder={t.replacePlaceholder}
            />
          </label>

          <label className="tool-field tool-checkbox-field">
            <input type="checkbox" checked={isRegex} onChange={(e) => setIsRegex(e.target.checked)} />
            <span>{t.regexLabel}</span>
          </label>

          <label className="tool-field tool-checkbox-field">
            <input type="checkbox" checked={matchCase} onChange={(e) => setMatchCase(e.target.checked)} />
            <span>{t.caseLabel}</span>
          </label>

          <label className="tool-field tool-checkbox-field">
            <input type="checkbox" checked={wholeWords} onChange={(e) => setWholeWords(e.target.checked)} />
            <span>{t.wholeWordLabel}</span>
          </label>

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
        {input ? (
          <div className="tool-combined-results">
            <section>
              <div className="flex justify-between items-center mb-2">
                <h3 className="m-0 text-xl font-bold text-gray-800">
                  {error ? t.errorLabel : t.replacedCount(count)}
                </h3>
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
