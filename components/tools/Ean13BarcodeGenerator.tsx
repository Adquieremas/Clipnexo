"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    digitsLabel: "Primeros 12 dígitos",
    placeholder: "Ej: 590123412345",
    moduleWidthLabel: "Ancho de barra (px)",
    heightLabel: "Altura (px)",
    downloadPng: "Descargar PNG",
    downloadSvg: "Descargar SVG",
    fullCodeLabel: "Código completo (con dígito verificador)",
    invalid: "Escribe exactamente 12 dígitos numéricos.",
    empty: "Escribe 12 dígitos para generar el código EAN-13.",
    previewLabel: "Vista previa",
  },
  en: {
    digitsLabel: "First 12 digits",
    placeholder: "E.g.: 590123412345",
    moduleWidthLabel: "Bar width (px)",
    heightLabel: "Height (px)",
    downloadPng: "Download PNG",
    downloadSvg: "Download SVG",
    fullCodeLabel: "Full code (with check digit)",
    invalid: "Type exactly 12 numeric digits.",
    empty: "Type 12 digits to generate the EAN-13 code.",
    previewLabel: "Preview",
  },
  pt: {
    digitsLabel: "Primeiros 12 dígitos",
    placeholder: "Ex: 590123412345",
    moduleWidthLabel: "Largura da barra (px)",
    heightLabel: "Altura (px)",
    downloadPng: "Baixar PNG",
    downloadSvg: "Baixar SVG",
    fullCodeLabel: "Código completo (com dígito verificador)",
    invalid: "Digite exatamente 12 dígitos numéricos.",
    empty: "Digite 12 dígitos para gerar o código EAN-13.",
    previewLabel: "Visualização",
  },
} as const;

const L_CODE = [
  "0001101", "0011001", "0010011", "0111101", "0100011",
  "0110001", "0101111", "0111011", "0110111", "0001011",
];
const G_CODE = [
  "0100111", "0110011", "0011011", "0100001", "0011101",
  "0111001", "0000101", "0010001", "0001001", "0010111",
];
const R_CODE = [
  "1110010", "1100110", "1101100", "1000010", "1011100",
  "1001110", "1010000", "1000100", "1001000", "1110100",
];
const FIRST_DIGIT_PARITY = [
  "LLLLLL", "LLGLGG", "LLGGLG", "LLGGGL", "LGLLGG",
  "LGGLLG", "LGGGLL", "LGLGLG", "LGLGGL", "LGGLGL",
];

type Ean13Result = { fullCode: string; bars: boolean[] };

function buildEan13(digits12: string): Ean13Result | null {
  if (!/^\d{12}$/.test(digits12)) return null;
  const d = digits12.split("").map(Number);

  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += d[i] * (i % 2 === 0 ? 1 : 3);
  }
  const checkDigit = (10 - (sum % 10)) % 10;
  const fullCode = digits12 + String(checkDigit);

  const parity = FIRST_DIGIT_PARITY[d[0]];
  const bars: boolean[] = [];
  const pushPattern = (pattern: string) => {
    for (const bit of pattern) bars.push(bit === "1");
  };

  pushPattern("101"); // left guard
  for (let i = 1; i <= 6; i++) {
    const digit = d[i];
    const useG = parity[i - 1] === "G";
    pushPattern(useG ? G_CODE[digit] : L_CODE[digit]);
  }
  pushPattern("01010"); // center guard
  for (let i = 7; i <= 11; i++) {
    pushPattern(R_CODE[d[i]]);
  }
  pushPattern(R_CODE[checkDigit]);
  pushPattern("101"); // right guard

  return { fullCode, bars };
}

export default function Ean13BarcodeGenerator({ lang }: Props) {
  const t = COPY[lang];
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [digits, setDigits] = useState("590123412345");
  const [moduleWidth, setModuleWidth] = useState(3);
  const [height, setHeight] = useState(120);

  const result = useMemo(() => buildEan13(digits), [digits]);
  const isValid = digits.length === 0 || result !== null;
  const quietZone = 10;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !result) return;
    const widthPx = (result.bars.length + quietZone * 2) * moduleWidth;
    canvas.width = widthPx;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, widthPx, height);
    ctx.fillStyle = "#000000";
    let x = quietZone * moduleWidth;
    result.bars.forEach((isBar) => {
      if (isBar) ctx.fillRect(x, 0, moduleWidth, height);
      x += moduleWidth;
    });
  }, [result, moduleWidth, height]);

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "ean13-barcode.png";
    link.click();
  };

  const handleDownloadSvg = () => {
    if (!result) return;
    const widthPx = (result.bars.length + quietZone * 2) * moduleWidth;
    let x = quietZone * moduleWidth;
    const rects: string[] = [];
    result.bars.forEach((isBar) => {
      if (isBar) rects.push(`<rect x="${x}" y="0" width="${moduleWidth}" height="${height}" fill="#000000" />`);
      x += moduleWidth;
    });
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${widthPx} ${height}" width="${widthPx}" height="${height}"><rect x="0" y="0" width="${widthPx}" height="${height}" fill="#ffffff" />${rects.join("")}</svg>`;
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ean13-barcode.svg";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.digitsLabel}</span>
            <input
              type="text"
              value={digits}
              onChange={(e) => setDigits(e.target.value.replace(/\D/g, "").slice(0, 12))}
              placeholder={t.placeholder}
            />
          </label>
          <label className="tool-field">
            <span>{t.moduleWidthLabel}</span>
            <input type="range" min={1} max={6} step={1} value={moduleWidth} onChange={(e) => setModuleWidth(Number(e.target.value))} />
          </label>
          <label className="tool-field">
            <span>{t.heightLabel}</span>
            <input type="range" min={40} max={240} step={10} value={height} onChange={(e) => setHeight(Number(e.target.value))} />
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {!isValid ? (
          <div className="tool-empty">
            <strong>{t.invalid}</strong>
          </div>
        ) : result ? (
          <div className="tool-combined-results">
            <section style={{ textAlign: "center" }}>
              <canvas ref={canvasRef} style={{ maxWidth: "100%", background: "#fff" }} />
              <p style={{ marginTop: "10px", fontFamily: "monospace", fontSize: "16px", letterSpacing: "2px" }}>{result.fullCode}</p>
              <p style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{t.fullCodeLabel}</p>
              <div className="tool-actions" style={{ justifyContent: "center", marginTop: "12px" }}>
                <button type="button" className="tool-button-secondary" onClick={handleDownloadPng}>
                  {t.downloadPng}
                </button>
                <button type="button" className="tool-button-secondary" onClick={handleDownloadSvg}>
                  {t.downloadSvg}
                </button>
              </div>
            </section>
          </div>
        ) : (
          <div className="tool-empty">
            <strong>{t.empty}</strong>
          </div>
        )}
      </div>
    </div>
  );
}
