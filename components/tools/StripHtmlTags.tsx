"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    inputLabel: "HTML de entrada",
    inputPlaceholder: "Pega el código HTML del que quieres extraer el texto...",
    collapseBlankLines: "Unir líneas en blanco",
    resultLabel: "Texto plano",
    copy: "Copiar resultado",
    copied: "Copiado",
    emptyTitle: "Tu texto plano aparecerá aquí",
    emptyText: "Pega HTML copiado de una página web para quitar todas las etiquetas y quedarte solo con el texto.",
    previewLabel: "Vista previa",
  },
  en: {
    inputLabel: "Input HTML",
    inputPlaceholder: "Paste the HTML markup you want to extract text from...",
    collapseBlankLines: "Collapse blank lines",
    resultLabel: "Plain text",
    copy: "Copy result",
    copied: "Copied",
    emptyTitle: "Your plain text will appear here",
    emptyText: "Paste HTML copied from a web page to strip every tag and keep only the text.",
    previewLabel: "Preview",
  },
  pt: {
    inputLabel: "HTML de entrada",
    inputPlaceholder: "Cole o código HTML do qual deseja extrair o texto...",
    collapseBlankLines: "Unir linhas em branco",
    resultLabel: "Texto simples",
    copy: "Copiar resultado",
    copied: "Copiado",
    emptyTitle: "Seu texto simples aparecerá aqui",
    emptyText: "Cole HTML copiado de uma página da web para remover todas as tags e manter apenas o texto.",
    previewLabel: "Visualização",
  },
} as const;

const BLOCK_TAGS =
  "p, div, h1, h2, h3, h4, h5, h6, li, tr, blockquote, pre, section, article, header, footer, ul, ol, table, form";

function stripHtml(html: string, collapseBlank: boolean): string {
  if (typeof window === "undefined") return html;
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.querySelectorAll("script, style").forEach((el) => el.remove());
  doc.querySelectorAll("br").forEach((el) => el.replaceWith("\n"));
  doc.body?.querySelectorAll(BLOCK_TAGS).forEach((el) => {
    el.insertAdjacentText("afterend", "\n");
  });
  let text = doc.body?.textContent ?? "";
  text = text
    .split("\n")
    .map((l) => l.trim())
    .join("\n");
  if (collapseBlank) {
    text = text.replace(/\n{2,}/g, "\n\n").replace(/^\n+|\n+$/g, "");
  }
  return text;
}

export default function StripHtmlTags({ lang }: Props) {
  const t = COPY[lang];
  const [input, setInput] = useState("");
  const [collapseBlank, setCollapseBlank] = useState(true);

  const output = useMemo(() => (input.trim() ? stripHtml(input, collapseBlank) : ""), [input, collapseBlank]);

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
            <input type="checkbox" checked={collapseBlank} onChange={(e) => setCollapseBlank(e.target.checked)} />
            <span>{t.collapseBlankLines}</span>
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {input.trim() ? (
          <div className="tool-combined-results">
            <section style={{ gridColumn: "1 / -1" }}>
              <div className="flex justify-between items-center mb-2">
                <h3 className="m-0 text-base font-bold text-gray-800">{t.resultLabel}</h3>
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
