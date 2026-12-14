"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Harmony = "shades" | "complementary" | "analogous" | "triadic";

const strings = {
  es: {
    baseLabel: "Color base",
    harmonyLabel: "Tipo de armonía",
    harmonyOptions: { shades: "Tonos y sombras", complementary: "Complementaria", analogous: "Análoga", triadic: "Triádica" },
    randomize: "Color aleatorio",
    copy: "Copiar",
    copied: "¡Copiado!",
    previewLabel: "Vista previa",
  },
  en: {
    baseLabel: "Base color",
    harmonyLabel: "Harmony type",
    harmonyOptions: { shades: "Shades & tints", complementary: "Complementary", analogous: "Analogous", triadic: "Triadic" },
    randomize: "Random color",
    copy: "Copy",
    copied: "Copied!",
    previewLabel: "Preview",
  },
  pt: {
    baseLabel: "Cor base",
    harmonyLabel: "Tipo de harmonia",
    harmonyOptions: { shades: "Tons e sombras", complementary: "Complementar", analogous: "Análoga", triadic: "Tríade" },
    randomize: "Cor aleatória",
    copy: "Copiar",
    copied: "Copiado!",
    previewLabel: "Visualização",
  },
} as const;

function hexToHsl(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  const l = (max + min) / 2;
  const d = max - min;
  let s = 0;
  if (d !== 0) {
    s = d / (1 - Math.abs(2 * l - 1));
    switch (max) {
      case r:
        h = ((g - b) / d) % 6;
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
    }
    h *= 60;
    if (h < 0) h += 360;
  }
  return [h, s * 100, l * 100];
}

function hslToHex(h: number, s: number, l: number): string {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.min(100, Math.max(0, s)) / 100;
  const light = Math.min(100, Math.max(0, l)) / 100;
  const c = (1 - Math.abs(2 * light - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = light - c / 2;
  let [r, g, b] = [0, 0, 0];
  if (hue < 60) [r, g, b] = [c, x, 0];
  else if (hue < 120) [r, g, b] = [x, c, 0];
  else if (hue < 180) [r, g, b] = [0, c, x];
  else if (hue < 240) [r, g, b] = [0, x, c];
  else if (hue < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const toHex = (v: number) => Math.round((v + m) * 255).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function buildPalette(baseHex: string, harmony: Harmony): string[] {
  const [h, s, l] = hexToHsl(baseHex);
  if (harmony === "shades") {
    return [20, 35, 50, 65, 80].map((lightness) => hslToHex(h, s, lightness));
  }
  if (harmony === "complementary") {
    const comp = h + 180;
    return [
      hslToHex(h, s, Math.max(20, l - 20)),
      hslToHex(h, s, l),
      hslToHex(h, s, Math.min(85, l + 20)),
      hslToHex(comp, s, l),
      hslToHex(comp, s, Math.max(20, l - 20)),
    ];
  }
  if (harmony === "analogous") {
    return [-30, -15, 0, 15, 30].map((offset) => hslToHex(h + offset, s, l));
  }
  // triadic
  return [h, h, h + 120, h + 120, h + 240].map((hue, i) => hslToHex(hue, s, i % 2 === 0 ? l : Math.max(20, l - 20)));
}

export default function ColorPaletteGenerator({ lang }: Props) {
  const t = strings[lang];
  const [baseHex, setBaseHex] = useState("#8b5cf6");
  const [harmony, setHarmony] = useState<Harmony>("complementary");
  const [copiedHex, setCopiedHex] = useState("");

  const palette = useMemo(() => buildPalette(baseHex, harmony), [baseHex, harmony]);

  const handleCopy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(""), 1500);
    } catch {
      // clipboard unavailable; nothing more we can do silently
    }
  };

  const handleRandomize = () => {
    const randomHex = hslToHex(Math.floor(Math.random() * 360), 55 + Math.random() * 30, 45 + Math.random() * 15);
    setBaseHex(randomHex);
  };

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
          <label className="tool-field">
            <span>{t.baseLabel}</span>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <input
                type="color"
                value={baseHex}
                onChange={(e) => setBaseHex(e.target.value)}
                style={{ width: "44px", height: "40px", padding: "2px", border: "1px solid var(--border)", borderRadius: "8px", background: "var(--surface)", cursor: "pointer" }}
                aria-label={t.baseLabel}
              />
              <input
                type="text"
                value={baseHex}
                onChange={(e) => {
                  const v = e.target.value;
                  if (/^#[0-9a-fA-F]{0,6}$/.test(v)) setBaseHex(v);
                }}
                style={{ flex: 1 }}
              />
            </div>
          </label>

          <label className="tool-field">
            <span>{t.harmonyLabel}</span>
            <select value={harmony} onChange={(e) => setHarmony(e.target.value as Harmony)}>
              {Object.entries(t.harmonyOptions).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="tool-actions">
          <button type="button" className="tool-button-secondary" onClick={handleRandomize}>
            {t.randomize}
          </button>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))", gap: "10px" }}>
          {palette.map((hex, i) => (
            <button
              key={`${hex}-${i}`}
              type="button"
              onClick={() => handleCopy(hex)}
              style={{
                display: "flex",
                flexDirection: "column",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                overflow: "hidden",
                cursor: "pointer",
                padding: 0,
                background: "var(--surface)",
              }}
            >
              <span style={{ display: "block", height: "72px", background: hex }} />
              <span style={{ padding: "8px", fontSize: "12.5px", fontWeight: 700, color: "var(--text-primary)", fontFamily: "monospace" }}>
                {copiedHex === hex ? t.copied : hex.toUpperCase()}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
