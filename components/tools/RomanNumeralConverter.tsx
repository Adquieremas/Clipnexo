"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";
import CopyButton from "./CopyButton";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    inputLabel: "Número arábigo o número romano",
    placeholder: "Ej: 1994 o MCMXCIV",
    resultLabel: "Resultado",
    copy: "Copiar",
    copied: "Copiado",
    invalid: "Escribe un número entero entre 1 y 3999, o un número romano válido.",
    previewLabel: "Vista previa",
  },
  en: {
    inputLabel: "Arabic number or Roman numeral",
    placeholder: "E.g.: 1994 or MCMXCIV",
    resultLabel: "Result",
    copy: "Copy",
    copied: "Copied",
    invalid: "Type a whole number between 1 and 3999, or a valid Roman numeral.",
    previewLabel: "Preview",
  },
  pt: {
    inputLabel: "Número arábico ou número romano",
    placeholder: "Ex: 1994 ou MCMXCIV",
    resultLabel: "Resultado",
    copy: "Copiar",
    copied: "Copiado",
    invalid: "Digite um número inteiro entre 1 e 3999, ou um número romano válido.",
    previewLabel: "Visualização",
  },
} as const;

const ROMAN_VALUES: Array<[string, number]> = [
  ["M", 1000], ["CM", 900], ["D", 500], ["CD", 400],
  ["C", 100], ["XC", 90], ["L", 50], ["XL", 40],
  ["X", 10], ["IX", 9], ["V", 5], ["IV", 4], ["I", 1],
];

function toRoman(num: number): string {
  let remaining = num;
  let roman = "";
  for (const [symbol, value] of ROMAN_VALUES) {
    while (remaining >= value) {
      roman += symbol;
      remaining -= value;
    }
  }
  return roman;
}

function fromRoman(roman: string): number | null {
  const upper = roman.toUpperCase();
  if (!/^[MDCLXVI]+$/.test(upper)) return null;

  let index = 0;
  let total = 0;
  for (const [symbol, value] of ROMAN_VALUES) {
    while (upper.startsWith(symbol, index)) {
      total += value;
      index += symbol.length;
    }
  }
  if (index !== upper.length) return null;
  if (toRoman(total) !== upper) return null;
  return total;
}

export default function RomanNumeralConverter({ lang }: Props) {
  const t = COPY[lang];
  const [input, setInput] = useState("1994");

  const result = useMemo(() => {
    const trimmed = input.trim();
    if (!trimmed) return null;

    if (/^\d+$/.test(trimmed)) {
      const num = Number(trimmed);
      if (num < 1 || num > 3999) return null;
      return toRoman(num);
    }

    const num = fromRoman(trimmed);
    if (num === null) return null;
    return String(num);
  }, [input]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.inputLabel}</span>
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder={t.placeholder} />
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {result ? (
          <div className="tool-combined-results">
            <section>
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{result}</h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.resultLabel}</p>
              <CopyButton text={result} label={t.copy} copiedLabel={t.copied} />
            </section>
          </div>
        ) : (
          <div className="tool-empty">
            <strong>{t.invalid}</strong>
          </div>
        )}
      </div>
    </div>
  );
}
