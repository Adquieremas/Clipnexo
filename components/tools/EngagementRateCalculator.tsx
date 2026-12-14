"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Basis = "followers" | "views";

const strings = {
  es: {
    basisLabel: "Calcular sobre",
    basisFollowers: "Seguidores",
    basisViews: "Vistas (vídeo)",
    followersLabel: "Seguidores",
    viewsLabel: "Vistas de la publicación",
    likesLabel: "Me gusta",
    commentsLabel: "Comentarios",
    sharesLabel: "Compartidos / guardados (opcional)",
    resultLabel: "Tasa de interacción",
    ratingLow: "Baja",
    ratingAverage: "Promedio",
    ratingGood: "Buena",
    ratingExcellent: "Excelente",
    missingData: "Ingresa los datos para calcular la tasa de interacción.",
    zeroBase: "El valor base no puede ser cero.",
    formula: "Fórmula usada",
    previewLabel: "Vista previa",
  },
  en: {
    basisLabel: "Calculate based on",
    basisFollowers: "Followers",
    basisViews: "Views (video)",
    followersLabel: "Followers",
    viewsLabel: "Post views",
    likesLabel: "Likes",
    commentsLabel: "Comments",
    sharesLabel: "Shares / saves (optional)",
    resultLabel: "Engagement rate",
    ratingLow: "Low",
    ratingAverage: "Average",
    ratingGood: "Good",
    ratingExcellent: "Excellent",
    missingData: "Enter the data to calculate the engagement rate.",
    zeroBase: "The base value can't be zero.",
    formula: "Formula used",
    previewLabel: "Preview",
  },
  pt: {
    basisLabel: "Calcular com base em",
    basisFollowers: "Seguidores",
    basisViews: "Visualizações (vídeo)",
    followersLabel: "Seguidores",
    viewsLabel: "Visualizações da publicação",
    likesLabel: "Curtidas",
    commentsLabel: "Comentários",
    sharesLabel: "Compartilhamentos / salvos (opcional)",
    resultLabel: "Taxa de engajamento",
    ratingLow: "Baixa",
    ratingAverage: "Média",
    ratingGood: "Boa",
    ratingExcellent: "Excelente",
    missingData: "Insira os dados para calcular a taxa de engajamento.",
    zeroBase: "O valor base não pode ser zero.",
    formula: "Fórmula usada",
    previewLabel: "Visualização",
  },
} as const;

function parseNum(value: string): number {
  const n = Number(value.replace(/,/g, ""));
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

export default function EngagementRateCalculator({ lang }: Props) {
  const t = strings[lang];
  const [basis, setBasis] = useState<Basis>("followers");
  const [base, setBase] = useState("");
  const [likes, setLikes] = useState("");
  const [comments, setComments] = useState("");
  const [shares, setShares] = useState("");

  const result = useMemo(() => {
    const baseValue = parseNum(base);
    const likesValue = parseNum(likes);
    const commentsValue = parseNum(comments);
    const sharesValue = parseNum(shares);

    if (!base) return { state: "empty" as const };
    if (baseValue === 0) return { state: "zero" as const };

    const total = likesValue + commentsValue + sharesValue;
    const rate = (total / baseValue) * 100;
    let rating: "low" | "average" | "good" | "excellent";
    if (rate < 1) rating = "low";
    else if (rate < 3.5) rating = "average";
    else if (rate < 6) rating = "good";
    else rating = "excellent";

    return { state: "ok" as const, rate, rating };
  }, [base, likes, comments, shares]);

  const ratingLabel = {
    low: t.ratingLow,
    average: t.ratingAverage,
    good: t.ratingGood,
    excellent: t.ratingExcellent,
  } as const;

  const ratingColor = {
    low: "#f87171",
    average: "#fbbf24",
    good: "#4ade80",
    excellent: "#22d3ee",
  } as const;

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.basisLabel}</span>
            <select value={basis} onChange={(e) => { setBasis(e.target.value as Basis); setBase(""); }}>
              <option value="followers">{t.basisFollowers}</option>
              <option value="views">{t.basisViews}</option>
            </select>
          </label>

          <label className="tool-field">
            <span>{basis === "followers" ? t.followersLabel : t.viewsLabel}</span>
            <input type="number" min={0} inputMode="numeric" value={base} onChange={(e) => setBase(e.target.value)} />
          </label>

          <label className="tool-field">
            <span>{t.likesLabel}</span>
            <input type="number" min={0} inputMode="numeric" value={likes} onChange={(e) => setLikes(e.target.value)} />
          </label>

          <label className="tool-field">
            <span>{t.commentsLabel}</span>
            <input type="number" min={0} inputMode="numeric" value={comments} onChange={(e) => setComments(e.target.value)} />
          </label>

          <label className="tool-field">
            <span>{t.sharesLabel}</span>
            <input type="number" min={0} inputMode="numeric" value={shares} onChange={(e) => setShares(e.target.value)} />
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
              <p style={{ margin: "4px 0", fontSize: "40px", fontWeight: 800, color: "var(--accent-text)" }}>
                {result.rate.toFixed(2)}%
              </p>
              <span
                style={{
                  display: "inline-block",
                  padding: "4px 14px",
                  borderRadius: "999px",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#0a0a0a",
                  background: ratingColor[result.rating],
                }}
              >
                {ratingLabel[result.rating]}
              </span>
              <p style={{ marginTop: "14px", fontSize: "12px", color: "var(--text-tertiary)" }}>
                {t.formula}: ({t.likesLabel} + {t.commentsLabel} + {t.sharesLabel}) / {basis === "followers" ? t.followersLabel : t.viewsLabel} × 100
              </p>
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
