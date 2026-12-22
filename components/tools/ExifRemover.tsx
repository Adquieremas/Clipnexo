"use client";

import { useRef, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const MAX_IMAGE_MB = 25;

const strings = {
  es: {
    dropText: "Arrastra una foto aquí o haz clic para seleccionarla",
    dropHint: "JPG, PNG o WebP (máx. 25 MB)",
    notImage: "El archivo seleccionado no es una imagen válida.",
    tooBig: "La imagen es demasiado grande. Usa un archivo de máximo 25 MB.",
    loadError: "No se pudo abrir esta imagen. Prueba con otro archivo.",
    scanning: "Analizando archivo...",
    foundMetadata: "Se detectaron metadatos ocultos en este archivo (posible ubicación, fecha o modelo de cámara).",
    noMetadata: "No se detectaron metadatos ocultos en este archivo, pero igual puedes descargar la versión limpia.",
    download: "Descargar foto limpia",
    clear: "Limpiar",
    privacy: "La foto se procesa en tu navegador. No se sube a ningún servidor.",
    previewLabel: "Vista previa de la imagen cargada",
  },
  en: {
    dropText: "Drag a photo here or click to select it",
    dropHint: "JPG, PNG or WebP (max 25 MB)",
    notImage: "The selected file is not a valid image.",
    tooBig: "The image is too large. Use a file up to 25 MB.",
    loadError: "This image couldn't be opened. Try a different file.",
    scanning: "Scanning file...",
    foundMetadata: "Hidden metadata was detected in this file (possibly location, date or camera model).",
    noMetadata: "No hidden metadata was detected in this file, but you can still download the clean version.",
    download: "Download clean photo",
    clear: "Clear",
    privacy: "The photo is processed in your browser. It's never uploaded to any server.",
    previewLabel: "Preview of the uploaded image",
  },
  pt: {
    dropText: "Arraste uma foto aqui ou clique para selecionar",
    dropHint: "JPG, PNG ou WebP (máx. 25 MB)",
    notImage: "O arquivo selecionado não é uma imagem válida.",
    tooBig: "A imagem é muito grande. Use um arquivo de no máximo 25 MB.",
    loadError: "Não foi possível abrir esta imagem. Tente outro arquivo.",
    scanning: "Analisando arquivo...",
    foundMetadata: "Metadados ocultos foram detectados neste arquivo (possível localização, data ou modelo de câmera).",
    noMetadata: "Nenhum metadado oculto foi detectado neste arquivo, mas você ainda pode baixar a versão limpa.",
    download: "Baixar foto limpa",
    clear: "Limpar",
    privacy: "A foto é processada no seu navegador. Nunca é enviada a nenhum servidor.",
    previewLabel: "Pré-visualização da imagem carregada",
  },
} as const;

function scanForMetadata(buffer: ArrayBuffer): boolean {
  const bytes = new Uint8Array(buffer.slice(0, 262144));
  let text = "";
  for (let i = 0; i < bytes.length; i++) text += String.fromCharCode(bytes[i]);
  return /Exif|eXIf|tEXt|iTXt/.test(text);
}

export default function ExifRemover({ lang }: Props) {
  const t = strings[lang];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [imageUrl, setImageUrl] = useState("");
  const [imageEl, setImageEl] = useState<HTMLImageElement | null>(null);
  const [hasMetadata, setHasMetadata] = useState<boolean | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState("");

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
    setHasMetadata(null);
    setResultBlob(null);

    file.arrayBuffer().then((buffer) => {
      setHasMetadata(scanForMetadata(buffer));
    });

    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setImageEl(img);
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      // canvas.toBlob only supports re-encoding to these three types; anything
      // else (e.g. GIF) falls back to JPEG.
      const mime = file.type === "image/png" || file.type === "image/webp" ? file.type : "image/jpeg";
      if (mime === "image/jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0);
      canvas.toBlob((blob) => setResultBlob(blob), mime, 0.95);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError(t.loadError);
    };
    img.src = url;
    setImageUrl(url);
  };

  const handleDownload = () => {
    if (!resultBlob) return;
    const ext = resultBlob.type === "image/png" ? "png" : resultBlob.type === "image/webp" ? "webp" : "jpg";
    const url = URL.createObjectURL(resultBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `clipnexo-sin-metadatos.${ext}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleClear = () => {
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    setImageUrl("");
    setImageEl(null);
    setResultBlob(null);
    setHasMetadata(null);
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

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
              <path d="M12 3 5 6v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" />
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
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageUrl} alt={t.previewLabel} style={{ width: "100%", maxHeight: "260px", objectFit: "contain", borderRadius: "8px", border: "1px solid var(--border)" }} />

            <div
              style={{
                padding: "12px 16px",
                borderRadius: "8px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                color: "var(--text-secondary)",
                fontSize: "13px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  flexShrink: 0,
                  background: hasMetadata === null ? "var(--text-tertiary)" : hasMetadata ? "#f59e0b" : "#22c55e",
                }}
              />
              {hasMetadata === null ? t.scanning : hasMetadata ? t.foundMetadata : t.noMetadata}
            </div>

            <div className="tool-actions">
              <button type="button" className="tool-button" onClick={handleDownload} disabled={!resultBlob}>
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
