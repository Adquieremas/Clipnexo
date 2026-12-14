"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Base = "10" | "2" | "e" | "custom";

const COPY = {
  es: {
    numberLabel: "Número (argumento)",
    baseLabel: "Base",
    customBaseLabel: "Base personalizada",
    resultLabel: "Resultado",
    base10: "Base 10 (log)",
    base2: "Base 2 (log₂)",
    baseE: "Natural (ln)",
    baseCustom: "Personalizada",
    invalid: "El número debe ser positivo y la base debe ser positiva y distinta de 1.",
    previewLabel: "Vista previa",
  },
  en: {
    numberLabel: "Number (argument)",
    baseLabel: "Base",
    customBaseLabel: "Custom base",
    resultLabel: "Result",
    base10: "Base 10 (log)",
    base2: "Base 2 (log₂)",
    baseE: "Natural (ln)",
    baseCustom: "Custom",
    invalid: "The number must be positive, and the base must be positive and not equal to 1.",
    previewLabel: "Preview",
  },
  pt: {
    numberLabel: "Número (argumento)",
    baseLabel: "Base",
    customBaseLabel: "Base personalizada",
    resultLabel: "Resultado",
    base10: "Base 10 (log)",
    base2: "Base 2 (log₂)",
    baseE: "Natural (ln)",
    baseCustom: "Personalizada",
    invalid: "O número deve ser positivo, e a base deve ser positiva e diferente de 1.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 1_000_000) / 1_000_000).toString();
}

export default function LogarithmCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [value, setValue] = useState("100");
  const [base, setBase] = useState<Base>("10");
  const [customBase, setCustomBase] = useState("3");

  const result = useMemo(() => {
    const x = Number(value);
    if (!Number.isFinite(x) || x <= 0) return null;

    let baseValue: number;
    if (base === "10") baseValue = 10;
    else if (base === "2") baseValue = 2;
    else if (base === "e") baseValue = Math.E;
    else baseValue = Number(customBase);

    if (!Number.isFinite(baseValue) || baseValue <= 0 || baseValue === 1) return null;

    const result = Math.log(x) / Math.log(baseValue);
    return { result, baseValue };
  }, [value, base, customBase]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.numberLabel}</span>
            <input type="number" value={value} onChange={(e) => setValue(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.baseLabel}</span>
            <select value={base} onChange={(e) => setBase(e.target.value as Base)}>
              <option value="10">{t.base10}</option>
              <option value="2">{t.base2}</option>
              <option value="e">{t.baseE}</option>
              <option value="custom">{t.baseCustom}</option>
            </select>
          </label>
          {base === "custom" && (
            <label className="tool-field">
              <span>{t.customBaseLabel}</span>
              <input type="number" value={customBase} onChange={(e) => setCustomBase(e.target.value)} />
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
            <section>
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmt(result.result)}</h3>
              <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>{t.resultLabel}</p>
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
