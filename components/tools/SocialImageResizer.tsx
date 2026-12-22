"use client";

import { useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const MAX_IMAGE_MB = 25;

type Preset = {
  id: string;
  width: number;
  height: number;
  label: Record<SupportedLang, string>;
};

const PRESETS: Preset[] = [
  {
    id: "instagram-post",
    width: 1080,
    height: 1080,
    label: { es: "Instagram - Post (1:1)", en: "Instagram - Post (1:1)", pt: "Instagram - Post (1:1)" },
  },
  {
    id: "instagram-story",
    width: 1080,
    height: 1920,
    label: { es: "Instagram - Historia (9:16)", en: "Instagram - Story (9:16)", pt: "Instagram - Story (9:16)" },
  },
  {
    id: "youtube-thumbnail",
    width: 1280,
    height: 720,
    label: { es: "YouTube - Miniatura (16:9)", en: "YouTube - Thumbnail (16:9)", pt: "YouTube - Miniatura (16:9)" },
  },
  {
    id: "facebook-post",
    width: 1200,
    height: 630,
    label: { es: "Facebook / LinkedIn - Post", en: "Facebook / LinkedIn - Post", pt: "Facebook / LinkedIn - Post" },
  },
  {
    id: "x-post",
    width: 1600,
    height: 900,
    label: { es: "X (Twitter) - Post", en: "X (Twitter) - Post", pt: "X (Twitter) - Post" },
  },
  {
    id: "open-graph",
    width: 1200,
    height: 630,
    label: { es: "Imagen para compartir enlaces (Open Graph)", en: "Link-sharing image (Open Graph)", pt: "Imagem para compartilhar links (Open Graph)" },
  },
];

const strings = {
  es: {
    dropText: "Arrastra una imagen aquí o haz clic para seleccionarla",
    dropHint: "JPG, PNG o WebP (máx. 25 MB)",
    notImage: "El archivo seleccionado no es una imagen válida.",
    tooBig: "La imagen es demasiado grande. Usa un archivo de máximo 25 MB.",
    loadError: "No se pudo abrir esta imagen. Prueba con otro archivo.",
    presetLabel: "Formato",
    zoomLabel: "Zoom",
    dragHint: "Arrastra la imagen para ajustar el encuadre",
    formatLabel: "Formato de descarga",
    download: "Descargar imagen",
    clear: "Limpiar",
    privacy: "La imagen se procesa en tu navegador. No se sube a ningún servidor.",
    dimensions: "píxeles",
    previewLabel: "Vista previa",
  },
  en: {
    dropText: "Drag an image here or click to select it",
    dropHint: "JPG, PNG or WebP (max 25 MB)",
    notImage: "The selected file is not a valid image.",
    tooBig: "The image is too large. Use a file up to 25 MB.",
    loadError: "This image couldn't be opened. Try a different file.",
    presetLabel: "Format",
    zoomLabel: "Zoom",
    dragHint: "Drag the image to adjust the framing",
    formatLabel: "Download format",
    download: "Download image",
    clear: "Clear",
    privacy: "The image is processed in your browser. It's never uploaded to any server.",
    dimensions: "pixels",
    previewLabel: "Preview",
  },
  pt: {
    dropText: "Arraste uma imagem aqui ou clique para selecionar",
    dropHint: "JPG, PNG ou WebP (máx. 25 MB)",
    notImage: "O arquivo selecionado não é uma imagem válida.",
    tooBig: "A imagem é muito grande. Use um arquivo de no máximo 25 MB.",
    loadError: "Não foi possível abrir esta imagem. Tente outro arquivo.",
    presetLabel: "Formato",
    zoomLabel: "Zoom",
    dragHint: "Arraste a imagem para ajustar o enquadramento",
    formatLabel: "Formato de download",
    download: "Baixar imagem",
    clear: "Limpar",
    privacy: "A imagem é processada no seu navegador. Nunca é enviada a nenhum servidor.",
    dimensions: "pixels",
    previewLabel: "Visualização",
  },
} as const;

export default function SocialImageResizer({ lang }: Props) {
  const t = strings[lang];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const [imageUrl, setImageUrl] = useState("");
  const [imageEl, setImageEl] = useState<HTMLImageElement | null>(null);
  const [error, setError] = useState("");
  const [presetId, setPresetId] = useState(PRESETS[0].id);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [format, setFormat] = useState<"png" | "jpeg">("jpeg");
  const dragState = useRef<{ startX: number; startY: number; panX: number; panY: number } | null>(null);

  const preset = useMemo(() => PRESETS.find((p) => p.id === presetId) ?? PRESETS[0], [presetId]);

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

  // Scale + offset that makes the image cover the target frame ("object-fit: cover"),
  // with the user's zoom and pan applied on top.
  const getLayout = (targetW: number, targetH: number) => {
    if (!imageEl) return null;
    const baseScale = Math.max(targetW / imageEl.width, targetH / imageEl.height);
    const scale = baseScale * zoom;
    const drawW = imageEl.width * scale;
    const drawH = imageEl.height * scale;
    const maxPanX = Math.max(0, (drawW - targetW) / 2);
    const maxPanY = Math.max(0, (drawH - targetH) / 2);
    const clampedPanX = Math.min(maxPanX, Math.max(-maxPanX, pan.x));
    const clampedPanY = Math.min(maxPanY, Math.max(-maxPanY, pan.y));
    const offsetX = (targetW - drawW) / 2 + clampedPanX;
    const offsetY = (targetH - drawH) / 2 + clampedPanY;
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
    // The frame is displayed at CSS pixel size but pan is tracked in the
    // same pixel space as the export canvas (preset.width/height), so drag
    // distances must be scaled up to match before being stored.
    const scaleFactor = rect && rect.width > 0 ? preset.width / rect.width : 1;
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
    canvas.width = preset.width;
    canvas.height = preset.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const layout = getLayout(preset.width, preset.height);
    if (!layout) return;
    if (format === "jpeg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(imageEl, layout.offsetX, layout.offsetY, layout.drawW, layout.drawH);
    const mime = format === "png" ? "image/png" : "image/jpeg";
    const ext = format === "png" ? "png" : "jpg";
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `clipnexo-${preset.id}.${ext}`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      },
      mime,
      0.92
    );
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

  // Compute layout in export-pixel space (preset.width x preset.height) and
  // convert to percentages for the preview box, so pan/zoom stay perfectly
  // in sync between what's shown and what's downloaded.
  const exportLayout = imageEl ? getLayout(preset.width, preset.height) : null;
  const previewLayout = exportLayout
    ? {
        offsetX: exportLayout.offsetX / preset.width,
        offsetY: exportLayout.offsetY / preset.height,
        drawW: exportLayout.drawW / preset.width,
        drawH: exportLayout.drawH / preset.height,
      }
    : null;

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
          <span>{t.presetLabel}</span>
          <select value={presetId} onChange={(e) => { setPresetId(e.target.value); setPan({ x: 0, y: 0 }); }}>
            {PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label[lang]} &middot; {p.width}×{p.height} {t.dimensions}
              </option>
            ))}
          </select>
        </label>

        <label className="tool-field">
          <span>{t.zoomLabel}</span>
          <input
            type="range"
            min={1}
            max={3}
            step={0.05}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
          />
        </label>

        <label className="tool-field">
          <span>{t.formatLabel}</span>
          <select value={format} onChange={(e) => setFormat(e.target.value as "png" | "jpeg")}>
            <option value="jpeg">JPG</option>
            <option value="png">PNG</option>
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

        <p style={{ fontSize: "12px", color: "var(--text-tertiary)", margin: 0 }}>{t.privacy}</p>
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
            maxWidth: "420px",
            margin: "0 auto",
            aspectRatio: `${preset.width} / ${preset.height}`,
            overflow: "hidden",
            borderRadius: "10px",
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
