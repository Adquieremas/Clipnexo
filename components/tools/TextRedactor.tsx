"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Style = "block" | "label";

type MatchType = "email" | "phone" | "card" | "ip" | "url" | "name";

const PATTERNS: Array<{ type: MatchType; regex: RegExp; label: string }> = [
  { type: "email", regex: /[\w.+-]+@[\w-]+\.[\w.-]+/g, label: "[EMAIL]" },
  { type: "url", regex: /https?:\/\/\S+/g, label: "[URL]" },
  { type: "card", regex: /\b(?:\d{4}[ -]?){3}\d{1,4}\b/g, label: "[CARD]" },
  { type: "ip", regex: /\b(?:\d{1,3}\.){3}\d{1,3}\b/g, label: "[IP]" },
  { type: "phone", regex: /\+?\d[\d\s().-]{7,}\d/g, label: "[PHONE]" },
];

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const COPY = {
  es: {
    inputLabel: "Texto original",
    inputPlaceholder: "Pega el texto que quieres redactar antes de compartirlo...",
    typesLabel: "Qué ocultar",
    email: "Correos electrónicos",
    phone: "Números de teléfono",
    card: "Números de tarjeta",
    ip: "Direcciones IP",
    url: "URLs",
    namesLabel: "También ocultar estas palabras o nombres (uno por línea)",
    namesPlaceholder: "Juan Pérez\nProyecto Secreto",
    styleLabel: "Reemplazar con",
    styleBlock: "Bloques █████",
    styleLabelOption: "Etiqueta [TIPO]",
    resultLabel: "Texto redactado",
    copy: "Copiar resultado",
    copied: "Copiado",
    found: (n: number) => `${n} ${n === 1 ? "elemento redactado" : "elementos redactados"}`,
    emptyTitle: "Tu texto redactado aparecerá aquí",
    emptyText: "Pega un texto para ocultar correos, teléfonos, tarjetas, IPs, URLs o nombres antes de compartirlo.",
    previewLabel: "Vista previa",
  },
  en: {
    inputLabel: "Original text",
    inputPlaceholder: "Paste the text you want to redact before sharing it...",
    typesLabel: "What to hide",
    email: "Email addresses",
    phone: "Phone numbers",
    card: "Card numbers",
    ip: "IP addresses",
    url: "URLs",
    namesLabel: "Also hide these words or names (one per line)",
    namesPlaceholder: "John Doe\nSecret Project",
    styleLabel: "Replace with",
    styleBlock: "Block characters █████",
    styleLabelOption: "[TYPE] label",
    resultLabel: "Redacted text",
    copy: "Copy result",
    copied: "Copied",
    found: (n: number) => `${n} item${n === 1 ? "" : "s"} redacted`,
    emptyTitle: "Your redacted text will appear here",
    emptyText: "Paste a text to hide emails, phones, cards, IPs, URLs or names before sharing it.",
    previewLabel: "Preview",
  },
  pt: {
    inputLabel: "Texto original",
    inputPlaceholder: "Cole o texto que deseja redigir antes de compartilhá-lo...",
    typesLabel: "O que ocultar",
    email: "Endereços de e-mail",
    phone: "Números de telefone",
    card: "Números de cartão",
    ip: "Endereços IP",
    url: "URLs",
    namesLabel: "Também ocultar estas palavras ou nomes (um por linha)",
    namesPlaceholder: "João Silva\nProjeto Secreto",
    styleLabel: "Substituir por",
    styleBlock: "Blocos █████",
    styleLabelOption: "Etiqueta [TIPO]",
    resultLabel: "Texto redigido",
    copy: "Copiar resultado",
    copied: "Copiado",
    found: (n: number) => `${n} ${n === 1 ? "item redigido" : "itens redigidos"}`,
    emptyTitle: "Seu texto redigido aparecerá aqui",
    emptyText: "Cole um texto para ocultar e-mails, telefones, cartões, IPs, URLs ou nomes antes de compartilhá-lo.",
    previewLabel: "Visualização",
  },
} as const;

