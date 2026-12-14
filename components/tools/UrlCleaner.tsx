"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const strings = {
  es: {
    label: "Pega una o varias URLs",
    placeholder: "Pega aquí tus enlaces, uno por línea...",
    removeAll: "Quitar todos los parámetros",
    resultLabel: "Enlaces limpios",
    copy: "Copiar",
    copied: "Copiado",
    removedLabel: "Parámetros eliminados",
    noneRemoved: "Sin parámetros de seguimiento",
    emptyTitle: "Tus enlaces limpios aparecerán aquí",
    emptyText: "Pega una o varias URLs para quitarles automáticamente los parámetros de seguimiento (utm_, fbclid, gclid y más).",
    previewLabel: "Vista previa",
  },
  en: {
    label: "Paste one or more URLs",
    placeholder: "Paste your links here, one per line...",
    removeAll: "Remove all parameters",
    resultLabel: "Clean links",
    copy: "Copy",
    copied: "Copied",
    removedLabel: "Removed parameters",
    noneRemoved: "No tracking parameters",
    emptyTitle: "Your clean links will appear here",
    emptyText: "Paste one or more URLs to automatically strip tracking parameters (utm_, fbclid, gclid and more).",
    previewLabel: "Preview",
  },
  pt: {
    label: "Cole uma ou mais URLs",
    placeholder: "Cole seus links aqui, um por linha...",
    removeAll: "Remover todos os parâmetros",
    resultLabel: "Links limpos",
    copy: "Copiar",
    copied: "Copiado",
    removedLabel: "Parâmetros removidos",
    noneRemoved: "Sem parâmetros de rastreamento",
    emptyTitle: "Seus links limpos aparecerão aqui",
    emptyText: "Cole uma ou mais URLs para remover automaticamente os parâmetros de rastreamento (utm_, fbclid, gclid e mais).",
    previewLabel: "Visualização",
  },
} as const;

const TRACKING_PARAMS = new Set([
  "fbclid", "gclid", "gclsrc", "dclid", "msclkid", "mc_eid", "mc_cid",
  "igshid", "igsh", "ttclid", "twclid", "yclid", "wbraid", "gbraid",
  "_ga", "_gl", "vero_id", "mkt_tok", "ref_src", "ref_url", "si",
]);

function isTrackingParam(key: string): boolean {
  return key.toLowerCase().startsWith("utm_") || TRACKING_PARAMS.has(key.toLowerCase());
}

type CleanResult = {
  original: string;
  cleaned: string;
  removed: string[];
};

function cleanUrl(rawUrl: string, removeAll: boolean): CleanResult | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    return null;
  }

  const removed: string[] = [];
  const keep: [string, string][] = [];
  for (const [key, value] of url.searchParams.entries()) {
    if (removeAll || isTrackingParam(key)) {
      removed.push(key);
    } else {
      keep.push([key, value]);
    }
  }

  url.search = "";
  const params = new URLSearchParams();
  for (const [key, value] of keep) params.append(key, value);
  const query = params.toString();

  return {
    original: trimmed,
    cleaned: query ? `${url.toString()}?${query}` : url.toString(),
    removed,
  };
}

export default function UrlCleaner({ lang }: Props) {
  const t = strings[lang];
  const [input, setInput] = useState("");
  const [removeAll, setRemoveAll] = useState(false);

  const results = useMemo(() => {
    return input
      .split("\n")
      .map((line) => cleanUrl(line, removeAll))
      .filter((r): r is CleanResult => r !== null);
  }, [input, removeAll]);

  const allCleaned = results.map((r) => r.cleaned).join("\n");

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.label}</span>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              className="w-full h-32 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            />
          </label>

          <label className="tool-field" style={{ flexDirection: "row", alignItems: "center", gap: "8px" }}>
            <input type="checkbox" checked={removeAll} onChange={(e) => setRemoveAll(e.target.checked)} />
            <span>{t.removeAll}</span>
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {results.length > 0 ? (
          <div className="tool-combined-results">
            <section>
              <div className="flex justify-between items-center mb-2">
                <h3 className="m-0 text-xl font-bold text-gray-800">{t.resultLabel}</h3>
                <CopyButton text={allCleaned} label={t.copy} copiedLabel={t.copied} />
              </div>
              {results.map((r, idx) => (
                <div
                  key={idx}
                  style={{
                    marginBottom: "10px",
                    padding: "12px 16px",
                    borderRadius: "8px",
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <p style={{ margin: 0, fontFamily: "monospace", fontSize: "14px", wordBreak: "break-all" }}>{r.cleaned}</p>
                  <p style={{ margin: "6px 0 0", fontSize: "12px", color: "var(--text-secondary)" }}>
                    {t.removedLabel}: {r.removed.length > 0 ? r.removed.join(", ") : t.noneRemoved}
                  </p>
                </div>
              ))}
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
