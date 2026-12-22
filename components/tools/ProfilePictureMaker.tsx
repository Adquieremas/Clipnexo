"use client";

import { useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const MAX_IMAGE_MB = 25;
const SIZES = [512, 800, 1024] as const;

const strings = {
  es: {
    dropText: "Arrastra una foto aquí o haz clic para seleccionarla",
    dropHint: "JPG, PNG o WebP (máx. 25 MB)",
    notImage: "El archivo seleccionado no es una imagen válida.",
    tooBig: "La imagen es demasiado grande. Usa un archivo de máximo 25 MB.",
    loadError: "No se pudo abrir esta imagen. Prueba con otro archivo.",
    sizeLabel: "Tamaño de salida",
    zoomLabel: "Zoom",
    dragHint: "Arrastra la imagen para ajustar el encuadre dentro del círculo",
    download: "Descargar foto de perfil",
    clear: "Limpiar",
    privacy: "La foto se procesa en tu navegador. No se sube a ningún servidor.",
    px: "píxeles",
    previewLabel: "Vista previa",
  },
  en: {
    dropText: "Drag a photo here or click to select it",
    dropHint: "JPG, PNG or WebP (max 25 MB)",
    notImage: "The selected file is not a valid image.",
    tooBig: "The image is too large. Use a file up to 25 MB.",
    loadError: "This image couldn't be opened. Try a different file.",
    sizeLabel: "Output size",
    zoomLabel: "Zoom",
    dragHint: "Drag the image to frame it inside the circle",
    download: "Download profile picture",
    clear: "Clear",
    privacy: "The photo is processed in your browser. It's never uploaded to any server.",
    px: "pixels",
    previewLabel: "Preview",
  },
  pt: {
    dropText: "Arraste uma foto aqui ou clique para selecionar",
    dropHint: "JPG, PNG ou WebP (máx. 25 MB)",
    notImage: "O arquivo selecionado não é uma imagem válida.",
    tooBig: "A imagem é muito grande. Use um arquivo de no máximo 25 MB.",
    loadError: "Não foi possível abrir esta imagem. Tente outro arquivo.",
    sizeLabel: "Tamanho de saída",
    zoomLabel: "Zoom",
    dragHint: "Arraste a imagem para encaixá-la dentro do círculo",
    download: "Baixar foto de perfil",
    clear: "Limpar",
    privacy: "A foto é processada no seu navegador. Nunca é enviada a nenhum servidor.",
    px: "pixels",
    previewLabel: "Visualização",
  },
} as const;

export default function ProfilePictureMaker({ lang }: Props) {
  const t = strings[lang];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const [imageUrl, setImageUrl] = useState("");
  const [imageEl, setImageEl] = useState<HTMLImageElement | null>(null);
  const [error, setError] = useState("");
  const [size, setSize] = useState<number>(SIZES[1]);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragState = useRef<{ startX: number; startY: number; panX: number; panY: number } | null>(null);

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
      setZoom(1);
      setPan({ x: 0, y: 0 });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError(t.loadError);
    };
    img.src = url;
    setImageUrl(url);
  };

  // Scale + offset that makes the image cover a square frame ("object-fit: cover"),
  // with the user's zoom and pan applied on top. Computed in export-pixel
  // space (size x size) so the preview percentages derived below always
  // match exactly what gets drawn to the export canvas.
  const getLayout = (target: number) => {
    if (!imageEl) return null;
    const baseScale = Math.max(target / imageEl.width, target / imageEl.height);
    const scale = baseScale * zoom;
    const drawW = imageEl.width * scale;
    const drawH = imageEl.height * scale;
    const maxPanX = Math.max(0, (drawW - target) / 2);
    const maxPanY = Math.max(0, (drawH - target) / 2);
    const clampedPanX = Math.min(maxPanX, Math.max(-maxPanX, pan.x));
    const clampedPanY = Math.min(maxPanY, Math.max(-maxPanY, pan.y));
    const offsetX = (target - drawW) / 2 + clampedPanX;
    const offsetY = (target - drawH) / 2 + clampedPanY;
    return { drawW, drawH, offsetX, offsetY };
  };

  const handlePointerDown = (e: ReactPointerEvent) => {
    if (!imageEl) return;
    (e.target as Element).setPointerCapture(e.pointerId);
    dragState.current = { startX: e.clientX, startY: e.clientY, panX: pan.x, panY: pan.y };
  };

  const handlePointerMove = (e: ReactPointerEvent) => {
    if (!dragState.current) return;
    const rect = frameRef.current?.getBoundingClientRect();
    const scaleFactor = rect && rect.width > 0 ? size / rect.width : 1;
    const dx = (e.clientX - dragState.current.startX) * scaleFactor;
    const dy = (e.clientY - dragState.current.startY) * scaleFactor;
    setPan({ x: dragState.current.panX + dx, y: dragState.current.panY + dy });
  };

  const handlePointerUp = () => {
    dragState.current = null;
  };

  const handleDownload = () => {
    if (!imageEl) return;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const layout = getLayout(size);
    if (!layout) return;
    ctx.save();
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(imageEl, layout.offsetX, layout.offsetY, layout.drawW, layout.drawH);
    ctx.restore();
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "clipnexo-foto-perfil.png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  };

  const handleClear = () => {
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    setImageUrl("");
    setImageEl(null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const exportLayout = imageEl ? getLayout(size) : null;
  const previewLayout = useMemo(
    () =>
      exportLayout
        ? {
            offsetX: exportLayout.offsetX / size,
            offsetY: exportLayout.offsetY / size,
            drawW: exportLayout.drawW / size,
            drawH: exportLayout.drawH / size,
          }
        : null,
    [exportLayout, size]
  );

  if (!imageEl) {
    return (
      <div className="tool-card">
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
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
              <circle cx="12" cy="8" r="3.2" />
              <path d="M5.5 20c0-3.6 3-6 6.5-6s6.5 2.4 6.5 6" />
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

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <label className="tool-field">
          <span>{t.zoomLabel}</span>
          <input type="range" min={1} max={3} step={0.05} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} />
        </label>

        <label className="tool-field">
          <span>{t.sizeLabel}</span>
          <select value={size} onChange={(e) => { setSize(Number(e.target.value)); setPan({ x: 0, y: 0 }); }}>
            {SIZES.map((s) => (
              <option key={s} value={s}>
                {s}×{s} {t.px}
              </option>
            ))}
          </select>
        </label>

        <div className="tool-actions">
          <button type="button" className="tool-button" onClick={handleDownload}>
            {t.download}
          </button>
          <button type="button" className="tool-button-secondary" onClick={handleClear}>
            {t.clear}
          </button>
        </div>

        {error && (
          <div style={{ padding: "12px 16px", borderRadius: "8px", background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text-secondary)", fontSize: "13px" }}>
            {error}
          </div>
        )}

        <p style={{ fontSize: "12px", color: "var(--text-tertiary)", textAlign: "center", margin: 0 }}>{t.privacy}</p>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        <div
          ref={frameRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "280px",
            margin: "0 auto",
            aspectRatio: "1 / 1",
            overflow: "hidden",
            borderRadius: "50%",
            border: "1px solid var(--border)",
            background: "#000",
            cursor: "grab",
            touchAction: "none",
          }}
        >
          {previewLayout && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl}
              alt={t.previewLabel}
              draggable={false}
              style={{
                position: "absolute",
                left: `${previewLayout.offsetX * 100}%`,
                top: `${previewLayout.offsetY * 100}%`,
                width: `${previewLayout.drawW * 100}%`,
                height: `${previewLayout.drawH * 100}%`,
                maxWidth: "none",
                userSelect: "none",
              }}
            />
          )}
        </div>
        <p style={{ textAlign: "center", fontSize: "12px", color: "var(--text-secondary)", margin: 0 }}>{t.dragHint}</p>
      </div>
    </div>
  );
}
