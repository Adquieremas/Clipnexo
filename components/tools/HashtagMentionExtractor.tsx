"use client";

import { useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const copy = {
  es: {
    label: "Pega el texto donde buscar",
    placeholder: "Pega aquí comentarios, una publicación o cualquier texto del que quieras extraer hashtags y menciones...",
    extract: "Extraer hashtags y menciones",
    clear: "Limpiar",
    hashtagsHeading: "Hashtags encontrados",
    mentionsHeading: "Menciones encontradas",
    copy: "Copiar",
    copied: "Copiado",
    noHashtags: "No se encontraron hashtags en este texto.",
    noMentions: "No se encontraron menciones en este texto.",
    emptyTitle: "Los resultados aparecerán aquí",
    emptyText: "Pega un texto para extraer automáticamente todos los #hashtags y @menciones que contenga.",
    previewLabel: "Vista previa",
  },
  en: {
    label: "Paste the text to search",
    placeholder: "Paste comments, a post or any text you want to extract hashtags and mentions from...",
    extract: "Extract hashtags and mentions",
    clear: "Clear",
    hashtagsHeading: "Hashtags found",
    mentionsHeading: "Mentions found",
    copy: "Copy",
    copied: "Copied",
    noHashtags: "No hashtags were found in this text.",
    noMentions: "No mentions were found in this text.",
    emptyTitle: "Results will appear here",
    emptyText: "Paste a text to automatically extract every #hashtag and @mention it contains.",
    previewLabel: "Preview",
  },
  pt: {
    label: "Cole o texto onde buscar",
    placeholder: "Cole comentários, uma publicação ou qualquer texto do qual deseja extrair hashtags e menções...",
    extract: "Extrair hashtags e menções",
    clear: "Limpar",
    hashtagsHeading: "Hashtags encontrados",
    mentionsHeading: "Menções encontradas",
    copy: "Copiar",
    copied: "Copiado",
    noHashtags: "Nenhum hashtag foi encontrado neste texto.",
    noMentions: "Nenhuma menção foi encontrada neste texto.",
    emptyTitle: "Os resultados aparecerão aqui",
    emptyText: "Cole um texto para extrair automaticamente todos os #hashtags e @menções que ele contém.",
    previewLabel: "Visualização",
  },
} as const;

const HASHTAG_REGEX = /#[\p{L}\p{N}_]+/gu;
const MENTION_REGEX = /@[a-zA-Z0-9_.]+/g;

function extractUnique(text: string, regex: RegExp): string[] {
  const matches = text.match(regex) || [];
  const seen = new Set<string>();
  const unique: string[] = [];
  for (const match of matches) {
    const key = match.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(match);
  }
  return unique;
}

export default function HashtagMentionExtractor({ lang }: Props) {
  const t = copy[lang];
  const [text, setText] = useState("");
  const [hashtags, setHashtags] = useState<string[] | null>(null);
  const [mentions, setMentions] = useState<string[] | null>(null);

  const handleExtract = () => {
    if (!text.trim()) return;
    setHashtags(extractUnique(text, HASHTAG_REGEX));
    setMentions(extractUnique(text, MENTION_REGEX));
  };

  const handleClear = () => {
    setText("");
    setHashtags(null);
    setMentions(null);
  };

  const hasResults = hashtags !== null && mentions !== null;

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.label}</span>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={t.placeholder}
              className="w-full h-32 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            />
          </label>
        </div>

        <div className="tool-actions">
          <button type="button" className="tool-button" onClick={handleExtract}>
            {t.extract}
          </button>
          <button type="button" className="tool-button-secondary" onClick={handleClear}>
            {t.clear}
          </button>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {hasResults ? (
          <div className="tool-combined-results">
            <section>
              <div className="flex justify-between items-center mb-2">
                <h3 className="m-0 text-xl font-bold text-gray-800">{t.hashtagsHeading}</h3>
                {hashtags.length > 0 && <CopyButton text={hashtags.join("\n")} label={t.copy} copiedLabel={t.copied} />}
              </div>
              {hashtags.length > 0 ? (
                <div className="hashtag-list">
                  {hashtags.map((tag, idx) => (
                    <span key={idx}>{tag}</span>
                  ))}
                </div>
              ) : (
                <p style={{ color: "var(--text-secondary)", fontSize: "13px" }}>{t.noHashtags}</p>
              )}
            </section>

            <section>
              <div className="flex justify-between items-center mb-2">
                <h3 className="m-0 text-xl font-bold text-gray-800">{t.mentionsHeading}</h3>
                {mentions.length > 0 && <CopyButton text={mentions.join("\n")} label={t.copy} copiedLabel={t.copied} />}
              </div>
              {mentions.length > 0 ? (
                <div className="hashtag-list">
                  {mentions.map((mention, idx) => (
                    <span key={idx}>{mention}</span>
                  ))}
                </div>
              ) : (
                <p style={{ color: "var(--text-secondary)", fontSize: "13px" }}>{t.noMentions}</p>
              )}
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
