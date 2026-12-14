"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    textLabel: "Texto o código",
    placeholder: "Escribe el texto o código que quieres convertir...",
    moduleWidthLabel: "Ancho de barra (px)",
    heightLabel: "Altura (px)",
    downloadPng: "Descargar PNG",
    downloadSvg: "Descargar SVG",
    invalid: "Solo se admiten letras, números y símbolos ASCII estándar (sin acentos ni emojis).",
    empty: "Escribe un texto para generar el código de barras.",
    previewLabel: "Vista previa",
  },
  en: {
    textLabel: "Text or code",
    placeholder: "Type the text or code you want to convert...",
    moduleWidthLabel: "Bar width (px)",
    heightLabel: "Height (px)",
    downloadPng: "Download PNG",
    downloadSvg: "Download SVG",
    invalid: "Only letters, numbers, and standard ASCII symbols are supported (no accents or emoji).",
    empty: "Type a text to generate the barcode.",
    previewLabel: "Preview",
  },
  pt: {
    textLabel: "Texto ou código",
    placeholder: "Digite o texto ou código que deseja converter...",
    moduleWidthLabel: "Largura da barra (px)",
    heightLabel: "Altura (px)",
    downloadPng: "Baixar PNG",
    downloadSvg: "Baixar SVG",
    invalid: "Apenas letras, números e símbolos ASCII padrão são aceitos (sem acentos ou emoji).",
    empty: "Digite um texto para gerar o código de barras.",
    previewLabel: "Visualização",
  },
} as const;

// Code 128 Subset B bar/space width patterns, index = ASCII code - 32 (values 0-94).
// Source: ISO/IEC 15417 Code 128 symbol table.
const CODE128B_WIDTHS: string[] = [
  "212222", "222122", "222221", "121223", "121322", "131222", "122213", "122312", "132212", "221213",
  "221312", "231212", "112232", "122132", "122231", "113222", "123122", "123221", "223211", "221132",
  "221231", "213212", "223112", "312131", "311222", "321122", "321221", "312212", "322112", "322211",
  "212123", "212321", "232121", "111323", "131123", "131321", "112313", "132113", "132311", "211313",
  "231113", "231311", "112133", "112331", "132131", "113123", "113321", "133121", "313121", "211331",
  "231131", "213113", "213311", "213131", "311123", "311321", "331121", "312113", "312311", "332111",
  "314111", "221411", "431111", "111224", "111422", "121124", "121421", "141122", "141221", "112214",
  "112412", "122114", "122411", "142112", "142211", "241211", "221114", "413111", "241112", "134111",
  "111242", "121142", "121241", "114212", "124112", "124211", "411212", "421112", "421211", "212141",
  "214121", "412121", "111143", "111341", "131141",
];

const START_B_VALUE = 104;
const START_B_WIDTHS = "211214";
const STOP_WIDTHS = "2331112";

type Modules = { widths: number[]; bars: boolean[] };

function buildModules(text: string): Modules | null {
  if (!text) return null;
  const values: number[] = [];
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code < 32 || code > 126) return null;
    values.push(code - 32);
  }

  let checksum = START_B_VALUE;
  values.forEach((v, idx) => {
    checksum += v * (idx + 1);
  });
  checksum %= 103;

  const symbolWidths = [
    START_B_WIDTHS,
    ...values.map((v) => CODE128B_WIDTHS[v]),
    CODE128B_WIDTHS[checksum],
    STOP_WIDTHS,
  ];

  const widths: number[] = [];
  const bars: boolean[] = [];
  for (const symbol of symbolWidths) {
    let isBar = true;
    for (const digit of symbol) {
      widths.push(Number(digit));
      bars.push(isBar);
      isBar = !isBar;
    }
  }
  return { widths, bars };
}

export default function BarcodeGenerator({ lang }: Props) {
  const t = COPY[lang];
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [text, setText] = useState("CLIPNEXO123");
  const [moduleWidth, setModuleWidth] = useState(3);
  const [height, setHeight] = useState(120);

  const modules = useMemo(() => buildModules(text), [text]);
  const isValid = text.length === 0 || modules !== null;
  const quietZone = 10;

  const totalModules = useMemo(() => (modules ? modules.widths.reduce((a, b) => a + b, 0) : 0), [modules]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !modules) return;
    const widthPx = (totalModules + quietZone * 2) * moduleWidth;
    canvas.width = widthPx;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, widthPx, height);
    ctx.fillStyle = "#000000";
    let x = quietZone * moduleWidth;
    modules.widths.forEach((w, idx) => {
      const widthInPx = w * moduleWidth;
      if (modules.bars[idx]) {
        ctx.fillRect(x, 0, widthInPx, height);
      }
      x += widthInPx;
    });
  }, [modules, moduleWidth, height, totalModules]);

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "barcode.png";
    link.click();
  };

  const handleDownloadSvg = () => {
    if (!modules) return;
    const widthPx = (totalModules + quietZone * 2) * moduleWidth;
    let x = quietZone * moduleWidth;
    const rects: string[] = [];
    modules.widths.forEach((w, idx) => {
      const widthInPx = w * moduleWidth;
      if (modules.bars[idx]) {
        rects.push(`<rect x="${x}" y="0" width="${widthInPx}" height="${height}" fill="#000000" />`);
      }
      x += widthInPx;
    });
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${widthPx} ${height}" width="${widthPx}" height="${height}"><rect x="0" y="0" width="${widthPx}" height="${height}" fill="#ffffff" />${rects.join("")}</svg>`;
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "barcode.svg";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.textLabel}</span>
            <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder={t.placeholder} />
          </label>
          <label className="tool-field">
            <span>{t.moduleWidthLabel}</span>
            <input
              type="range"
              min={1}
              max={6}
              step={1}
              value={moduleWidth}
              onChange={(e) => setModuleWidth(Number(e.target.value))}
            />
          </label>
          <label className="tool-field">
            <span>{t.heightLabel}</span>
            <input
              type="range"
              min={40}
              max={240}
              step={10}
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
            />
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
        ) : modules ? (
          <div className="tool-combined-results">
            <section style={{ textAlign: "center" }}>
              <canvas ref={canvasRef} style={{ maxWidth: "100%", background: "#fff" }} />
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
