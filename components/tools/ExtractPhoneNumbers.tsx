"use client";

import { useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    label: "Pega el texto donde buscar",
    placeholder: "Pega aquí comentarios, una bio o cualquier texto del que quieras extraer números de teléfono...",
    extract: "Extraer números de teléfono",
    clear: "Limpiar",
    resultsHeading: "Números encontrados",
    copy: "Copiar",
    copied: "Copiado",
    noResults: "No se encontraron números de teléfono en este texto.",
    emptyTitle: "Los resultados aparecerán aquí",
    emptyText: "Pega un texto para extraer automáticamente todos los números de teléfono que contenga.",
    previewLabel: "Vista previa",
  },
  en: {
    label: "Paste the text to search",
    placeholder: "Paste comments, a bio or any text you want to extract phone numbers from...",
    extract: "Extract phone numbers",
    clear: "Clear",
    resultsHeading: "Numbers found",
    copy: "Copy",
    copied: "Copied",
    noResults: "No phone numbers were found in this text.",
    emptyTitle: "Results will appear here",
    emptyText: "Paste a text to automatically extract every phone number it contains.",
    previewLabel: "Preview",
  },
  pt: {
    label: "Cole o texto onde buscar",
    placeholder: "Cole comentários, uma bio ou qualquer texto do qual deseja extrair números de telefone...",
    extract: "Extrair números de telefone",
    clear: "Limpar",
    resultsHeading: "Números encontrados",
    copy: "Copiar",
    copied: "Copiado",
    noResults: "Nenhum número de telefone foi encontrado neste texto.",
    emptyTitle: "Os resultados aparecerão aqui",
    emptyText: "Cole um texto para extrair automaticamente todos os números de telefone que ele contém.",
    previewLabel: "Visualização",
  },
} as const;

const PHONE_REGEX = /(?<!\d)(?:\+?\d[\d\s().-]{5,}\d)(?!\d)/g;

function extractPhoneNumbers(text: string): string[] {
  const matches = text.match(PHONE_REGEX) || [];
  const cleaned = matches
    .map((m) => m.trim())
    .filter((m) => {
      const digits = m.replace(/\D/g, "");
      return digits.length >= 7 && digits.length <= 15;
    });
  return [...new Set(cleaned)];
}

export default function ExtractPhoneNumbers({ lang }: Props) {
  const t = COPY[lang];
  const [text, setText] = useState("");
  const [numbers, setNumbers] = useState<string[] | null>(null);

  const handleExtract = () => {
    if (!text.trim()) return;
    setNumbers(extractPhoneNumbers(text));
  };

  const handleClear = () => {
    setText("");
    setNumbers(null);
  };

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
        {numbers !== null ? (
          <div className="tool-combined-results">
            <section>
              <div className="flex justify-between items-center mb-2">
                <h3 className="m-0 text-xl font-bold text-gray-800">{t.resultsHeading}</h3>
                {numbers.length > 0 && <CopyButton text={numbers.join("\n")} label={t.copy} copiedLabel={t.copied} />}
              </div>
              {numbers.length > 0 ? (
                <div className="hashtag-list">
                  {numbers.map((number, idx) => (
                    <span key={idx}>{number}</span>
                  ))}
                </div>
              ) : (
                <p style={{ color: "var(--text-secondary)", fontSize: "13px" }}>{t.noResults}</p>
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
