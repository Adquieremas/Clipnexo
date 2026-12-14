"use client";

import { useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type ColorResult = { hex: string; rgb: string; hsl: string };

const COPY = {
  es: {
    howManyLabel: "Cuántos",
    generate: "Generar",
    copyAll: "Copiar todo",
    copy: "Copiar",
    copied: "Copiado",
    resultCount: (n: number) => (n === 1 ? "1 color aleatorio" : `${n} colores aleatorios`),
    footer: "Generado con crypto.getRandomValues en este dispositivo. Nada se guarda ni se transmite.",
    emptyTitle: "Pulsa Generar",
    emptyText: "Elige cuántos colores aleatorios quieres, con HEX, RGB y HSL.",
    previewLabel: "Vista previa",
  },
  en: {
    howManyLabel: "How many",
    generate: "Generate",
    copyAll: "Copy all",
    copy: "Copy",
    copied: "Copied",
    resultCount: (n: number) => (n === 1 ? "1 random color" : `${n} random colors`),
    footer: "Generated with the Web Crypto CSPRNG on this device. Nothing is stored or transmitted.",
    emptyTitle: "Press Generate",
    emptyText: "Choose how many random colors you want, with HEX, RGB and HSL.",
    previewLabel: "Preview",
  },
  pt: {
    howManyLabel: "Quantas",
    generate: "Gerar",
    copyAll: "Copiar tudo",
    copy: "Copiar",
    copied: "Copiado",
    resultCount: (n: number) => (n === 1 ? "1 cor aleatória" : `${n} cores aleatórias`),
    footer: "Gerado com o CSPRNG do Web Crypto neste dispositivo. Nada é armazenado ou transmitido.",
    emptyTitle: "Clique em Gerar",
    emptyText: "Escolha quantas cores aleatórias deseja, com HEX, RGB e HSL.",
    previewLabel: "Visualização",
  },
} as const;

function getCrypto(): Crypto | null {
  if (typeof window === "undefined" || !window.crypto) return null;
  return window.crypto;
}

function secureByte(): number {
  const c = getCrypto();
  if (!c) return 0;
  const array = new Uint8Array(1);
  c.getRandomValues(array);
  return array[0];
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  const delta = max - min;

  if (delta === 0) return [0, 0, Math.round(l * 100)];

  const s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);

  let h: number;
  if (max === rn) h = ((gn - bn) / delta + (gn < bn ? 6 : 0)) * 60;
  else if (max === gn) h = ((bn - rn) / delta + 2) * 60;
  else h = ((rn - gn) / delta + 4) * 60;

  return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
}

function generateColor(): ColorResult {
  const r = secureByte();
  const g = secureByte();
  const b = secureByte();
  const hex = `#${[r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
  const rgb = `rgb(${r}, ${g}, ${b})`;
  const [h, s, l] = rgbToHsl(r, g, b);
  const hsl = `hsl(${h}, ${s}%, ${l}%)`;
  return { hex, rgb, hsl };
}

export default function RandomColorGenerator({ lang }: Props) {
  const t = COPY[lang];
  const [howMany, setHowMany] = useState(8);
  const [result, setResult] = useState<ColorResult[] | null>(null);

  const handleGenerate = () => {
    const count = Math.max(1, Math.min(100, howMany));
    setResult(Array.from({ length: count }, generateColor));
  };

  const copyAllText = result ? result.map((c) => `${c.hex} / ${c.rgb} / ${c.hsl}`).join("\n") : "";

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
      <div className="tool-grid">
        <label className="tool-field">
          <span>{t.howManyLabel}</span>
          <input
            type="number"
            min={1}
            max={100}
            value={howMany}
            onChange={(e) => setHowMany(Math.max(1, Math.min(100, Number(e.target.value) || 1)))}
          />
        </label>
        <button type="button" className="tool-button-secondary" onClick={handleGenerate} style={{ alignSelf: "end" }}>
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
              <p style={{ margin: 0, fontSize: "14px", color: "var(--text-secondary)" }}>{t.resultCount(result.length)}</p>
              <CopyButton text={copyAllText} label={t.copyAll} copiedLabel={t.copied} />
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
                gap: "12px",
                marginTop: "12px",
              }}
            >
              {result.map((c, i) => (
                <div key={i} style={{ border: "1px solid var(--border)", borderRadius: "12px", overflow: "hidden" }}>
                  <div style={{ backgroundColor: c.hex, height: "64px" }} />
                  <div style={{ padding: "10px", display: "grid", gap: "4px" }}>
                    <div className="flex justify-between items-center">
                      <strong style={{ fontFamily: "monospace", fontSize: "14px" }}>{c.hex}</strong>
                      <CopyButton text={c.hex} label={t.copy} copiedLabel={t.copied} className="tool-button-secondary" />
                    </div>
                    <span style={{ fontSize: "12px", color: "var(--text-secondary)", fontFamily: "monospace" }}>{c.rgb}</span>
                    <span style={{ fontSize: "12px", color: "var(--text-secondary)", fontFamily: "monospace" }}>{c.hsl}</span>
                  </div>
                </div>
              ))}
            </div>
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
