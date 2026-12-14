"use client";

import { useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const strings = {
  es: {
    label: "Palabra clave o nicho",
    placeholder: "Ejemplo: fitness, cocina, gaming...",
    generate: "Generar nombres",
    result: "Nombres sugeridos",
    copy: "Copiar",
    copied: "Copiado",
    noKeyword: "Ingresa una palabra clave para generar nombres.",
    previewLabel: "Vista previa",
  },
  en: {
    label: "Keyword or niche",
    placeholder: "Example: fitness, cooking, gaming...",
    generate: "Generate names",
    result: "Suggested names",
    copy: "Copy",
    copied: "Copied",
    noKeyword: "Enter a keyword to generate names.",
    previewLabel: "Preview",
  },
  pt: {
    label: "Palavra-chave ou nicho",
    placeholder: "Exemplo: fitness, culinária, games...",
    generate: "Gerar nomes",
    result: "Nomes sugeridos",
    copy: "Copiar",
    copied: "Copiado",
    noKeyword: "Insira uma palavra-chave para gerar nomes.",
    previewLabel: "Visualização",
  },
} as const;

function capitalize(word: string): string {
  if (!word) return word;
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function generateNames(keyword: string, lang: SupportedLang): string[] {
  const k = capitalize(keyword.trim());

  const templates: Record<SupportedLang, string[]> = {
    es: [
      "{k} Oficial",
      "{k}Pro",
      "{k} Hub",
      "Mundo {k}",
      "{k} Diario",
      "Soy {k}",
      "{k} Studio",
      "{k}Life",
      "{k} Creativo",
      "La Casa del {k}",
      "{k}X",
      "{k} Plus",
      "{k} Vibes",
      "Todo Sobre {k}",
      "{k} 360",
    ],
    en: [
      "{k} Official",
      "{k}Pro",
      "{k} Hub",
      "{k} World",
      "Daily {k}",
      "I Am {k}",
      "{k} Studio",
      "{k}Life",
      "Creative {k}",
      "The {k} House",
      "{k}X",
      "{k} Plus",
      "{k} Vibes",
      "All About {k}",
      "{k} 360",
    ],
    pt: [
      "{k} Oficial",
      "{k}Pro",
      "{k} Hub",
      "Mundo {k}",
      "{k} Diário",
      "Sou {k}",
      "{k} Studio",
      "{k}Life",
      "{k} Criativo",
      "A Casa do {k}",
      "{k}X",
      "{k} Plus",
      "{k} Vibes",
      "Tudo Sobre {k}",
      "{k} 360",
    ],
  };

  return templates[lang].map((tmpl) => tmpl.replace(/\{k\}/g, k));
}

export default function BrandNameGenerator({ lang }: Props) {
  const t = strings[lang];
  const [keyword, setKeyword] = useState("");
  const [names, setNames] = useState<string[]>([]);
  const [error, setError] = useState("");

  const handleGenerate = () => {
    if (!keyword.trim()) {
      setError(t.noKeyword);
      setNames([]);
      return;
    }
    setError("");
    setNames(generateNames(keyword, lang));
  };

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.label}</span>
            <input
              type="text"
              value={keyword}
              onChange={(e) => {
                setKeyword(e.target.value);
                if (error) setError("");
              }}
              placeholder={t.placeholder}
            />
          </label>
        </div>

        <div className="tool-actions">
          <button type="button" className="tool-button" onClick={handleGenerate}>
            {t.generate}
          </button>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {error ? (
          <div className="tool-empty">
            <p>{error}</p>
          </div>
        ) : names.length > 0 ? (
          <div className="tool-combined-results">
            <section>
              <div className="flex justify-between items-center mb-2">
                <h3 className="m-0 text-xl font-bold text-gray-800">{t.result}</h3>
                <CopyButton text={names.join("\n")} label={t.copy} copiedLabel={t.copied} />
              </div>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
                {names.map((name, idx) => (
                  <li
                    key={idx}
                    style={{
                      padding: "10px 14px",
                      borderRadius: "8px",
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      fontSize: "15px",
                    }}
                  >
                    {name}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        ) : (
          <div className="tool-empty">
            <strong>{t.noKeyword}</strong>
          </div>
        )}
      </div>
    </div>
  );
}
