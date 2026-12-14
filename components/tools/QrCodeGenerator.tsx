"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import qrcode from "qrcode-generator";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type ContentType = "link" | "text" | "wifi" | "email" | "phone" | "sms" | "contact" | "location";
type ErrorCorrection = "L" | "M" | "Q" | "H";

const COPY = {
  es: {
    typeLabel: "Tipo de contenido",
    types: {
      link: "Enlace",
      text: "Texto",
      wifi: "Wi-Fi",
      email: "Correo",
      phone: "Teléfono",
      sms: "SMS",
      contact: "Contacto",
      location: "Ubicación",
    },
    link: { url: "URL" },
    text: { content: "Texto" },
    wifi: { ssid: "Nombre de red (SSID)", password: "Contraseña", encryption: "Seguridad", hidden: "Red oculta" },
    email: { address: "Correo", subject: "Asunto", body: "Mensaje" },
    phone: { number: "Número de teléfono" },
    sms: { number: "Número de teléfono", message: "Mensaje" },
    contact: { name: "Nombre", phone: "Teléfono", email: "Correo", org: "Empresa" },
    location: { lat: "Latitud", lng: "Longitud" },
    errorCorrectionLabel: "Corrección de errores",
    sizeLabel: "Tamaño (PNG)",
    downloadPng: "Descargar PNG",
    downloadSvg: "Descargar SVG",
    copyContent: "Copiar contenido",
    copied: "Copiado",
    none: "Ninguna",
    wep: "WEP",
    wpa: "WPA/WPA2",
    previewLabel: "Vista previa",
  },
  en: {
    typeLabel: "Content type",
    types: {
      link: "Link",
      text: "Text",
      wifi: "Wi-Fi",
      email: "Email",
      phone: "Phone",
      sms: "SMS",
      contact: "Contact",
      location: "Location",
    },
    link: { url: "URL" },
    text: { content: "Text" },
    wifi: { ssid: "Network name (SSID)", password: "Password", encryption: "Security", hidden: "Hidden network" },
    email: { address: "Email", subject: "Subject", body: "Message" },
    phone: { number: "Phone number" },
    sms: { number: "Phone number", message: "Message" },
    contact: { name: "Name", phone: "Phone", email: "Email", org: "Company" },
    location: { lat: "Latitude", lng: "Longitude" },
    errorCorrectionLabel: "Error correction",
    sizeLabel: "Size (PNG)",
    downloadPng: "Download PNG",
    downloadSvg: "Download SVG",
    copyContent: "Copy content",
    copied: "Copied",
    none: "None",
    wep: "WEP",
    wpa: "WPA/WPA2",
    previewLabel: "Preview",
  },
  pt: {
    typeLabel: "Tipo de conteúdo",
    types: {
      link: "Link",
      text: "Texto",
      wifi: "Wi-Fi",
      email: "E-mail",
      phone: "Telefone",
      sms: "SMS",
      contact: "Contato",
      location: "Localização",
    },
    link: { url: "URL" },
    text: { content: "Texto" },
    wifi: { ssid: "Nome da rede (SSID)", password: "Senha", encryption: "Segurança", hidden: "Rede oculta" },
    email: { address: "E-mail", subject: "Assunto", body: "Mensagem" },
    phone: { number: "Número de telefone" },
    sms: { number: "Número de telefone", message: "Mensagem" },
    contact: { name: "Nome", phone: "Telefone", email: "E-mail", org: "Empresa" },
    location: { lat: "Latitude", lng: "Longitude" },
    errorCorrectionLabel: "Correção de erros",
    sizeLabel: "Tamanho (PNG)",
    downloadPng: "Baixar PNG",
    downloadSvg: "Baixar SVG",
    copyContent: "Copiar conteúdo",
    copied: "Copiado",
    none: "Nenhuma",
    wep: "WEP",
    wpa: "WPA/WPA2",
    previewLabel: "Visualização",
  },
} as const;

