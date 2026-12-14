"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Sex = "female" | "male";
type ActivityKey = "sedentary" | "light" | "moderate" | "active" | "veryActive";

const ACTIVITY_MULTIPLIERS: Record<ActivityKey, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  veryActive: 1.9,
};

const COPY = {
  es: {
    sexLabel: "Sexo",
    female: "Mujer",
    male: "Hombre",
    ageLabel: "Edad",
    weightLabel: "Peso (kg)",
    heightLabel: "Altura (cm)",
    activityLabel: "Nivel de actividad",
    activities: {
      sedentary: "Sedentario (poco o ningún ejercicio)",
      light: "Ligero (1-3 días/semana)",
      moderate: "Moderado (3-5 días/semana)",
      active: "Activo (6-7 días/semana)",
      veryActive: "Muy activo (ejercicio intenso diario)",
    },
    bmr: "Tasa metabólica basal",
    tdee: "Mantenimiento (TDEE)",
    mildLoss: "Pérdida leve (~0.25 kg/semana)",
    loss: "Pérdida de peso (~0.5 kg/semana)",
    gain: "Aumento de peso (~0.25 kg/semana)",
    kcalDay: "kcal/día",
    invalid: "Introduce edad, peso y altura válidos.",
    previewLabel: "Vista previa",
  },
  en: {
    sexLabel: "Sex",
    female: "Female",
    male: "Male",
    ageLabel: "Age",
    weightLabel: "Weight (kg)",
    heightLabel: "Height (cm)",
    activityLabel: "Activity level",
    activities: {
      sedentary: "Sedentary (little or no exercise)",
      light: "Light (1-3 days/week)",
      moderate: "Moderate (3-5 days/week)",
      active: "Active (6-7 days/week)",
      veryActive: "Very active (hard daily exercise)",
    },
    bmr: "Basal metabolic rate",
    tdee: "Maintenance (TDEE)",
    mildLoss: "Mild weight loss (~0.25 kg/week)",
    loss: "Weight loss (~0.5 kg/week)",
    gain: "Weight gain (~0.25 kg/week)",
    kcalDay: "kcal/day",
    invalid: "Enter a valid age, weight, and height.",
    previewLabel: "Preview",
  },
  pt: {
    sexLabel: "Sexo",
    female: "Mulher",
    male: "Homem",
    ageLabel: "Idade",
    weightLabel: "Peso (kg)",
    heightLabel: "Altura (cm)",
    activityLabel: "Nível de atividade",
    activities: {
      sedentary: "Sedentário (pouco ou nenhum exercício)",
      light: "Leve (1-3 dias/semana)",
      moderate: "Moderado (3-5 dias/semana)",
      active: "Ativo (6-7 dias/semana)",
      veryActive: "Muito ativo (exercício intenso diário)",
    },
    bmr: "Taxa metabólica basal",
    tdee: "Manutenção (TDEE)",
    mildLoss: "Perda leve (~0,25 kg/semana)",
    loss: "Perda de peso (~0,5 kg/semana)",
    gain: "Ganho de peso (~0,25 kg/semana)",
    kcalDay: "kcal/dia",
    invalid: "Informe idade, peso e altura válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmtKcal(n: number): string {
  return Math.round(n).toLocaleString();
}

export default function CalorieCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [sex, setSex] = useState<Sex>("female");
  const [age, setAge] = useState("30");
  const [weight, setWeight] = useState("65");
  const [height, setHeight] = useState("168");
  const [activity, setActivity] = useState<ActivityKey>("light");

  const result = useMemo(() => {
    const ageValue = Number(age);
    const weightValue = Number(weight);
    const heightValue = Number(height);

    if (!Number.isFinite(ageValue) || ageValue <= 0) return null;
    if (!Number.isFinite(weightValue) || weightValue <= 0) return null;
    if (!Number.isFinite(heightValue) || heightValue <= 0) return null;

    const sexConstant = sex === "male" ? 5 : -161;
    const bmr = 10 * weightValue + 6.25 * heightValue - 5 * ageValue + sexConstant;
    const tdee = bmr * ACTIVITY_MULTIPLIERS[activity];

    return {
      bmr,
      tdee,
      mildLoss: tdee - 275,
      loss: tdee - 550,
      gain: tdee + 275,
    };
  }, [sex, age, weight, height, activity]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.sexLabel}</span>
            <select value={sex} onChange={(e) => setSex(e.target.value as Sex)}>
              <option value="female">{t.female}</option>
              <option value="male">{t.male}</option>
            </select>
          </label>
          <label className="tool-field">
            <span>{t.ageLabel}</span>
            <input type="number" value={age} onChange={(e) => setAge(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.weightLabel}</span>
            <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.heightLabel}</span>
            <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.activityLabel}</span>
            <select value={activity} onChange={(e) => setActivity(e.target.value as ActivityKey)}>
              {(Object.keys(t.activities) as ActivityKey[]).map((key) => (
                <option key={key} value={key}>
                  {t.activities[key]}
                </option>
              ))}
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
            <section>
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">
                {fmtKcal(result.tdee)} <span style={{ fontSize: "16px", fontWeight: 400 }}>{t.kcalDay}</span>
              </h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.tdee}</p>
              <p style={{ margin: 0 }}>
                <strong>{t.bmr}:</strong> {fmtKcal(result.bmr)} {t.kcalDay}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.mildLoss}:</strong> {fmtKcal(result.mildLoss)} {t.kcalDay}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.loss}:</strong> {fmtKcal(result.loss)} {t.kcalDay}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.gain}:</strong> {fmtKcal(result.gain)} {t.kcalDay}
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
