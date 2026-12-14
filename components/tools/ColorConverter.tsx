"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";
import CopyButton from "./CopyButton";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    inputLabel: "Color (HEX, RGB o HSL)",
    placeholder: "Ej: #3B82F6, rgb(59, 130, 246) o hsl(217, 91%, 60%)",
    pickerLabel: "Selector visual",
    hexLabel: "HEX",
    rgbLabel: "RGB",
    hslLabel: "HSL",
    copy: "Copiar",
    copied: "Copiado",
    invalid: "Escribe un color válido en formato HEX (#rrggbb), RGB o HSL.",
    previewLabel: "Vista previa",
  },
  en: {
    inputLabel: "Color (HEX, RGB or HSL)",
    placeholder: "E.g.: #3B82F6, rgb(59, 130, 246) or hsl(217, 91%, 60%)",
    pickerLabel: "Visual picker",
    hexLabel: "HEX",
    rgbLabel: "RGB",
    hslLabel: "HSL",
    copy: "Copy",
    copied: "Copied",
    invalid: "Type a valid color in HEX (#rrggbb), RGB or HSL format.",
    previewLabel: "Preview",
  },
  pt: {
    inputLabel: "Cor (HEX, RGB ou HSL)",
    placeholder: "Ex: #3B82F6, rgb(59, 130, 246) ou hsl(217, 91%, 60%)",
    pickerLabel: "Seletor visual",
    hexLabel: "HEX",
    rgbLabel: "RGB",
    hslLabel: "HSL",
    copy: "Copiar",
    copied: "Copiado",
    invalid: "Digite uma cor válida no formato HEX (#rrggbb), RGB ou HSL.",
    previewLabel: "Visualização",
  },
} as const;

type Rgb = { r: number; g: number; b: number };

function parseColor(input: string): Rgb | null {
  const s = input.trim();

  const hexMatch = s.match(/^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
  if (hexMatch) {
    let hex = hexMatch[1];
    if (hex.length === 3) {
      hex = hex.split("").map((c) => c + c).join("");
    }
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return { r, g, b };
  }

  const rgbMatch = s.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (rgbMatch) {
    const r = Number(rgbMatch[1]);
    const g = Number(rgbMatch[2]);
    const b = Number(rgbMatch[3]);
    if ([r, g, b].every((v) => v >= 0 && v <= 255)) return { r, g, b };
  }

  const hslMatch = s.match(/hsla?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)%\s*,\s*(\d+(?:\.\d+)?)%/i);
  if (hslMatch) {
    const h = Number(hslMatch[1]);
    const satPct = Number(hslMatch[2]);
    const lightPct = Number(hslMatch[3]);
    if (h >= 0 && h <= 360 && satPct >= 0 && satPct <= 100 && lightPct >= 0 && lightPct <= 100) {
      return hslToRgb(h, satPct / 100, lightPct / 100);
    }
  }

  return null;
}

function hslToRgb(h: number, s: number, l: number): Rgb {
  if (s === 0) {
    const v = Math.round(l * 255);
    return { r: v, g: v, b: v };
  }
  const hue2rgb = (p: number, q: number, t: number): number => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hNorm = h / 360;
  const r = hue2rgb(p, q, hNorm + 1 / 3);
  const g = hue2rgb(p, q, hNorm);
  const b = hue2rgb(p, q, hNorm - 1 / 3);
  return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
}

function rgbToHex({ r, g, b }: Rgb): string {
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function rgbToHsl({ r, g, b }: Rgb): { h: number; s: number; l: number } {
  const rNorm = r / 255;
  const gNorm = g / 255;
  const bNorm = b / 255;
  const max = Math.max(rNorm, gNorm, bNorm);
  const min = Math.min(rNorm, gNorm, bNorm);
  const l = (max + min) / 2;
  const delta = max - min;

  if (delta === 0) return { h: 0, s: 0, l: Math.round(l * 100) };

  const s = delta / (1 - Math.abs(2 * l - 1));
  let h: number;
  if (max === rNorm) h = ((gNorm - bNorm) / delta) % 6;
  else if (max === gNorm) h = (bNorm - rNorm) / delta + 2;
  else h = (rNorm - gNorm) / delta + 4;
  h *= 60;
  if (h < 0) h += 360;

  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export default function ColorConverter({ lang }: Props) {
  const t = COPY[lang];
  const [input, setInput] = useState("#3B82F6");

  const result = useMemo(() => {
    const rgb = parseColor(input);
    if (!rgb) return null;
    const hex = rgbToHex(rgb);
    const hsl = rgbToHsl(rgb);
    const rgbStr = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
    const hslStr = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
    return { hex, rgbStr, hslStr };
  }, [input]);

  const pickerValue = result ? result.hex : "#000000";

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.inputLabel}</span>
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder={t.placeholder} />
          </label>
          <label className="tool-field">
            <span>{t.pickerLabel}</span>
            <input
              type="color"
              value={pickerValue}
              onChange={(e) => setInput(e.target.value)}
              style={{ height: "40px", padding: "4px", cursor: "pointer" }}
            />
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {result ? (
          <div className="tool-combined-results">
            <section style={{ display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap" }}>
              <div
                style={{ width: "64px", height: "64px", borderRadius: "10px", border: "1px solid var(--border)", backgroundColor: result.hex, flexShrink: 0 }}
              />
              <div style={{ flex: "1 1 220px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                  <span style={{ minWidth: "48px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.hexLabel}</span>
                  <strong>{result.hex}</strong>
                  <CopyButton text={result.hex} label={t.copy} copiedLabel={t.copied} />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                  <span style={{ minWidth: "48px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.rgbLabel}</span>
                  <strong>{result.rgbStr}</strong>
                  <CopyButton text={result.rgbStr} label={t.copy} copiedLabel={t.copied} />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ minWidth: "48px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.hslLabel}</span>
                  <strong>{result.hslStr}</strong>
                  <CopyButton text={result.hslStr} label={t.copy} copiedLabel={t.copied} />
                </div>
              </div>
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
