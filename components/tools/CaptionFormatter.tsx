"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Separator = "dots" | "blank";

const COPY = {
  es: {
    inputLabel: "Caption",
    inputPlaceholder: "Pega aquí tu caption para Instagram o cualquier red social...",
    keepBlankLines: "Conservar líneas en blanco (a prueba de Instagram)",
    trimLines: "Recortar espacios al inicio y final de cada línea",
    collapseSpaces: "Colapsar espacios extra",
    moveHashtags: "Mover hashtags al final",
    separatorLabel: "Separador antes de los hashtags",
    dots: "Puntos (oculta tras \"ver más\")",
    blank: "Línea en blanco",
    resultLabel: "Resultado",
    copy: "Copiar resultado",
    copied: "Copiado",
    emptyTitle: "Tu caption formateado aparecerá aquí",
    emptyText: "Pega tu caption y activa las opciones que necesites.",
    previewLabel: "Vista previa",
  },
  en: {
    inputLabel: "Caption",
    inputPlaceholder: "Paste your Instagram caption or any social media caption here...",
    keepBlankLines: "Keep blank lines (Instagram-safe)",
    trimLines: "Trim spaces at the start and end of each line",
    collapseSpaces: "Collapse extra spaces",
    moveHashtags: "Move hashtags to the end",
    separatorLabel: "Separator before the hashtags",
    dots: "Dots (hides behind \"see more\")",
    blank: "Blank line",
    resultLabel: "Result",
    copy: "Copy result",
    copied: "Copied",
    emptyTitle: "Your formatted caption will appear here",
    emptyText: "Paste your caption and turn on the options you need.",
    previewLabel: "Preview",
  },
  pt: {
    inputLabel: "Legenda",
    inputPlaceholder: "Cole aqui sua legenda do Instagram ou de qualquer rede social...",
    keepBlankLines: "Manter linhas em branco (seguro para o Instagram)",
    trimLines: "Cortar espaços no início e fim de cada linha",
    collapseSpaces: "Colapsar espaços extras",
    moveHashtags: "Mover hashtags para o final",
    separatorLabel: "Separador antes das hashtags",
    dots: "Pontos (esconde atrás de \"ver mais\")",
    blank: "Linha em branco",
    resultLabel: "Resultado",
    copy: "Copiar resultado",
    copied: "Copiado",
    emptyTitle: "Sua legenda formatada aparecerá aqui",
    emptyText: "Cole sua legenda e ative as opções que precisar.",
    previewLabel: "Visualização",
  },
} as const;

const HASHTAG_REGEX = /#[^\s#]+/g;
const INVISIBLE_BLANK = "⠀";

export default function CaptionFormatter({ lang }: Props) {
  const t = COPY[lang];
  const [input, setInput] = useState("");
  const [keepBlankLines, setKeepBlankLines] = useState(true);
  const [trimLines, setTrimLines] = useState(true);
  const [collapseSpaces, setCollapseSpaces] = useState(true);
  const [moveHashtags, setMoveHashtags] = useState(false);
  const [separator, setSeparator] = useState<Separator>("dots");

  const result = useMemo(() => {
    if (!input) return null;

    let hashtags: string[] = [];
    let lines = input.split("\n");

    if (moveHashtags) {
      hashtags = input.match(HASHTAG_REGEX) || [];
      lines = lines.map((line) => line.replace(HASHTAG_REGEX, ""));
    }

    if (collapseSpaces) {
      lines = lines.map((line) => line.replace(/[ \t]{2,}/g, " "));
    }

    if (trimLines) {
      lines = lines.map((line) => line.trim());
    }

    let body = lines.join("\n").replace(/\n+$/, "");

    if (keepBlankLines) {
      body = body
        .split("\n")
        .map((line) => (line === "" ? INVISIBLE_BLANK : line))
        .join("\n");
    }

    if (moveHashtags && hashtags.length > 0) {
      const block = separator === "dots" ? `\n${INVISIBLE_BLANK}\n.\n.\n.\n${INVISIBLE_BLANK}\n` : "\n\n";
      body = body + block + hashtags.join(" ");
    }

    return body;
  }, [input, keepBlankLines, trimLines, collapseSpaces, moveHashtags, separator]);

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
            <input type="checkbox" checked={keepBlankLines} onChange={(e) => setKeepBlankLines(e.target.checked)} />
            <span>{t.keepBlankLines}</span>
          </label>
          <label className="tool-field tool-checkbox-field">
            <input type="checkbox" checked={trimLines} onChange={(e) => setTrimLines(e.target.checked)} />
            <span>{t.trimLines}</span>
          </label>
          <label className="tool-field tool-checkbox-field">
            <input type="checkbox" checked={collapseSpaces} onChange={(e) => setCollapseSpaces(e.target.checked)} />
            <span>{t.collapseSpaces}</span>
          </label>
          <label className="tool-field tool-checkbox-field">
            <input type="checkbox" checked={moveHashtags} onChange={(e) => setMoveHashtags(e.target.checked)} />
            <span>{t.moveHashtags}</span>
          </label>
          {moveHashtags && (
            <label className="tool-field">
              <span>{t.separatorLabel}</span>
              <select value={separator} onChange={(e) => setSeparator(e.target.value as Separator)}>
                <option value="dots">{t.dots}</option>
                <option value="blank">{t.blank}</option>
              </select>
            </label>
          )}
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
                <CopyButton text={result} label={t.copy} copiedLabel={t.copied} />
              </div>
              <div
                style={{
                  padding: "16px",
                  borderRadius: "12px",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                }}
              >
                <p style={{ margin: 0, fontSize: "15px", whiteSpace: "pre-wrap" }}>{result}</p>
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
