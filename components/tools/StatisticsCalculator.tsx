"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    numbersLabel: "Números",
    numbersHint: "Separa con comas, espacios o saltos de línea",
    mean: "Media",
    median: "Mediana",
    mode: "Moda",
    countSum: "Cantidad · Suma",
    minMax: "Mín. · Máx.",
    range: "Rango",
    stdDev: "Desviación estándar",
    population: "Población",
    variance: "Varianza",
    quartiles: "Cuartiles",
    iqr: "RIC",
    percentiles: "Percentiles",
    outliers: "Valores atípicos (1.5 × RIC)",
    none: "ninguno",
    geoHarmonic: "Media geométrica · armónica",
    skewCv: "Asimetría · CV",
    invalid: "Introduce al menos dos números válidos.",
    previewLabel: "Vista previa",
  },
  en: {
    numbersLabel: "Numbers",
    numbersHint: "Separate with commas, spaces or new lines",
    mean: "Mean",
    median: "Median",
    mode: "Mode",
    countSum: "Count · Sum",
    minMax: "Min · Max",
    range: "Range",
    stdDev: "Standard deviation",
    population: "Population",
    variance: "Variance",
    quartiles: "Quartiles",
    iqr: "IQR",
    percentiles: "Percentiles",
    outliers: "Outliers (1.5 × IQR)",
    none: "none",
    geoHarmonic: "Geometric · Harmonic mean",
    skewCv: "Skewness · CV",
    invalid: "Enter at least two valid numbers.",
    previewLabel: "Preview",
  },
  pt: {
    numbersLabel: "Números",
    numbersHint: "Separe com vírgulas, espaços ou quebras de linha",
    mean: "Média",
    median: "Mediana",
    mode: "Moda",
    countSum: "Quantidade · Soma",
    minMax: "Mín. · Máx.",
    range: "Amplitude",
    stdDev: "Desvio padrão",
    population: "População",
    variance: "Variância",
    quartiles: "Quartis",
    iqr: "IIQ",
    percentiles: "Percentis",
    outliers: "Valores atípicos (1.5 × IIQ)",
    none: "nenhum",
    geoHarmonic: "Média geométrica · harmônica",
    skewCv: "Assimetria · CV",
    invalid: "Informe pelo menos dois números válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmtNum(n: number): string {
  return n.toLocaleString(undefined, { maximumFractionDigits: 6 });
}

function percentile(sorted: number[], p: number): number {
  const n = sorted.length;
  const pos = (n - 1) * p;
  const lower = Math.floor(pos);
  const frac = pos - lower;
  const upper = Math.min(lower + 1, n - 1);
  return sorted[lower] + frac * (sorted[upper] - sorted[lower]);
}

export default function StatisticsCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [input, setInput] = useState("23, 29, 20, 32, 23, 21, 33, 25, 27, 23, 31, 26, 24, 88");

  const result = useMemo(() => {
    const values = input
      .split(/[\s,]+/)
      .map((v) => v.trim())
      .filter((v) => v.length > 0)
      .map(Number)
      .filter((v) => Number.isFinite(v));

    if (values.length < 2) return null;

    const n = values.length;
    const sorted = [...values].sort((a, b) => a - b);
    const sum = values.reduce((a, b) => a + b, 0);
    const mean = sum / n;

    const frequency = new Map<number, number>();
    for (const v of values) frequency.set(v, (frequency.get(v) ?? 0) + 1);
    const maxFreq = Math.max(...frequency.values());
    const modes = maxFreq > 1 ? [...frequency.entries()].filter(([, c]) => c === maxFreq).map(([v]) => v) : [];

    const median =
      n % 2 === 0 ? (sorted[n / 2 - 1] + sorted[n / 2]) / 2 : sorted[(n - 1) / 2];

    const popVariance = values.reduce((a, v) => a + (v - mean) ** 2, 0) / n;
    const sampleVariance = n > 1 ? values.reduce((a, v) => a + (v - mean) ** 2, 0) / (n - 1) : 0;
    const popStd = Math.sqrt(popVariance);
    const sampleStd = Math.sqrt(sampleVariance);

    const q1 = percentile(sorted, 0.25);
    const q3 = percentile(sorted, 0.75);
    const iqr = q3 - q1;
    const lowerBound = q1 - 1.5 * iqr;
    const upperBound = q3 + 1.5 * iqr;
    const outliers = values.filter((v) => v < lowerBound || v > upperBound);

    const geoMean = values.every((v) => v > 0) ? Math.exp(values.reduce((a, v) => a + Math.log(v), 0) / n) : null;
    const harMean = values.every((v) => v > 0) ? n / values.reduce((a, v) => a + 1 / v, 0) : null;

    const skewness = popStd > 0 ? values.reduce((a, v) => a + (v - mean) ** 3, 0) / n / Math.pow(popStd, 3) : 0;
    const cv = mean !== 0 ? (popStd / mean) * 100 : 0;

    return {
      n,
      sum,
      mean,
      median,
      modes,
      min: sorted[0],
      max: sorted[n - 1],
      range: sorted[n - 1] - sorted[0],
      sampleStd,
      popStd,
      sampleVariance,
      popVariance,
      q1,
      q3,
      iqr,
      p10: percentile(sorted, 0.1),
      p90: percentile(sorted, 0.9),
      p95: percentile(sorted, 0.95),
      p99: percentile(sorted, 0.99),
      outliers,
      geoMean,
      harMean,
      skewness,
      cv,
    };
  }, [input]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <label className="tool-field" style={{ width: "100%" }}>
          <span>{t.numbersLabel}</span>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={3}
            style={{ width: "100%", resize: "vertical" }}
          />
          <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{t.numbersHint}</span>
        </label>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
      {result ? (
        <div className="tool-combined-results">
          <section>
            <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmtNum(result.mean)}</h3>
            <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.mean}</p>
            <p style={{ margin: 0 }}>
              <strong>{t.median}:</strong> {fmtNum(result.median)}
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.mode}:</strong> {result.modes.length > 0 ? result.modes.map(fmtNum).join(", ") : t.none}
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.countSum}:</strong> {result.n} · {fmtNum(result.sum)}
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.minMax}:</strong> {fmtNum(result.min)} · {fmtNum(result.max)}
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.range}:</strong> {fmtNum(result.range)}
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.stdDev}:</strong> {fmtNum(result.sampleStd)} ({t.population} {fmtNum(result.popStd)})
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.variance}:</strong> {fmtNum(result.sampleVariance)} ({t.population} {fmtNum(result.popVariance)})
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.quartiles}:</strong> {fmtNum(result.q1)} · {fmtNum(result.q3)} ({t.iqr} {fmtNum(result.iqr)})
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.percentiles}:</strong> P10 {fmtNum(result.p10)} · P90 {fmtNum(result.p90)} · P95{" "}
              {fmtNum(result.p95)} · P99 {fmtNum(result.p99)}
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.outliers}:</strong>{" "}
              {result.outliers.length > 0 ? result.outliers.map(fmtNum).join(", ") : t.none}
            </p>
            {result.geoMean !== null && result.harMean !== null && (
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.geoHarmonic}:</strong> {fmtNum(result.geoMean)} · {fmtNum(result.harMean)}
              </p>
            )}
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.skewCv}:</strong> {(Math.round(result.skewness * 1000) / 1000).toFixed(3)} ·{" "}
              {(Math.round(result.cv * 10) / 10).toFixed(1)}%
            </p>
          </section>
        </div>
      ) : (
        <div className="tool-empty">
          <strong>{t.invalid}</strong>
        </div>
      )}
      </div>
    </div>
  );
}
