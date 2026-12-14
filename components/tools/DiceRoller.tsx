"use client";

import { useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const SIDES_OPTIONS = [4, 6, 8, 10, 12, 20, 100];

const COPY = {
  es: {
    diceLabel: "Dados",
    sidesLabel: "Caras",
    rollPrefix: "Lanzar",
    coinTitle: "Lanzar moneda",
    flip: "Lanzar moneda",
    total: "Total",
    die: (n: number) => `Dado: ${n}`,
    heads: "Cara",
    tails: "Cruz",
    footer: "Todo se genera en tu navegador con crypto.getRandomValues. Nada se sube a ningún servidor.",
    empty: "Lanza los dados o la moneda para ver el resultado.",
    previewLabel: "Vista previa",
  },
  en: {
    diceLabel: "Dice",
    sidesLabel: "Sides",
    rollPrefix: "Roll",
    coinTitle: "Coin flip",
    flip: "Flip a coin",
    total: "Total",
    die: (n: number) => `Die: ${n}`,
    heads: "Heads",
    tails: "Tails",
    footer: "Everything is generated in your browser with crypto.getRandomValues. Nothing is ever uploaded to any server.",
    empty: "Roll the dice or flip a coin to see the result.",
    previewLabel: "Preview",
  },
  pt: {
    diceLabel: "Dados",
    sidesLabel: "Lados",
    rollPrefix: "Lançar",
    coinTitle: "Lançar moeda",
    flip: "Lançar moeda",
    total: "Total",
    die: (n: number) => `Dado: ${n}`,
    heads: "Cara",
    tails: "Coroa",
    footer: "Tudo é gerado no seu navegador com crypto.getRandomValues. Nada é enviado a nenhum servidor.",
    empty: "Lance os dados ou a moeda para ver o resultado.",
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

export default function DiceRoller({ lang }: Props) {
  const t = COPY[lang];
  const [diceCount, setDiceCount] = useState(2);
  const [sides, setSides] = useState(6);
  const [diceResult, setDiceResult] = useState<number[] | null>(null);
  const [coinResult, setCoinResult] = useState<"heads" | "tails" | null>(null);

  const handleRoll = () => {
    const count = Math.max(1, Math.min(20, diceCount));
    const rolls = Array.from({ length: count }, () => secureRandomInt(sides) + 1);
    setDiceResult(rolls);
  };

  const handleFlip = () => {
    setCoinResult(secureRandomInt(2) === 0 ? "heads" : "tails");
  };

  const total = diceResult ? diceResult.reduce((a, b) => a + b, 0) : 0;

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.diceLabel}</span>
            <input
              type="number"
              min={1}
              max={20}
              value={diceCount}
              onChange={(e) => setDiceCount(Math.max(1, Math.min(20, Number(e.target.value) || 1)))}
            />
          </label>
          <label className="tool-field">
            <span>{t.sidesLabel}</span>
            <select value={sides} onChange={(e) => setSides(Number(e.target.value))}>
              {SIDES_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  d{s}
                </option>
              ))}
            </select>
          </label>
          <button type="button" className="tool-button-secondary" onClick={handleRoll} style={{ alignSelf: "end" }}>
            {t.rollPrefix} {diceCount}d{sides}
          </button>
        </div>

        <div className="tool-grid" style={{ marginTop: "24px" }}>
          <button type="button" className="tool-button-secondary" onClick={handleFlip}>
            {t.flip}
          </button>
        </div>

        <p style={{ margin: "16px 0 0", fontSize: "12px", color: "var(--text-secondary)" }}>{t.footer}</p>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {diceResult && (
          <div className="tool-combined-results">
            <section>
              <div className="flex items-center gap-2" style={{ flexWrap: "wrap" }}>
                {diceResult.map((value, i) => (
                  <span
                    key={i}
                    aria-label={t.die(value)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      minWidth: "44px",
                      height: "44px",
                      borderRadius: "10px",
                      border: "1px solid var(--border)",
                      fontWeight: 800,
                      fontSize: "18px",
                    }}
                  >
                    {value}
                  </span>
                ))}
              </div>
              <p style={{ margin: "12px 0 0", fontWeight: 800, fontSize: "18px" }}>
                {t.total}: {total}
              </p>
            </section>
          </div>
        )}

        {coinResult && (
          <div className="tool-combined-results">
            <section>
              <h3 className="m-0 text-2xl font-bold text-gray-800">
                {coinResult === "heads" ? t.heads : t.tails}
              </h3>
            </section>
          </div>
        )}

        {!diceResult && !coinResult && (
          <div className="tool-empty">
            <p>{t.empty}</p>
          </div>
        )}
      </div>
    </div>
  );
}
