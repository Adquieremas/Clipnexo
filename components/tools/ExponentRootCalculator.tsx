"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Mode = "power" | "root";

const COPY = {
  es: {
    modeLabel: "Modo",
    modePower: "Potencia (base^exponente)",
    modeRoot: "Raíz n-ésima",
    baseLabel: "Base",
    exponentLabel: "Exponente",
    numberLabel: "Número",
    rootIndexLabel: "Índice de la raíz",
    resultLabel: "Resultado",
    invalidPower: "La base y el exponente deben ser números válidos.",
    invalidRoot: "El índice de la raíz no puede ser 0, y las raíces de índice par solo existen para números no negativos.",
    previewLabel: "Vista previa",
  },
  en: {
    modeLabel: "Mode",
    modePower: "Power (base^exponent)",
    modeRoot: "Nth root",
    baseLabel: "Base",
    exponentLabel: "Exponent",
    numberLabel: "Number",
    rootIndexLabel: "Root index",
    resultLabel: "Result",
    invalidPower: "The base and exponent must be valid numbers.",
    invalidRoot: "The root index can't be 0, and even-indexed roots only exist for non-negative numbers.",
    previewLabel: "Preview",
  },
  pt: {
    modeLabel: "Modo",
    modePower: "Potência (base^expoente)",
    modeRoot: "Raiz n-ésima",
    baseLabel: "Base",
    exponentLabel: "Expoente",
    numberLabel: "Número",
    rootIndexLabel: "Índice da raiz",
    resultLabel: "Resultado",
    invalidPower: "A base e o expoente devem ser números válidos.",
    invalidRoot: "O índice da raiz não pode ser 0, e raízes de índice par só existem para números não negativos.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 1_000_000) / 1_000_000).toString();
}

export default function ExponentRootCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [mode, setMode] = useState<Mode>("power");
  const [base, setBase] = useState("2");
  const [exponent, setExponent] = useState("10");
  const [number, setNumber] = useState("27");
  const [rootIndex, setRootIndex] = useState("3");

  const result = useMemo(() => {
    if (mode === "power") {
      const b = Number(base);
      const e = Number(exponent);
      if (!Number.isFinite(b) || !Number.isFinite(e)) return null;
      const value = Math.pow(b, e);
      if (!Number.isFinite(value)) return null;
      return value;
    }

    const n = Number(number);
    const idx = Number(rootIndex);
    if (!Number.isFinite(n) || !Number.isFinite(idx) || idx === 0) return null;
    if (n < 0 && idx % 2 === 0) return null;

    const sign = n < 0 ? -1 : 1;
    const value = sign * Math.pow(Math.abs(n), 1 / idx);
    if (!Number.isFinite(value)) return null;
    return value;
  }, [mode, base, exponent, number, rootIndex]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.modeLabel}</span>
            <select value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
              <option value="power">{t.modePower}</option>
              <option value="root">{t.modeRoot}</option>
            </select>
          </label>

          {mode === "power" ? (
            <>
              <label className="tool-field">
                <span>{t.baseLabel}</span>
                <input type="number" value={base} onChange={(e) => setBase(e.target.value)} />
              </label>
              <label className="tool-field">
                <span>{t.exponentLabel}</span>
                <input type="number" value={exponent} onChange={(e) => setExponent(e.target.value)} />
              </label>
            </>
          ) : (
            <>
              <label className="tool-field">
                <span>{t.numberLabel}</span>
                <input type="number" value={number} onChange={(e) => setNumber(e.target.value)} />
              </label>
              <label className="tool-field">
                <span>{t.rootIndexLabel}</span>
                <input type="number" value={rootIndex} onChange={(e) => setRootIndex(e.target.value)} />
              </label>
            </>
          )}
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {result !== null ? (
          <div className="tool-combined-results">
            <section>
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmt(result)}</h3>
              <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>{t.resultLabel}</p>
            </section>
          </div>
        ) : (
          <div className="tool-empty">
            <strong>{mode === "power" ? t.invalidPower : t.invalidRoot}</strong>
          </div>
        )}
      </div>
    </div>
  );
}