function escapeWifi(value: string): string {
  return value.replace(/([\\;,:"])/g, "\\$1");
}

function buildContent(type: ContentType, fields: Record<string, string>): string {
  switch (type) {
    case "link":
      return fields.url || "";
    case "text":
      return fields.content || "";
    case "wifi":
      return `WIFI:T:${fields.encryption || "WPA"};S:${escapeWifi(fields.ssid || "")};P:${escapeWifi(fields.password || "")};H:${fields.hidden === "true" ? "true" : "false"};;`;
    case "email":
      return `mailto:${fields.address || ""}${fields.subject || fields.body ? `?subject=${encodeURIComponent(fields.subject || "")}&body=${encodeURIComponent(fields.body || "")}` : ""}`;
    case "phone":
      return `tel:${fields.number || ""}`;
    case "sms":
      return `SMSTO:${fields.number || ""}:${fields.message || ""}`;
    case "contact":
      return `BEGIN:VCARD\nVERSION:3.0\nFN:${fields.name || ""}\nTEL:${fields.phone || ""}\nEMAIL:${fields.email || ""}\nORG:${fields.org || ""}\nEND:VCARD`;
    case "location":
      return `geo:${fields.lat || "0"},${fields.lng || "0"}`;
    default:
      return "";
  }
}

export default function QrCodeGenerator({ lang }: Props) {
  const t = COPY[lang];
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [contentType, setContentType] = useState<ContentType>("link");
  const [errorCorrection, setErrorCorrection] = useState<ErrorCorrection>("M");
  const [pngSize, setPngSize] = useState(528);
  const [copied, setCopied] = useState(false);

  const [fields, setFields] = useState<Record<string, string>>({
    url: "https://example.com",
    content: "",
    ssid: "",
    password: "",
    encryption: "WPA",
    hidden: "false",
    address: "",
    subject: "",
    body: "",
    number: "",
    message: "",
    name: "",
    phone: "",
    email: "",
    org: "",
    lat: "",
    lng: "",
  });

  const updateField = (key: string, value: string) => setFields((prev) => ({ ...prev, [key]: value }));

  const content = useMemo(() => buildContent(contentType, fields), [contentType, fields]);

  const qr = useMemo(() => {
    if (!content.trim()) return null;
    try {
      const instance = qrcode(0, errorCorrection);
      instance.addData(content);
      instance.make();
      return instance;
    } catch {
      return null;
    }
  }, [content, errorCorrection]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !qr) return;
    const moduleCount = qr.getModuleCount();
    const margin = 4;
    const totalModules = moduleCount + margin * 2;
    const cellSize = Math.max(1, Math.floor(pngSize / totalModules));
    const actualSize = cellSize * totalModules;
    canvas.width = actualSize;
    canvas.height = actualSize;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, actualSize, actualSize);
    ctx.fillStyle = "#000000";
    for (let row = 0; row < moduleCount; row++) {
      for (let col = 0; col < moduleCount; col++) {
        if (qr.isDark(row, col)) {
          ctx.fillRect((col + margin) * cellSize, (row + margin) * cellSize, cellSize, cellSize);
        }
      }
    }
  }, [qr, pngSize]);

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "qr-code.png";
    link.click();
  };

  const handleDownloadSvg = () => {
    if (!qr) return;
    const svg = qr.createSvgTag({ cellSize: 10, margin: 4 });
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "qr-code.svg";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyContent = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
      <div className="tool-grid">
        <label className="tool-field">
          <span>{t.typeLabel}</span>
          <select value={contentType} onChange={(e) => setContentType(e.target.value as ContentType)}>
            {(Object.keys(t.types) as ContentType[]).map((key) => (
              <option key={key} value={key}>
                {t.types[key]}
              </option>
            ))}
          </select>
        </label>

        {contentType === "link" && (
          <label className="tool-field">
            <span>{t.link.url}</span>
            <input type="text" value={fields.url} onChange={(e) => updateField("url", e.target.value)} />
          </label>
        )}

        {contentType === "text" && (
          <label className="tool-field">
            <span>{t.text.content}</span>
            <input type="text" value={fields.content} onChange={(e) => updateField("content", e.target.value)} />
          </label>
        )}

        {contentType === "wifi" && (
          <>
            <label className="tool-field">
              <span>{t.wifi.ssid}</span>
              <input type="text" value={fields.ssid} onChange={(e) => updateField("ssid", e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.wifi.password}</span>
              <input type="text" value={fields.password} onChange={(e) => updateField("password", e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.wifi.encryption}</span>
              <select value={fields.encryption} onChange={(e) => updateField("encryption", e.target.value)}>
                <option value="WPA">{t.wpa}</option>
                <option value="WEP">{t.wep}</option>
                <option value="nopass">{t.none}</option>
              </select>
            </label>
          </>
        )}

        {contentType === "email" && (
          <>
            <label className="tool-field">
              <span>{t.email.address}</span>
              <input type="text" value={fields.address} onChange={(e) => updateField("address", e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.email.subject}</span>
              <input type="text" value={fields.subject} onChange={(e) => updateField("subject", e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.email.body}</span>
              <input type="text" value={fields.body} onChange={(e) => updateField("body", e.target.value)} />
            </label>
          </>
        )}

        {contentType === "phone" && (
          <label className="tool-field">
            <span>{t.phone.number}</span>
            <input type="text" value={fields.number} onChange={(e) => updateField("number", e.target.value)} />
          </label>
        )}

        {contentType === "sms" && (
          <>
            <label className="tool-field">
              <span>{t.sms.number}</span>
              <input type="text" value={fields.number} onChange={(e) => updateField("number", e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.sms.message}</span>
              <input type="text" value={fields.message} onChange={(e) => updateField("message", e.target.value)} />
            </label>
          </>
        )}

        {contentType === "contact" && (
          <>
            <label className="tool-field">
              <span>{t.contact.name}</span>
              <input type="text" value={fields.name} onChange={(e) => updateField("name", e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.contact.phone}</span>
              <input type="text" value={fields.phone} onChange={(e) => updateField("phone", e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.contact.email}</span>
              <input type="text" value={fields.email} onChange={(e) => updateField("email", e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.contact.org}</span>
              <input type="text" value={fields.org} onChange={(e) => updateField("org", e.target.value)} />
            </label>
          </>
        )}

        {contentType === "location" && (
          <>
            <label className="tool-field">
              <span>{t.location.lat}</span>
              <input type="text" value={fields.lat} onChange={(e) => updateField("lat", e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t.location.lng}</span>
              <input type="text" value={fields.lng} onChange={(e) => updateField("lng", e.target.value)} />
            </label>
          </>
        )}

        <label className="tool-field">
          <span>{t.errorCorrectionLabel}</span>
          <select value={errorCorrection} onChange={(e) => setErrorCorrection(e.target.value as ErrorCorrection)}>
            <option value="L">L</option>
            <option value="M">M</option>
            <option value="Q">Q</option>
            <option value="H">H</option>
          </select>
        </label>

        <label className="tool-field">
          <span>
            {t.sizeLabel}: {pngSize}px
          </span>
          <input
            type="range"
            min={128}
            max={1024}
            step={16}
            value={pngSize}
            onChange={(e) => setPngSize(Number(e.target.value))}
          />
        </label>
      </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
      {qr ? (
        <div className="tool-combined-results">
          <section style={{ textAlign: "center" }}>
            <canvas ref={canvasRef} style={{ maxWidth: "100%", width: "260px", height: "260px", background: "#fff" }} />
            <div className="tool-actions" style={{ justifyContent: "center", marginTop: "12px" }}>
              <button type="button" className="tool-button-secondary" onClick={handleDownloadPng}>
                {t.downloadPng}
              </button>
              <button type="button" className="tool-button-secondary" onClick={handleDownloadSvg}>
                {t.downloadSvg}
              </button>
              <button type="button" className="tool-button-secondary" onClick={handleCopyContent}>
                {copied ? t.copied : t.copyContent}
              </button>
            </div>
          </section>
        </div>
      ) : (
        <div className="tool-empty">
          <strong>{t.typeLabel}</strong>
        </div>
      )}
      </div>
    </div>
  );
}
