"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const strings = {
  es: {
    urlLabel: "URL del sitio",
    urlPlaceholder: "https://tusitio.com/pagina",
    sourceLabel: "Origen (obligatorio)",
    sourcePlaceholder: "Ej: instagram, newsletter, google",
    mediumLabel: "Medio (obligatorio)",
    mediumPlaceholder: "Ej: social, email, cpc",
    campaignLabel: "Campaña (obligatorio)",
    campaignPlaceholder: "Ej: lanzamiento-verano",
    idLabel: "ID de campaña",
    idPlaceholder: "Opcional",
    termLabel: "Término",
    termPlaceholder: "Opcional, para búsqueda pagada",
    contentLabel: "Contenido",
    contentPlaceholder: "Opcional, para diferenciar anuncios",
    resultLabel: "Enlace con UTM",
    copy: "Copiar",
    copied: "Copiado",
    emptyTitle: "Tu enlace con UTM aparecerá aquí",
    emptyText: "Completa la URL, el origen, el medio y la campaña para generar el enlace rastreable.",
    invalidUrl: "Escribe una URL válida, por ejemplo https://tusitio.com",
    previewLabel: "Vista previa",
  },
  en: {
    urlLabel: "Website URL",
    urlPlaceholder: "https://yoursite.com/page",
    sourceLabel: "Source (required)",
    sourcePlaceholder: "E.g: instagram, newsletter, google",
    mediumLabel: "Medium (required)",
    mediumPlaceholder: "E.g: social, email, cpc",
    campaignLabel: "Campaign (required)",
    campaignPlaceholder: "E.g: summer-launch",
    idLabel: "Campaign ID",
    idPlaceholder: "Optional",
    termLabel: "Term",
    termPlaceholder: "Optional, for paid search",
    contentLabel: "Content",
    contentPlaceholder: "Optional, to differentiate ads",
    resultLabel: "UTM link",
    copy: "Copy",
    copied: "Copied",
    emptyTitle: "Your UTM link will appear here",
    emptyText: "Fill in the URL, source, medium and campaign to generate the trackable link.",
    invalidUrl: "Type a valid URL, for example https://yoursite.com",
    previewLabel: "Preview",
  },
  pt: {
    urlLabel: "URL do site",
    urlPlaceholder: "https://seusite.com/pagina",
    sourceLabel: "Origem (obrigatório)",
    sourcePlaceholder: "Ex: instagram, newsletter, google",
    mediumLabel: "Meio (obrigatório)",
    mediumPlaceholder: "Ex: social, email, cpc",
    campaignLabel: "Campanha (obrigatório)",
    campaignPlaceholder: "Ex: lancamento-verao",
    idLabel: "ID da campanha",
    idPlaceholder: "Opcional",
    termLabel: "Termo",
    termPlaceholder: "Opcional, para busca paga",
    contentLabel: "Conteúdo",
    contentPlaceholder: "Opcional, para diferenciar anúncios",
    resultLabel: "Link com UTM",
    copy: "Copiar",
    copied: "Copiado",
    emptyTitle: "Seu link com UTM aparecerá aqui",
    emptyText: "Preencha a URL, a origem, o meio e a campanha para gerar o link rastreável.",
    invalidUrl: "Digite uma URL válida, por exemplo https://seusite.com",
    previewLabel: "Visualização",
  },
} as const;

function buildUtmLink(
  rawUrl: string,
  source: string,
  medium: string,
  campaign: string,
  campaignId: string,
  term: string,
  content: string
): { ok: true; link: string } | { ok: false } {
  const trimmed = rawUrl.trim();
  if (!trimmed || !source.trim() || !medium.trim() || !campaign.trim()) return { ok: false };

  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    return { ok: false };
  }

  url.searchParams.set("utm_source", source.trim());
  url.searchParams.set("utm_medium", medium.trim());
  url.searchParams.set("utm_campaign", campaign.trim());
  if (term.trim()) url.searchParams.set("utm_term", term.trim());
  if (content.trim()) url.searchParams.set("utm_content", content.trim());
  if (campaignId.trim()) url.searchParams.set("utm_id", campaignId.trim());

  return { ok: true, link: url.toString() };
}

export default function UtmLinkBuilder({ lang }: Props) {
  const t = strings[lang];
  const [url, setUrl] = useState("");
  const [source, setSource] = useState("");
  const [medium, setMedium] = useState("");
  const [campaign, setCampaign] = useState("");
  const [campaignId, setCampaignId] = useState("");
  const [term, setTerm] = useState("");
  const [content, setContent] = useState("");

  const result = useMemo(
    () => buildUtmLink(url, source, medium, campaign, campaignId, term, content),
    [url, source, medium, campaign, campaignId, term, content]
  );

  const hasAttempted = url.trim() || source.trim() || medium.trim() || campaign.trim();

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.urlLabel}</span>
            <input type="text" value={url} onChange={(e) => setUrl(e.target.value)} placeholder={t.urlPlaceholder} />
          </label>

          <label className="tool-field">
            <span>{t.sourceLabel}</span>
            <input type="text" value={source} onChange={(e) => setSource(e.target.value)} placeholder={t.sourcePlaceholder} />
          </label>

          <label className="tool-field">
            <span>{t.mediumLabel}</span>
            <input type="text" value={medium} onChange={(e) => setMedium(e.target.value)} placeholder={t.mediumPlaceholder} />
          </label>

          <label className="tool-field">
            <span>{t.campaignLabel}</span>
            <input type="text" value={campaign} onChange={(e) => setCampaign(e.target.value)} placeholder={t.campaignPlaceholder} />
          </label>

          <label className="tool-field">
            <span>{t.idLabel}</span>
            <input type="text" value={campaignId} onChange={(e) => setCampaignId(e.target.value)} placeholder={t.idPlaceholder} />
          </label>

          <label className="tool-field">
            <span>{t.termLabel}</span>
            <input type="text" value={term} onChange={(e) => setTerm(e.target.value)} placeholder={t.termPlaceholder} />
          </label>

          <label className="tool-field">
            <span>{t.contentLabel}</span>
            <input type="text" value={content} onChange={(e) => setContent(e.target.value)} placeholder={t.contentPlaceholder} />
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {result.ok ? (
          <div className="tool-combined-results">
            <section>
              <div className="flex justify-between items-center mb-2">
                <h3 className="m-0 text-xl font-bold text-gray-800">{t.resultLabel}</h3>
                <CopyButton text={result.link} label={t.copy} copiedLabel={t.copied} />
              </div>
              <p
                style={{
                  margin: 0,
                  padding: "14px 16px",
                  borderRadius: "8px",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  fontFamily: "monospace",
                  fontSize: "14px",
                  wordBreak: "break-all",
                }}
              >
                {result.link}
              </p>
            </section>
          </div>
        ) : (
          <div className="tool-empty">
            <strong>{t.emptyTitle}</strong>
            <p>{hasAttempted && url.trim() ? t.invalidUrl : t.emptyText}</p>
          </div>
        )}
      </div>
    </div>
  );
}
