"use client";

import { useRef, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const MAX_IMAGE_MB = 25;

const strings = {
  es: {
    dropText: "Arrastra una imagen aquí o haz clic para seleccionarla",
    dropHint: "JPG, PNG o WebP (máx. 25 MB)",
    notImage: "El archivo seleccionado no es una imagen válida.",
    tooBig: "La imagen es demasiado grande. Usa un archivo de máximo 25 MB.",
    loadError: "No se pudo abrir esta imagen. Prueba con otro archivo.",
    qualityLabel: "Calidad",
    formatLabel: "Formato de salida",
    original: "Original",
    compressed: "Comprimida",
    reduction: "de reducción",
    download: "Descargar imagen comprimida",
    clear: "Limpiar",
    privacy: "La imagen se procesa en tu navegador. No se sube a ningún servidor.",
    compressing: "Comprimiendo...",
  },
  en: {
    dropText: "Drag an image here or click to select it",
    dropHint: "JPG, PNG or WebP (max 25 MB)",
    notImage: "The selected file is not a valid image.",
    tooBig: "The image is too large. Use a file up to 25 MB.",
    loadError: "This image couldn't be opened. Try a different file.",
    qualityLabel: "Quality",
    formatLabel: "Output format",
    original: "Original",
    compressed: "Compressed",
    reduction: "reduction",
    download: "Download compressed image",
    clear: "Clear",
    privacy: "The image is processed in your browser. It's never uploaded to any server.",
    compressing: "Compressing...",
  },
  pt: {
    dropText: "Arraste uma imagem aqui ou clique para selecionar",
    dropHint: "JPG, PNG ou WebP (máx. 25 MB)",
    notImage: "O arquivo selecionado não é uma imagem válida.",
    tooBig: "A imagem é muito grande. Use um arquivo de no máximo 25 MB.",
    loadError: "Não foi possível abrir esta imagem. Tente outro arquivo.",
    qualityLabel: "Qualidade",
    formatLabel: "Formato de saída",
    original: "Original",
    compressed: "Comprimida",
    reduction: "de redução",
    download: "Baixar imagem comprimida",
    clear: "Limpar",
    privacy: "A imagem é processada no seu navegador. Nunca é enviada a nenhum servidor.",
    compressing: "Comprimindo...",
  },
} as const;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ImageCompressor({ lang }: Props) {
  const t = strings[lang];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [imageUrl, setImageUrl] = useState("");
  const [imageEl, setImageEl] = useState<HTMLImageElement | null>(null);
  const [originalSize, setOriginalSize] = useState(0);
  const [originalType, setOriginalType] = useState("image/jpeg");
  const [error, setError] = useState("");
  const [quality, setQuality] = useState(0.8);
  const [format, setFormat] = useState<"original" | "jpeg" | "png" | "webp">("original");
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [busy, setBusy] = useState(false);
  const debounceRef = useRef<number | null>(null);

  // canvas.toBlob only supports re-encoding to these three types; anything
  // else (e.g. GIF) falls back to JPEG.
  const canvasSafeMime = (type: string) =>
    type === "image/png" || type === "image/webp" ? type : "image/jpeg";

  const outputMime = () => {
    if (format === "original") return canvasSafeMime(originalType);
    if (format === "jpeg") return "image/jpeg";
    if (format === "png") return "image/png";
    return "image/webp";
  };

  const runCompression = (img: HTMLImageElement, q: number, mime: string) => {
    setBusy(true);
    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (mime === "image/jpeg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(img, 0, 0);
    canvas.toBlob(
      (blob) => {
        setResultBlob(blob);
        setBusy(false);
      },
      mime,
      mime === "image/png" ? undefined : q
    );
  };

  const scheduleCompression = (img: HTMLImageElement, q: number, mime: string) => {
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(() => runCompression(img, q, mime), 150);
  };

  const handleFile = (file: File) => {
    setError("");
    if (!file.type.startsWith("image/")) {
      setError(t.notImage);
      return;
    }
    if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
      setError(t.tooBig);
      return;
    }
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setImageEl(img);
      setOriginalSize(file.size);
      setOriginalType(file.type);
      scheduleCompression(img, quality, canvasSafeMime(file.type));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError(t.loadError);
    };
    img.src = url;
    setImageUrl(url);
  };

  const handleQualityChange = (q: number) => {
    setQuality(q);
    if (imageEl) scheduleCompression(imageEl, q, outputMime());
  };

  const handleFormatChange = (f: typeof format) => {
    setFormat(f);
    if (imageEl) {
      const mime = f === "original" ? canvasSafeMime(originalType) : f === "jpeg" ? "image/jpeg" : f === "png" ? "image/png" : "image/webp";
      scheduleCompression(imageEl, quality, mime);
    }
  };

  const handleDownload = () => {
    if (!resultBlob) return;
    const ext = resultBlob.type === "image/png" ? "png" : resultBlob.type === "image/webp" ? "webp" : "jpg";
    const url = URL.createObjectURL(resultBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `clipnexo-comprimida.${ext}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleClear = () => {
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    setImageUrl("");
    setImageEl(null);
    setResultBlob(null);
    setOriginalSize(0);
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const reductionPct = resultBlob && originalSize ? Math.max(0, Math.round((1 - resultBlob.size / originalSize) * 100)) : 0;
  const isPngOutput = outputMime() === "image/png";

  return (
    <div className="tool-card">
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {!imageEl ? (
          <div
            onDrop={(e) => {
              e.preventDefault();
              const file = e.dataTransfer.files[0];
              if (file) handleFile(file);
            }}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            aria-label={t.dropText}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            style={{
              border: "2px dashed var(--border)",
              borderRadius: "12px",
              padding: "32px 20px",
              textAlign: "center",
              cursor: "pointer",
              minHeight: "220px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              background: "var(--surface)",
            }}
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-5-5L5 21" />
            </svg>
            <span style={{ fontSize: "15px", fontWeight: 600, color: "var(--text-primary)" }}>{t.dropText}</span>
            <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{t.dropHint}</span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
              }}
            />
          </div>
        ) : (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "12px" }}>
              <div style={{ textAlign: "center" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imageUrl} alt={t.original} style={{ width: "100%", maxHeight: "200px", objectFit: "contain", borderRadius: "8px", border: "1px solid var(--border)" }} />
                <p style={{ fontSize: "12px", color: "var(--text-secondary)", margin: "6px 0 0" }}>
                  {t.original}: {formatBytes(originalSize)}
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "8px", textAlign: "center" }}>
                <span style={{ fontSize: "28px", fontWeight: 800, color: "var(--accent-text)" }}>
                  {busy ? t.compressing : resultBlob ? formatBytes(resultBlob.size) : "--"}
                </span>
                <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>
                  {t.compressed}
                  {!busy && resultBlob ? ` · ${reductionPct}% ${t.reduction}` : ""}
                </span>
              </div>
            </div>

            <label className="tool-field">
              <span>{t.qualityLabel}: {Math.round(quality * 100)}%</span>
              <input
                type="range"
                min={0.1}
                max={1}
                step={0.05}
                value={quality}
                disabled={isPngOutput}
                onChange={(e) => handleQualityChange(Number(e.target.value))}
              />
            </label>

            <label className="tool-field">
              <span>{t.formatLabel}</span>
              <select value={format} onChange={(e) => handleFormatChange(e.target.value as typeof format)}>
                <option value="original">{t.original} ({originalType.replace("image/", "").toUpperCase()})</option>
                <option value="jpeg">JPG</option>
                <option value="png">PNG</option>
                <option value="webp">WebP</option>
              </select>
            </label>

            <div className="tool-actions">
              <button type="button" className="tool-button" onClick={handleDownload} disabled={!resultBlob || busy}>
                {t.download}
              </button>
              <button type="button" className="tool-button-secondary" onClick={handleClear}>
                {t.clear}
              </button>
            </div>
          </>
        )}

        {error && (
          <div style={{ padding: "12px 16px", borderRadius: "8px", background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text-secondary)", fontSize: "13px" }}>
            {error}
          </div>
        )}

        <p style={{ fontSize: "12px", color: "var(--text-tertiary)", textAlign: "center", margin: 0 }}>{t.privacy}</p>
      </div>
    </div>
  );
}
