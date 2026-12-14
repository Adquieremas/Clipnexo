"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Separator = "dots" | "blank";

const BLANK_MARK = "⠀";
const HASHTAG_REGEX = /(?<![\p{L}\p{N}_])#[\p{L}\p{N}_]+/gu;

const COPY = {
  es: {
    keepBlankLabel: "Mantener líneas en blanco (seguro para Instagram)",
    trimLabel: "Recortar espacios de cada línea",
    collapseLabel: "Colapsar espacios extra",
    moveHashtagsLabel: "Mover hashtags al final",
    separatorLabel: "Separador",
    separatorDots: "Puntos",
    separatorBlank: "Línea en blanco",
    inputLabel: "Caption",
    inputPlaceholder: "Escribe o pega tu caption aquí...",
    outputLabel: "Formateado",
    copy: "Copiar formateado",
    copied: "Copiado",
    counter: (n: number) => `${n} / 2,200 caracteres (Instagram)`,
    emptyTitle: "Tu texto formateado aparecerá aquí",
    emptyText: "Escribe tu caption para mantener los saltos de línea y mover los hashtags al final automáticamente.",
    previewLabel: "Vista previa",
  },
  en: {
    keepBlankLabel: "Keep blank lines (Instagram-safe)",
    trimLabel: "Trim lines",
    collapseLabel: "Collapse extra spaces",
    moveHashtagsLabel: "Move hashtags to the end",
    separatorLabel: "Separator",
    separatorDots: "Dots",
    separatorBlank: "Blank line",
    inputLabel: "Caption",
    inputPlaceholder: "Type or paste your caption here...",
    outputLabel: "Formatted",
    copy: "Copy formatted",
    copied: "Copied",
    counter: (n: number) => `${n} / 2,200 characters (Instagram)`,
    emptyTitle: "Your formatted text will appear here",
    emptyText: "Type your caption to keep blank lines and move hashtags to the end automatically.",
    previewLabel: "Preview",
  },
  pt: {
    keepBlankLabel: "Manter linhas em branco (seguro para Instagram)",
    trimLabel: "Cortar espaços de cada linha",
    collapseLabel: "Colapsar espaços extras",
    moveHashtagsLabel: "Mover hashtags para o final",
    separatorLabel: "Separador",
    separatorDots: "Pontos",
    separatorBlank: "Linha em branco",
    inputLabel: "Legenda",
    inputPlaceholder: "Digite ou cole sua legenda aqui...",
    outputLabel: "Formatado",
    copy: "Copiar formatado",
    copied: "Copiado",
    counter: (n: number) => `${n} / 2.200 caracteres (Instagram)`,
    emptyTitle: "Seu texto formatado aparecerá aqui",
    emptyText: "Digite sua legenda para manter as quebras de linha e mover as hashtags para o final automaticamente.",
    previewLabel: "Visualização",
  },
} as const;

function formatCaption(
  text: string,
  opts: { keepBlank: boolean; trim: boolean; collapse: boolean; moveHashtags: boolean; separator: Separator }
): string {
  const hashtags: string[] = [];

  const processedLines = text.split("\n").map((line) => {
    let l = line;
    if (opts.trim) l = l.trim();
    if (opts.collapse) l = l.replace(/[ \t]+/g, " ");
    if (opts.moveHashtags) {
      l = l.replace(HASHTAG_REGEX, (match) => {
        hashtags.push(match);
        return "";
      });
    }
    return l;
  });

  const paragraphs: string[] = [];
  let current: string[] = [];
  let pendingBreak = false;

  for (const line of processedLines) {
    if (line.trim() === "") {
      if (current.length) {
        paragraphs.push(current.join("\n"));
        current = [];
      }
      if (paragraphs.length) pendingBreak = true;
    } else {
      if (pendingBreak && paragraphs.length) {
        paragraphs.push(opts.keepBlank ? BLANK_MARK : "");
        pendingBreak = false;
      }
      current.push(line);
    }
  }
  if (current.length) paragraphs.push(current.join("\n"));

  let body = paragraphs.join("\n");

  if (opts.moveHashtags && hashtags.length > 0) {
    const uniqueHashtags: string[] = [];
    const seen = new Set<string>();
    for (const tag of hashtags) {
      if (!seen.has(tag)) {
        seen.add(tag);
        uniqueHashtags.push(tag);
      }
    }

    const breakMark = opts.keepBlank ? `\n${BLANK_MARK}\n` : "\n\n";
    const separatorBlock = opts.separator === "dots" ? `${breakMark}.\n.\n.\n` : `${body ? "\n\n" : ""}`;

    if (body) {
      body = body + separatorBlock + uniqueHashtags.join(" ");
    } else {
      body = uniqueHashtags.join(" ");
    }
  }

  return body;
}

export default function LineBreakFormatter({ lang }: Props) {
  const t = COPY[lang];
  const [text, setText] = useState("");
  const [keepBlank, setKeepBlank] = useState(true);
  const [trim, setTrim] = useState(true);
  const [collapse, setCollapse] = useState(true);
  const [moveHashtags, setMoveHashtags] = useState(true);
  const [separator, setSeparator] = useState<Separator>("dots");

  const formatted = useMemo(
    () => formatCaption(text, { keepBlank, trim, collapse, moveHashtags, separator }),
    [text, keepBlank, trim, collapse, moveHashtags, separator]
  );

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
      <div className="tool-grid">
        <label className="tool-field tool-checkbox-field">
          <input type="checkbox" checked={keepBlank} onChange={(e) => setKeepBlank(e.target.checked)} />
          <span>{t.keepBlankLabel}</span>
        </label>

        <label className="tool-field tool-checkbox-field">
          <input type="checkbox" checked={trim} onChange={(e) => setTrim(e.target.checked)} />
          <span>{t.trimLabel}</span>
        </label>

        <label className="tool-field tool-checkbox-field">
          <input type="checkbox" checked={collapse} onChange={(e) => setCollapse(e.target.checked)} />
          <span>{t.collapseLabel}</span>
        </label>

        <label className="tool-field tool-checkbox-field">
          <input type="checkbox" checked={moveHashtags} onChange={(e) => setMoveHashtags(e.target.checked)} />
          <span>{t.moveHashtagsLabel}</span>
        </label>

        {moveHashtags ? (
          <label className="tool-field">
            <span>{t.separatorLabel}</span>
            <select value={separator} onChange={(e) => setSeparator(e.target.value as Separator)}>
              <option value="dots">{t.separatorDots}</option>
              <option value="blank">{t.separatorBlank}</option>
            </select>
          </label>
        ) : null}

        <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
          <span>{t.inputLabel}</span>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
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
        {text ? (
          <div className="tool-combined-results">
            <section>
              <div className="flex justify-between items-center mb-2">
                <h3 className="m-0 text-xl font-bold text-gray-800">{t.counter(formatted.length)}</h3>
                <CopyButton text={formatted} label={t.copy} copiedLabel={t.copied} />
              </div>
              <div
                style={{
                  padding: "16px",
                  borderRadius: "12px",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                }}
              >
                <p style={{ margin: 0, fontSize: "15px", whiteSpace: "pre-wrap" }}>{formatted}</p>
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
