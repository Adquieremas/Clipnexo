"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type UnitSystem = "metric" | "imperial";

const COPY = {
  es: {
    unitsLabel: "Unidades",
    metric: "kg / cm",
    imperial: "lb / in",
    weightLabel: "Peso",
    heightLabel: "Altura",
    formulaNote: "IMC = peso (kg) ÷ altura (m)². Es solo una medida de referencia: no tiene en cuenta músculo, edad ni complexión.",
    bmiLabel: "IMC",
    rangeLabel: "Rango saludable para esta altura",
    categories: {
      under: "Peso bajo",
      healthy: "Peso saludable",
      over: "Sobrepeso",
      obese: "Obesidad",
    },
    categoryRanges: "IMC 18.5–24.9",
    invalid: "Introduce un peso y una altura válidos.",
    previewLabel: "Vista previa",
  },
  en: {
    unitsLabel: "Units",
    metric: "kg / cm",
    imperial: "lb / in",
    weightLabel: "Weight",
    heightLabel: "Height",
    formulaNote: "BMI = weight (kg) ÷ height (m)². A screening measure only — it doesn't account for muscle, age or build.",
    bmiLabel: "BMI",
    rangeLabel: "Healthy range for this height",
    categories: {
      under: "Underweight",
      healthy: "Healthy weight",
      over: "Overweight",
      obese: "Obese",
    },
    categoryRanges: "BMI 18.5–24.9",
    invalid: "Enter a valid weight and height.",
    previewLabel: "Preview",
  },
  pt: {
    unitsLabel: "Unidades",
    metric: "kg / cm",
    imperial: "lb / in",
    weightLabel: "Peso",
    heightLabel: "Altura",
    formulaNote: "IMC = peso (kg) ÷ altura (m)². É apenas uma medida de referência: não considera músculo, idade ou constituição.",
    bmiLabel: "IMC",
    rangeLabel: "Faixa saudável para esta altura",
    categories: {
      under: "Abaixo do peso",
      healthy: "Peso saudável",
      over: "Sobrepeso",
      obese: "Obesidade",
    },
    categoryRanges: "IMC 18.5–24.9",
    invalid: "Informe um peso e uma altura válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmt1(n: number): string {
  return (Math.round(n * 10) / 10).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

function bmiCategory(bmi: number): "under" | "healthy" | "over" | "obese" {
  if (bmi < 18.5) return "under";
  if (bmi < 25) return "healthy";
  if (bmi < 30) return "over";
  return "obese";
}

export default function BmiCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [unitSystem, setUnitSystem] = useState<UnitSystem>("metric");
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("175");

  const result = useMemo(() => {
    const w = Number(weight);
    const h = Number(height);
    if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) return null;

    let bmi: number;
    let heightM: number;
    if (unitSystem === "metric") {
      heightM = h / 100;
      bmi = w / (heightM * heightM);
    } else {
      bmi = (703 * w) / (h * h);
      heightM = h * 0.0254;
    }

    const minHealthyKg = 18.5 * heightM * heightM;
    const maxHealthyKg = 24.9 * heightM * heightM;
    const minHealthy = unitSystem === "metric" ? minHealthyKg : minHealthyKg / 0.45359237;
    const maxHealthy = unitSystem === "metric" ? maxHealthyKg : maxHealthyKg / 0.45359237;

    return { bmi, minHealthy, maxHealthy, category: bmiCategory(bmi) };
  }, [weight, height, unitSystem]);

  const weightUnit = unitSystem === "metric" ? "kg" : "lb";

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.unitsLabel}</span>
            <select value={unitSystem} onChange={(e) => setUnitSystem(e.target.value as UnitSystem)}>
              <option value="metric">{t.metric}</option>
              <option value="imperial">{t.imperial}</option>
            </select>
          </label>
          <label className="tool-field">
            <span>{t.weightLabel} ({weightUnit})</span>
            <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.heightLabel} ({unitSystem === "metric" ? "cm" : "in"})</span>
            <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} />
          </label>
        </div>

        <p style={{ margin: "16px 0 0", fontSize: "13px", color: "var(--text-secondary)" }}>{t.formulaNote}</p>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {result ? (
          <div className="tool-combined-results">
            <section>
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{fmt1(result.bmi)}</h3>
              <p style={{ margin: "0 0 10px", fontWeight: 700 }}>{t.categories[result.category]}</p>
              <p style={{ margin: 0, fontSize: "14px", color: "var(--text-secondary)" }}>{t.rangeLabel}</p>
              <p style={{ margin: "2px 0 0", fontWeight: 700 }}>
                {fmt1(result.minHealthy)} {weightUnit} – {fmt1(result.maxHealthy)} {weightUnit}
              </p>
              <p style={{ margin: "4px 0 0", fontSize: "13px", color: "var(--text-secondary)" }}>{t.categoryRanges}</p>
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
