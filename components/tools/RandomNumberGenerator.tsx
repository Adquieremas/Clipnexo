"use client";

import { useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    minLabel: "Mínimo",
    maxLabel: "Máximo",
    howManyLabel: "Cuántos",
    decimalsLabel: "Decimales",
    noDuplicatesLabel: "Sin duplicados",
    sortLabel: "Ordenar",
    generate: "Generar",
    copy: "Copiar",
    copied: "Copiado",
    resultCount: (n: number) => (n === 1 ? "1 número" : `${n} números`),
    footer: "Generado con crypto.getRandomValues en este dispositivo. Nada se guarda ni se transmite.",
    emptyTitle: "Pulsa Generar",
    emptyText: "Elige un rango, cuántos números quieres y si deben ser únicos u ordenados.",
    previewLabel: "Vista previa",
  },
  en: {
    minLabel: "Min",
    maxLabel: "Max",
    howManyLabel: "How many",
    decimalsLabel: "Decimals",
    noDuplicatesLabel: "No duplicates",
    sortLabel: "Sort",
    generate: "Generate",
    copy: "Copy",
    copied: "Copied",
    resultCount: (n: number) => (n === 1 ? "1 number" : `${n} numbers`),
    footer: "Generated with the Web Crypto CSPRNG on this device. Nothing is stored or transmitted.",
    emptyTitle: "Press Generate",
    emptyText: "Choose a range, how many numbers you want, and whether they should be unique or sorted.",
    previewLabel: "Preview",
  },
  pt: {
    minLabel: "Mínimo",
    maxLabel: "Máximo",
    howManyLabel: "Quantos",
    decimalsLabel: "Decimais",
    noDuplicatesLabel: "Sem duplicados",
    sortLabel: "Ordenar",
    generate: "Gerar",
    copy: "Copiar",
    copied: "Copiado",
    resultCount: (n: number) => (n === 1 ? "1 número" : `${n} números`),
    footer: "Gerado com o CSPRNG do Web Crypto neste dispositivo. Nada é armazenado ou transmitido.",
    emptyTitle: "Clique em Gerar",
    emptyText: "Escolha um intervalo, quantos números deseja e se devem ser únicos ou ordenados.",
    previewLabel: "Visualização",
  },
} as const;

function getCrypto(): Crypto | null {
  if (typeof window === "undefined" || !window.crypto) return null;
  return window.crypto;
}

function secureRandomInt(maxExclusive: number): number {
  const c = getCrypto();
  if (!c || maxExclusive <= 0) return 0;
  const array = new Uint32Array(1);
  const limit = Math.floor(0xffffffff / maxExclusive) * maxExclusive;
  let x: number;
  do {
    c.getRandomValues(array);
    x = array[0];
  } while (x >= limit);
  return x % maxExclusive;
}

function secureRandomFloat(): number {
  const c = getCrypto();
  if (!c) return 0;
  const array = new Uint32Array(1);
  c.getRandomValues(array);
  return array[0] / 0x100000000;
}

function generateNumbers(min: number, max: number, howMany: number, decimals: number, noDuplicates: boolean): number[] {
  const lo = Math.min(min, max);
  const hi = Math.max(min, max);
  const count = Math.max(1, Math.min(howMany, 10000));

  if (decimals <= 0) {
    const rangeSize = hi - lo + 1;
    if (noDuplicates) {
      const n = Math.min(count, rangeSize);
      const pool = Array.from({ length: rangeSize }, (_, i) => lo + i);
      const picked: number[] = [];
      for (let i = pool.length - 1; i >= 0 && picked.length < n; i--) {
        const j = secureRandomInt(i + 1);
        picked.push(pool[j]);
        pool[j] = pool[i];
      }
      return picked;
    }
    return Array.from({ length: count }, () => lo + secureRandomInt(rangeSize));
  }

  const factor = Math.pow(10, decimals);
  const values = Array.from({ length: count }, () => {
    const raw = lo + secureRandomFloat() * (hi - lo);
    return Math.round(raw * factor) / factor;
  });
  return values;
}

export default function RandomNumberGenerator({ lang }: Props) {
  const t = COPY[lang];
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [howMany, setHowMany] = useState(1);
  const [decimals, setDecimals] = useState(0);
  const [noDuplicates, setNoDuplicates] = useState(false);
  const [sort, setSort] = useState(false);
  const [result, setResult] = useState<number[] | null>(null);

  const handleGenerate = () => {
    let numbers = generateNumbers(min, max, howMany, decimals, noDuplicates);
    if (sort) numbers = [...numbers].sort((a, b) => a - b);
    setResult(numbers);
  };

  const resultText = result ? result.join(", ") : "";

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
      <div className="tool-grid">
        <label className="tool-field">
          <span>{t.minLabel}</span>
          <input type="number" value={min} onChange={(e) => setMin(Number(e.target.value) || 0)} />
        </label>
        <label className="tool-field">
          <span>{t.maxLabel}</span>
          <input type="number" value={max} onChange={(e) => setMax(Number(e.target.value) || 0)} />
        </label>
        <label className="tool-field">
          <span>{t.howManyLabel}</span>
          <input
            type="number"
            min={1}
            max={10000}
            value={howMany}
            onChange={(e) => setHowMany(Math.max(1, Math.min(10000, Number(e.target.value) || 1)))}
          />
        </label>
        <label className="tool-field">
          <span>{t.decimalsLabel}</span>
          <input
            type="number"
            min={0}
            max={10}
            value={decimals}
            onChange={(e) => setDecimals(Math.max(0, Math.min(10, Number(e.target.value) || 0)))}
          />
        </label>
        <label className="tool-field tool-checkbox-field">
          <input type="checkbox" checked={noDuplicates} onChange={(e) => setNoDuplicates(e.target.checked)} />
          <span>{t.noDuplicatesLabel}</span>
        </label>
        <label className="tool-field tool-checkbox-field">
          <input type="checkbox" checked={sort} onChange={(e) => setSort(e.target.checked)} />
          <span>{t.sortLabel}</span>
        </label>
        <button type="button" className="tool-button-secondary" onClick={handleGenerate}>
          {t.generate}
        </button>
      </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
      {result && result.length > 0 ? (
        <div className="tool-combined-results">
          <section>
            <div className="flex justify-between items-center mb-2">
              <h3 className="m-0 text-xl font-bold text-gray-800" style={{ fontFamily: "monospace", wordBreak: "break-word" }}>
                {resultText}
              </h3>
              <CopyButton text={resultText} label={t.copy} copiedLabel={t.copied} />
            </div>
            <p style={{ margin: "0 0 0", fontSize: "14px", color: "var(--text-secondary)" }}>
              {t.resultCount(result.length)}
            </p>
            <p style={{ margin: "16px 0 0", fontSize: "12px", color: "var(--text-secondary)" }}>{t.footer}</p>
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
