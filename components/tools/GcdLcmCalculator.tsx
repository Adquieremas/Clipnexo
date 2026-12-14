"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    numbersLabel: "Números (separados por comas)",
    placeholder: "Ej: 12, 18, 24",
    gcdLabel: "MCD (máximo común divisor)",
    lcmLabel: "MCM (mínimo común múltiplo)",
    numbersUsed: "Números usados",
    invalid: "Escribe al menos dos números enteros positivos separados por comas.",
    previewLabel: "Vista previa",
  },
  en: {
    numbersLabel: "Numbers (comma-separated)",
    placeholder: "E.g.: 12, 18, 24",
    gcdLabel: "GCD (greatest common divisor)",
    lcmLabel: "LCM (least common multiple)",
    numbersUsed: "Numbers used",
    invalid: "Type at least two positive whole numbers separated by commas.",
    previewLabel: "Preview",
  },
  pt: {
    numbersLabel: "Números (separados por vírgulas)",
    placeholder: "Ex: 12, 18, 24",
    gcdLabel: "MDC (máximo divisor comum)",
    lcmLabel: "MMC (mínimo múltiplo comum)",
    numbersUsed: "Números usados",
    invalid: "Digite ao menos dois números inteiros positivos separados por vírgulas.",
    previewLabel: "Visualização",
  },
} as const;

function gcdTwo(a: number, b: number): number {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

function lcmTwo(a: number, b: number): number {
  return (a * b) / gcdTwo(a, b);
}

export default function GcdLcmCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [input, setInput] = useState("12, 18, 24");

  const result = useMemo(() => {
    const numbers = input
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
      .map(Number);

    if (numbers.length < 2) return null;
    if (!numbers.every((n) => Number.isFinite(n) && Number.isInteger(n) && n > 0)) return null;

    const gcdResult = numbers.reduce((acc, n) => gcdTwo(acc, n));
    const lcmResult = numbers.reduce((acc, n) => lcmTwo(acc, n));

    return { numbers, gcdResult, lcmResult };
  }, [input]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.numbersLabel}</span>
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
              <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>
                {t.numbersUsed}: {result.numbers.join(", ")}
              </p>
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800" style={{ marginTop: "10px" }}>
                {result.gcdResult}
              </h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.gcdLabel}</p>
              <p style={{ margin: 0 }}>
                <strong>{t.lcmLabel}:</strong> {result.lcmResult.toLocaleString()}
              </p>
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
