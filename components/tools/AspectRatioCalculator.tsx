"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Preset = { id: string; width: number; height: number };

const strings = {
  es: {
    presetLabel: "Formato",
    custom: "Personalizado",
    widthLabel: "Ancho base",
    heightLabel: "Alto base",
    ratioLabel: "Proporción",
    scaleTitle: "Calcular una nueva medida con esta proporción",
    targetWidthLabel: "Nuevo ancho",
    targetHeightLabel: "Nuevo alto",
    scaleHint: "Completa uno de los dos campos y el otro se calculará automáticamente.",
    invalidBase: "El ancho y el alto base deben ser mayores que cero.",
    presetLabels: {
      "16-9": "16:9 — YouTube, horizontal",
      "9-16": "9:16 — TikTok, Reels, Stories",
      "1-1": "1:1 — Instagram cuadrado",
      "4-5": "4:5 — Instagram vertical",
      "4-3": "4:3 — Clásico",
    },
    previewLabel: "Vista previa",
  },
  en: {
    presetLabel: "Format",
    custom: "Custom",
    widthLabel: "Base width",
    heightLabel: "Base height",
    ratioLabel: "Ratio",
    scaleTitle: "Calculate a new size with this ratio",
    targetWidthLabel: "New width",
    targetHeightLabel: "New height",
    scaleHint: "Fill in one of the two fields and the other will be calculated automatically.",
    invalidBase: "The base width and height must be greater than zero.",
    presetLabels: {
      "16-9": "16:9 — YouTube, horizontal",
      "9-16": "9:16 — TikTok, Reels, Stories",
      "1-1": "1:1 — Instagram square",
      "4-5": "4:5 — Instagram vertical",
      "4-3": "4:3 — Classic",
    },
    previewLabel: "Preview",
  },
  pt: {
    presetLabel: "Formato",
    custom: "Personalizado",
    widthLabel: "Largura base",
    heightLabel: "Altura base",
    ratioLabel: "Proporção",
    scaleTitle: "Calcular uma nova medida com esta proporção",
    targetWidthLabel: "Nova largura",
    targetHeightLabel: "Nova altura",
    scaleHint: "Preencha um dos dois campos e o outro será calculado automaticamente.",
    invalidBase: "A largura e a altura base devem ser maiores que zero.",
    presetLabels: {
      "16-9": "16:9 — YouTube, horizontal",
      "9-16": "9:16 — TikTok, Reels, Stories",
      "1-1": "1:1 — Instagram quadrado",
      "4-5": "4:5 — Instagram vertical",
      "4-3": "4:3 — Clássico",
    },
    previewLabel: "Visualização",
  },
} as const;

const PRESETS: Preset[] = [
  { id: "16-9", width: 1920, height: 1080 },
  { id: "9-16", width: 1080, height: 1920 },
  { id: "1-1", width: 1080, height: 1080 },
  { id: "4-5", width: 1080, height: 1350 },
  { id: "4-3", width: 1440, height: 1080 },
];

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function roundTo(n: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round(n * factor) / factor;
}

export default function AspectRatioCalculator({ lang }: Props) {
  const t = strings[lang];
  const [presetId, setPresetId] = useState<string>("custom");
  const [baseWidth, setBaseWidth] = useState("1920");
  const [baseHeight, setBaseHeight] = useState("1080");
  const [targetWidth, setTargetWidth] = useState("");
  const [targetHeight, setTargetHeight] = useState("");

  const bw = Number(baseWidth);
  const bh = Number(baseHeight);
  const validBase = Number.isFinite(bw) && Number.isFinite(bh) && bw > 0 && bh > 0;

  const simplifiedRatio = useMemo(() => {
    if (!validBase) return null;
    const w = Math.round(bw);
    const h = Math.round(bh);
    const divisor = gcd(w, h) || 1;
    return `${w / divisor}:${h / divisor}`;
  }, [bw, bh, validBase]);

  const handlePreset = (id: string) => {
    setPresetId(id);
    const preset = PRESETS.find((p) => p.id === id);
    if (preset) {
      setBaseWidth(String(preset.width));
      setBaseHeight(String(preset.height));
      setTargetWidth("");
      setTargetHeight("");
    }
  };

  const handleTargetWidth = (value: string) => {
    setTargetWidth(value);
    if (!validBase || value === "") {
      setTargetHeight("");
      return;
    }
    const w = Number(value);
    if (!Number.isFinite(w)) return;
    setTargetHeight(String(roundTo((w * bh) / bw)));
  };

  const handleTargetHeight = (value: string) => {
    setTargetHeight(value);
    if (!validBase || value === "") {
      setTargetWidth("");
      return;
    }
    const h = Number(value);
    if (!Number.isFinite(h)) return;
    setTargetWidth(String(roundTo((h * bw) / bh)));
  };

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.presetLabel}</span>
            <select value={presetId} onChange={(e) => handlePreset(e.target.value)}>
              <option value="custom">{t.custom}</option>
              {PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {t.presetLabels[p.id as keyof typeof t.presetLabels]}
                </option>
              ))}
            </select>
          </label>

          <label className="tool-field">
            <span>{t.widthLabel}</span>
            <input
              type="number"
              min={1}
              value={baseWidth}
              onChange={(e) => {
                setPresetId("custom");
                setBaseWidth(e.target.value);
                setTargetWidth("");
                setTargetHeight("");
              }}
            />
          </label>

          <label className="tool-field">
            <span>{t.heightLabel}</span>
            <input
              type="number"
              min={1}
              value={baseHeight}
              onChange={(e) => {
                setPresetId("custom");
                setBaseHeight(e.target.value);
                setTargetWidth("");
                setTargetHeight("");
              }}
            />
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {validBase ? (
          <>
            <div className="tool-combined-results">
              <section style={{ textAlign: "center" }}>
                <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>{t.ratioLabel}</p>
                <p style={{ margin: "4px 0", fontSize: "34px", fontWeight: 800, color: "var(--accent-text)" }}>
                  {simplifiedRatio}
                </p>
              </section>
            </div>

            <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "20px 0 4px" }}>{t.scaleTitle}</h3>
            <p style={{ fontSize: "12px", color: "var(--text-secondary)", marginTop: 0 }}>{t.scaleHint}</p>
            <div className="tool-grid">
              <label className="tool-field">
                <span>{t.targetWidthLabel}</span>
                <input type="number" min={0} value={targetWidth} onChange={(e) => handleTargetWidth(e.target.value)} />
              </label>
              <label className="tool-field">
                <span>{t.targetHeightLabel}</span>
                <input type="number" min={0} value={targetHeight} onChange={(e) => handleTargetHeight(e.target.value)} />
              </label>
            </div>
          </>
        ) : (
          <div className="tool-empty">
            <p>{t.invalidBase}</p>
          </div>
        )}
      </div>
    </div>
  );
}
