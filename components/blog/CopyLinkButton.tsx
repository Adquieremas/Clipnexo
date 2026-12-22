"use client";

import { useState } from "react";

const UI: Record<string, { copy: string; copied: string }> = {
  es: { copy: "Copiar enlace", copied: "¡Copiado!" },
  en: { copy: "Copy link", copied: "Copied!" },
  pt: { copy: "Copiar link", copied: "Copiado!" },
};

export default function CopyLinkButton({ url, lang }: { url: string; lang: string }) {
  const [copied, setCopied] = useState(false);
  const t = UI[lang] || UI.es;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" onClick={handleCopy} className="blog-share-copy">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11.5 4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 11a5 5 0 0 0-7.07 0L4.1 13.83a5 5 0 0 0 7.07 7.07L12.5 19.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {copied ? t.copied : t.copy}
    </button>
  );
}
