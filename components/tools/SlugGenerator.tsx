"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Separator = "-" | "_";

const strings = {
  es: {
    label: "Escribe el título o texto",
    placeholder: "Ej: ¡10 Trucos para Crecer en TikTok en 2026!",
    separatorLabel: "Separador",
    hyphen: "Guion (-)",
    underscore: "Guion bajo (_)",
    resultLabel: "Slug generado",
    copy: "Copiar",
    copied: "Copiado",
    emptyTitle: "Tu slug aparecerá aquí",
    emptyText: "Escribe un título para generar automáticamente una URL limpia y válida.",
    previewLabel: "Vista previa",
  },
  en: {
    label: "Type the title or text",
    placeholder: "E.g: 10 Tricks to Grow on TikTok in 2026!",
    separatorLabel: "Separator",
    hyphen: "Hyphen (-)",
    underscore: "Underscore (_)",
    resultLabel: "Generated slug",
    copy: "Copy",
    copied: "Copied",
    emptyTitle: "Your slug will appear here",
    emptyText: "Type a title to automatically generate a clean, valid URL slug.",
    previewLabel: "Preview",
  },
  pt: {
    label: "Digite o título ou texto",
    placeholder: "Ex: 10 Truques para Crescer no TikTok em 2026!",
    separatorLabel: "Separador",
    hyphen: "Hífen (-)",
    underscore: "Sublinhado (_)",
    resultLabel: "Slug gerado",
    copy: "Copiar",
    copied: "Copiado",
    emptyTitle: "Seu slug aparecerá aqui",
    emptyText: "Digite um título para gerar automaticamente uma URL limpa e válida.",
    previewLabel: "Visualização",
  },
} as const;

function slugify(text: string, separator: Separator): string {
  const normalized = text.normalize("NFD").replace(/[̀-ͯ]/g, "");
  const cleaned = normalized.toLowerCase().replace(/[^a-z0-9\s-_]/g, " ");
  const parts = cleaned.split(/[\s_-]+/).filter(Boolean);
  return parts.join(separator);
}

export default function SlugGenerator({ lang }: Props) {
  const t = strings[lang];
  const [text, setText] = useState("");
  const [separator, setSeparator] = useState<Separator>("-");

  const slug = useMemo(() => slugify(text, separator), [text, separator]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.label}</span>
            <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder={t.placeholder} />
          </label>

          <label className="tool-field">
            <span>{t.separatorLabel}</span>
            <select value={separator} onChange={(e) => setSeparator(e.target.value as Separator)}>
              <option value="-">{t.hyphen}</option>
              <option value="_">{t.underscore}</option>
            </select>
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {slug ? (
          <div className="tool-combined-results">
            <section>
              <div className="flex justify-between items-center mb-2">
                <h3 className="m-0 text-xl font-bold text-gray-800">{t.resultLabel}</h3>
                <CopyButton text={slug} label={t.copy} copiedLabel={t.copied} />
              </div>
              <p
                style={{
                  margin: 0,
                  padding: "14px 16px",
                  borderRadius: "8px",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  fontFamily: "monospace",
                  fontSize: "15px",
                  wordBreak: "break-all",
                }}
              >
                {slug}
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