export default function TextRedactor({ lang }: Props) {
  const t = COPY[lang];
  const [input, setInput] = useState("");
  const [enabled, setEnabled] = useState<Record<MatchType, boolean>>({
    email: true,
    phone: true,
    card: true,
    ip: false,
    url: false,
    name: true,
  });
  const [names, setNames] = useState("");
  const [style, setStyle] = useState<Style>("block");

  const result = useMemo(() => {
    if (!input.trim()) return null;

    type Match = { start: number; end: number; type: MatchType };
    const matches: Match[] = [];

    for (const { type, regex } of PATTERNS) {
      if (!enabled[type]) continue;
      const re = new RegExp(regex.source, "g");
      let m: RegExpExecArray | null;
      while ((m = re.exec(input)) !== null) {
        matches.push({ start: m.index, end: m.index + m[0].length, type });
        if (m[0].length === 0) re.lastIndex++;
      }
    }

    if (enabled.name) {
      const nameList = names
        .split("\n")
        .map((n) => n.trim())
        .filter((n) => n.length > 0);
      for (const name of nameList) {
        const re = new RegExp(`\\b${escapeRegExp(name)}\\b`, "gi");
        let m: RegExpExecArray | null;
        while ((m = re.exec(input)) !== null) {
          matches.push({ start: m.index, end: m.index + m[0].length, type: "name" });
          if (m[0].length === 0) re.lastIndex++;
        }
      }
    }

    matches.sort((a, b) => a.start - b.start || b.end - a.end);
    const kept: Match[] = [];
    let lastEnd = -1;
    for (const m of matches) {
      if (m.start >= lastEnd) {
        kept.push(m);
        lastEnd = m.end;
      }
    }

    let output = "";
    let cursor = 0;
    const labelFor: Record<MatchType, string> = {
      email: "[EMAIL]",
      phone: "[PHONE]",
      card: "[CARD]",
      ip: "[IP]",
      url: "[URL]",
      name: "[NAME]",
    };
    for (const m of kept) {
      output += input.slice(cursor, m.start);
      if (style === "block") {
        output += "█".repeat(m.end - m.start);
      } else {
        output += labelFor[m.type];
      }
      cursor = m.end;
    }
    output += input.slice(cursor);

    return { text: output, count: kept.length };
  }, [input, enabled, names, style]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
      <div className="tool-grid">
        <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
          <span>{t.inputLabel}</span>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.inputPlaceholder}
            className="w-full h-48 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
          />
        </label>

        <div style={{ gridColumn: "1 / -1" }}>
          <h4 style={{ margin: "0 0 8px", fontSize: "14px", color: "var(--text-secondary)" }}>{t.typesLabel}</h4>
        </div>
        <label className="tool-field tool-checkbox-field">
          <input
            type="checkbox"
            checked={enabled.email}
            onChange={(e) => setEnabled((s) => ({ ...s, email: e.target.checked }))}
          />
          <span>{t.email}</span>
        </label>
        <label className="tool-field tool-checkbox-field">
          <input
            type="checkbox"
            checked={enabled.phone}
            onChange={(e) => setEnabled((s) => ({ ...s, phone: e.target.checked }))}
          />
          <span>{t.phone}</span>
        </label>
        <label className="tool-field tool-checkbox-field">
          <input
            type="checkbox"
            checked={enabled.card}
            onChange={(e) => setEnabled((s) => ({ ...s, card: e.target.checked }))}
          />
          <span>{t.card}</span>
        </label>
        <label className="tool-field tool-checkbox-field">
          <input
            type="checkbox"
            checked={enabled.ip}
            onChange={(e) => setEnabled((s) => ({ ...s, ip: e.target.checked }))}
          />
          <span>{t.ip}</span>
        </label>
        <label className="tool-field tool-checkbox-field">
          <input
            type="checkbox"
            checked={enabled.url}
            onChange={(e) => setEnabled((s) => ({ ...s, url: e.target.checked }))}
          />
          <span>{t.url}</span>
        </label>

        <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
          <span>{t.namesLabel}</span>
          <textarea
            value={names}
            onChange={(e) => setNames(e.target.value)}
            placeholder={t.namesPlaceholder}
            rows={2}
            style={{ width: "100%", resize: "vertical" }}
          />
        </label>

        <label className="tool-field">
          <span>{t.styleLabel}</span>
          <select value={style} onChange={(e) => setStyle(e.target.value as Style)}>
            <option value="block">{t.styleBlock}</option>
            <option value="label">{t.styleLabelOption}</option>
          </select>
        </label>
      </div>
      </div>

      <div className="tool-preview-col">
      <div className="tool-preview-label">
        <span>{t.previewLabel}</span>
      </div>
      {result ? (
        <div className="tool-combined-results">
          <section style={{ gridColumn: "1 / -1" }}>
            <div className="flex justify-between items-center mb-2">
              <h3 className="m-0 text-base font-bold text-gray-800">{t.resultLabel}</h3>
              <CopyButton text={result.text} label={t.copy} copiedLabel={t.copied} />
            </div>
            <div
              style={{
                padding: "16px",
                borderRadius: "12px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <p style={{ margin: 0, fontSize: "15px", whiteSpace: "pre-wrap" }}>{result.text}</p>
            </div>
            <p style={{ margin: "10px 0 0", fontSize: "13px", color: "var(--text-secondary)" }}>
              {t.found(result.count)}
            </p>
          </section>
        </div>
      ) : (
        <div className="tool-empty">
          <strong>{t.emptyTitle}</strong>
          <p>{t.emptyText}</p>
        </div>
      )}
      </div>
    </div>
  );
}
