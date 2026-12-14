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
    placeholder: "Pega aquí comentarios, una bio o cualquier texto del que quieras extraer correos y enlaces...",
    extract: "Extraer emails y URLs",
    clear: "Limpiar",
    emailsHeading: "Correos encontrados",
    urlsHeading: "Enlaces encontrados",
    copy: "Copiar",
    copied: "Copiado",
    noEmails: "No se encontraron correos en este texto.",
    noUrls: "No se encontraron enlaces en este texto.",
    emptyTitle: "Los resultados aparecerán aquí",
    emptyText: "Pega un texto para extraer automáticamente todos los correos y enlaces que contenga.",
    previewLabel: "Vista previa",
  },
  en: {
    label: "Paste the text to search",
    placeholder: "Paste comments, a bio or any text you want to extract emails and links from...",
    extract: "Extract emails and URLs",
    clear: "Clear",
    emailsHeading: "Emails found",
    urlsHeading: "Links found",
    copy: "Copy",
    copied: "Copied",
    noEmails: "No emails were found in this text.",
    noUrls: "No links were found in this text.",
    emptyTitle: "Results will appear here",
    emptyText: "Paste a text to automatically extract every email and link it contains.",
    previewLabel: "Preview",
  },
  pt: {
    label: "Cole o texto onde buscar",
    placeholder: "Cole comentários, uma bio ou qualquer texto do qual deseja extrair emails e links...",
    extract: "Extrair emails e URLs",
    clear: "Limpar",
    emailsHeading: "Emails encontrados",
    urlsHeading: "Links encontrados",
    copy: "Copiar",
    copied: "Copiado",
    noEmails: "Nenhum email foi encontrado neste texto.",
    noUrls: "Nenhum link foi encontrado neste texto.",
    emptyTitle: "Os resultados aparecerão aqui",
    emptyText: "Cole um texto para extrair automaticamente todos os emails e links que ele contém.",
    previewLabel: "Visualização",
  },
} as const;

const EMAIL_REGEX = /[a-zA-Z0-9][a-zA-Z0-9._%+-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
const URL_REGEX =
  /(?:https?:\/\/[^\s<>"']+|www\.[^\s<>"']+|\b[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.(?:com|net|org|io|co|dev|app|me|info|biz|tv|gg|xyz|online|store|shop|es|mx|ar|cl|pe|pt|br|co\.uk|com\.br|com\.mx)(?:\/[^\s<>"']*)?)/gi;

function cleanMatch(match: string): string {
  return match.replace(/[),.!?;:'"]+$/, "");
}

function extractUnique(text: string, regex: RegExp): string[] {
  const matches = text.match(regex) || [];
  const cleaned = matches.map(cleanMatch).filter(Boolean);
  return [...new Set(cleaned)];
}

export default function EmailUrlExtractor({ lang }: Props) {
  const t = copy[lang];
  const [text, setText] = useState("");
  const [emails, setEmails] = useState<string[] | null>(null);
  const [urls, setUrls] = useState<string[] | null>(null);

  const handleExtract = () => {
    if (!text.trim()) return;
    const foundEmails = extractUnique(text, EMAIL_REGEX);
    // Remove emails first so their domains aren't also picked up as bare URLs.
    const textWithoutEmails = text.replace(EMAIL_REGEX, " ");
    const foundUrls = extractUnique(textWithoutEmails, URL_REGEX);
    setEmails(foundEmails);
    setUrls(foundUrls);
  };

  const handleClear = () => {
    setText("");
    setEmails(null);
    setUrls(null);
  };

  const hasResults = emails !== null && urls !== null;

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
                <h3 className="m-0 text-xl font-bold text-gray-800">{t.emailsHeading}</h3>
                {emails.length > 0 && <CopyButton text={emails.join("\n")} label={t.copy} copiedLabel={t.copied} />}
              </div>
              {emails.length > 0 ? (
                <div className="hashtag-list">
                  {emails.map((email, idx) => (
                    <span key={idx}>{email}</span>
                  ))}
                </div>
              ) : (
                <p style={{ color: "var(--text-secondary)", fontSize: "13px" }}>{t.noEmails}</p>
              )}
            </section>

            <section>
              <div className="flex justify-between items-center mb-2">
                <h3 className="m-0 text-xl font-bold text-gray-800">{t.urlsHeading}</h3>
                {urls.length > 0 && <CopyButton text={urls.join("\n")} label={t.copy} copiedLabel={t.copied} />}
              </div>
              {urls.length > 0 ? (
                <div className="hashtag-list">
                  {urls.map((url, idx) => (
                    <span key={idx}>{url}</span>
                  ))}
                </div>
              ) : (
                <p style={{ color: "var(--text-secondary)", fontSize: "13px" }}>{t.noUrls}</p>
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
