"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Platform = "instagram" | "tiktok" | "youtube" | "facebook";

const PLATFORM_RATE_PER_1000: Record<Platform, number> = {
  instagram: 10,
  tiktok: 8,
  youtube: 20,
  facebook: 7,
};

const strings = {
  es: {
    platformLabel: "Plataforma",
    followersLabel: "Seguidores",
    engagementLabel: "Tasa de interacción (%)",
    engagementHint: "¿No la conoces? Usa nuestra calculadora de tasa de interacción.",
    resultLabel: "Tarifa estimada por publicación",
    missingData: "Ingresa tus seguidores y tu tasa de interacción para ver una estimación.",
    zeroBase: "Los seguidores deben ser mayores que cero.",
    disclaimer: "Esta es una referencia calculada con una fórmula simple (seguidores + interacción), no un precio de mercado garantizado. Investiga tarifas de tu nicho y negocia según tu audiencia real.",
    previewLabel: "Vista previa",
  },
  en: {
    platformLabel: "Platform",
    followersLabel: "Followers",
    engagementLabel: "Engagement rate (%)",
    engagementHint: "Don't know it? Use our engagement rate calculator.",
    resultLabel: "Estimated rate per post",
    missingData: "Enter your followers and engagement rate to see an estimate.",
    zeroBase: "Followers must be greater than zero.",
    disclaimer: "This is a reference calculated with a simple formula (followers + engagement), not a guaranteed market price. Research rates in your niche and negotiate based on your real audience.",
    previewLabel: "Preview",
  },
  pt: {
    platformLabel: "Plataforma",
    followersLabel: "Seguidores",
    engagementLabel: "Taxa de engajamento (%)",
    engagementHint: "Não sabe qual é? Use nossa calculadora de taxa de engajamento.",
    resultLabel: "Tarifa estimada por publicação",
    missingData: "Informe seus seguidores e taxa de engajamento para ver uma estimativa.",
    zeroBase: "Os seguidores devem ser maiores que zero.",
    disclaimer: "Esta é uma referência calculada com uma fórmula simples (seguidores + engajamento), não um preço de mercado garantido. Pesquise tarifas do seu nicho e negocie com base no seu público real.",
    previewLabel: "Visualização",
  },
} as const;

const platformLabels: Record<SupportedLang, Record<Platform, string>> = {
  es: { instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube", facebook: "Facebook" },
  en: { instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube", facebook: "Facebook" },
  pt: { instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube", facebook: "Facebook" },
};

function formatCurrency(n: number): string {
  return `$${n.toFixed(0)}`;
}

export default function SponsoredRateCalculator({ lang }: Props) {
  const t = strings[lang];
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [followers, setFollowers] = useState("");
  const [engagement, setEngagement] = useState("");

  const result = useMemo(() => {
    if (!followers || !engagement) return { state: "empty" as const };
    const f = Number(followers);
    const e = Number(engagement);
    if (!Number.isFinite(f) || f <= 0) return { state: "zero" as const };
    if (!Number.isFinite(e) || e < 0) return { state: "empty" as const };

    const baseRate = (f / 1000) * PLATFORM_RATE_PER_1000[platform];
    const engagementFactor = Math.min(2.5, Math.max(0.5, e / 3));
    const estimated = baseRate * engagementFactor;

    return {
      state: "ok" as const,
      low: estimated * 0.7,
      high: estimated * 1.3,
    };
  }, [followers, engagement, platform]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.platformLabel}</span>
            <select value={platform} onChange={(e) => setPlatform(e.target.value as Platform)}>
              {(Object.keys(platformLabels[lang]) as Platform[]).map((p) => (
                <option key={p} value={p}>
                  {platformLabels[lang][p]}
                </option>
              ))}
            </select>
          </label>

          <label className="tool-field">
            <span>{t.followersLabel}</span>
            <input type="number" min={0} inputMode="numeric" value={followers} onChange={(e) => setFollowers(e.target.value)} />
          </label>

          <label className="tool-field">
            <span>{t.engagementLabel}</span>
            <input type="number" min={0} step={0.1} inputMode="decimal" value={engagement} onChange={(e) => setEngagement(e.target.value)} />
            <span style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>{t.engagementHint}</span>
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {result.state === "ok" ? (
          <div className="tool-combined-results">
            <section style={{ textAlign: "center" }}>
              <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>{t.resultLabel}</p>
              <p style={{ margin: "4px 0", fontSize: "34px", fontWeight: 800, color: "var(--accent-text)" }}>
                {formatCurrency(result.low)} – {formatCurrency(result.high)}
              </p>
              <p style={{ fontSize: "12px", color: "var(--text-tertiary)", maxWidth: "480px", margin: "14px auto 0" }}>{t.disclaimer}</p>
            </section>
          </div>
        ) : (
          <div className="tool-empty">
            <p>{result.state === "zero" ? t.zeroBase : t.missingData}</p>
          </div>
        )}
      </div>
    </div>
  );
}
