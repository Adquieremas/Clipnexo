"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Mode = "printSize" | "dpi";

const COPY = {
  es: {
    modeLabel: "Modo",
    modePrintSize: "Calcular tamaño de impresión",
    modeDpi: "Calcular DPI necesario",
    widthPxLabel: "Ancho (píxeles)",
    heightPxLabel: "Alto (píxeles)",
    dpiLabel: "DPI (puntos por pulgada)",
    widthInLabel: "Ancho deseado (pulgadas)",
    heightInLabel: "Alto deseado (pulgadas)",
    printSizeLabel: "Tamaño de impresión",
    dpiResultLabel: "DPI resultante",
    invalid: "Escribe valores numéricos positivos en todos los campos.",
    previewLabel: "Vista previa",
  },
  en: {
    modeLabel: "Mode",
    modePrintSize: "Calculate print size",
    modeDpi: "Calculate required DPI",
    widthPxLabel: "Width (pixels)",
    heightPxLabel: "Height (pixels)",
    dpiLabel: "DPI (dots per inch)",
    widthInLabel: "Desired width (inches)",
    heightInLabel: "Desired height (inches)",
    printSizeLabel: "Print size",
    dpiResultLabel: "Resulting DPI",
    invalid: "Type positive numeric values in every field.",
    previewLabel: "Preview",
  },
  pt: {
    modeLabel: "Modo",
    modePrintSize: "Calcular tamanho de impressão",
    modeDpi: "Calcular DPI necessário",
    widthPxLabel: "Largura (pixels)",
    heightPxLabel: "Altura (pixels)",
    dpiLabel: "DPI (pontos por polegada)",
    widthInLabel: "Largura desejada (polegadas)",
    heightInLabel: "Altura desejada (polegadas)",
    printSizeLabel: "Tamanho de impressão",
    dpiResultLabel: "DPI resultante",
    invalid: "Digite valores numéricos positivos em todos os campos.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toString();
}

export default function DpiPrintSizeCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [mode, setMode] = useState<Mode>("printSize");
  const [widthPx, setWidthPx] = useState("3000");
  const [heightPx, setHeightPx] = useState("2000");
  const [dpi, setDpi] = useState("300");
  const [widthIn, setWidthIn] = useState("10");
  const [heightIn, setHeightIn] = useState("8");

  const result = useMemo(() => {
    if (mode === "printSize") {
      const w = Number(widthPx);
      const h = Number(heightPx);
      const d = Number(dpi);
      if (![w, h, d].every((v) => Number.isFinite(v) && v > 0)) return null;

      const widthInches = w / d;
      const heightInches = h / d;
      return {
        kind: "printSize" as const,
        widthIn: widthInches,
        heightIn: heightInches,
        widthCm: widthInches * 2.54,
        heightCm: heightInches * 2.54,
      };
    }

    const w = Number(widthPx);
    const h = Number(heightPx);
    const wi = Number(widthIn);
    const hi = Number(heightIn);
    if (![w, h, wi, hi].every((v) => Number.isFinite(v) && v > 0)) return null;

    const dpiFromWidth = w / wi;
    const dpiFromHeight = h / hi;
    return { kind: "dpi" as const, dpiFromWidth, dpiFromHeight };
  }, [mode, widthPx, heightPx, dpi, widthIn, heightIn]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.modeLabel}</span>
            <select value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
              <option value="printSize">{t.modePrintSize}</option>
              <option value="dpi">{t.modeDpi}</option>
            </select>
          </label>
          <label className="tool-field">
            <span>{t.widthPxLabel}</span>
            <input type="number" value={widthPx} onChange={(e) => setWidthPx(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.heightPxLabel}</span>
            <input type="number" value={heightPx} onChange={(e) => setHeightPx(e.target.value)} />
          </label>
          {mode === "printSize" ? (
            <label className="tool-field">
              <span>{t.dpiLabel}</span>
              <input type="number" value={dpi} onChange={(e) => setDpi(e.target.value)} />
            </label>
          ) : (
            <>
              <label className="tool-field">
                <span>{t.widthInLabel}</span>
                <input type="number" value={widthIn} onChange={(e) => setWidthIn(e.target.value)} />
              </label>
              <label className="tool-field">
                <span>{t.heightInLabel}</span>
                <input type="number" value={heightIn} onChange={(e) => setHeightIn(e.target.value)} />
              </label>
            </>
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
              {result.kind === "printSize" ? (
                <>
                  <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">
                    {fmt(result.widthIn)}&quot; × {fmt(result.heightIn)}&quot;
                  </h3>
                  <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.printSizeLabel}</p>
                  <p style={{ margin: 0 }}>
                    {fmt(result.widthCm)} cm × {fmt(result.heightCm)} cm
                  </p>
                </>
              ) : (
                <>
                  <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">
                    {fmt(result.dpiFromWidth)} / {fmt(result.dpiFromHeight)} DPI
                  </h3>
                  <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>{t.dpiResultLabel}</p>
                </>
              )}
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
