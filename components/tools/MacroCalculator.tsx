"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Preset = "balanced" | "highProtein" | "lowCarb" | "custom";

const PRESETS: Record<Exclude<Preset, "custom">, { protein: number; carbs: number; fat: number }> = {
  balanced: { protein: 30, carbs: 40, fat: 30 },
  highProtein: { protein: 40, carbs: 30, fat: 30 },
  lowCarb: { protein: 35, carbs: 20, fat: 45 },
};

const COPY = {
  es: {
    caloriesLabel: "Calorías diarias objetivo",
    presetLabel: "Distribución",
    presetBalanced: "Equilibrada (30/40/30)",
    presetHighProtein: "Alta en proteína (40/30/30)",
    presetLowCarb: "Baja en carbohidratos (35/20/45)",
    presetCustom: "Personalizada",
    proteinLabel: "Proteína (%)",
    carbsLabel: "Carbohidratos (%)",
    fatLabel: "Grasa (%)",
    proteinGrams: "Proteína",
    carbsGrams: "Carbohidratos",
    fatGrams: "Grasa",
    grams: "g/día",
    invalid: "Las calorías deben ser mayores que 0 y los porcentajes deben sumar 100%.",
    previewLabel: "Vista previa",
  },
  en: {
    caloriesLabel: "Daily calorie target",
    presetLabel: "Split",
    presetBalanced: "Balanced (30/40/30)",
    presetHighProtein: "High protein (40/30/30)",
    presetLowCarb: "Low carb (35/20/45)",
    presetCustom: "Custom",
    proteinLabel: "Protein (%)",
    carbsLabel: "Carbs (%)",
    fatLabel: "Fat (%)",
    proteinGrams: "Protein",
    carbsGrams: "Carbs",
    fatGrams: "Fat",
    grams: "g/day",
    invalid: "Calories must be greater than 0 and the percentages must add up to 100%.",
    previewLabel: "Preview",
  },
  pt: {
    caloriesLabel: "Meta de calorias diárias",
    presetLabel: "Distribuição",
    presetBalanced: "Equilibrada (30/40/30)",
    presetHighProtein: "Alta em proteína (40/30/30)",
    presetLowCarb: "Baixa em carboidratos (35/20/45)",
    presetCustom: "Personalizada",
    proteinLabel: "Proteína (%)",
    carbsLabel: "Carboidratos (%)",
    fatLabel: "Gordura (%)",
    proteinGrams: "Proteína",
    carbsGrams: "Carboidratos",
    fatGrams: "Gordura",
    grams: "g/dia",
    invalid: "As calorias devem ser maiores que 0 e as porcentagens devem somar 100%.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return Math.round(n).toString();
}

export default function MacroCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [calories, setCalories] = useState("2000");
  const [preset, setPreset] = useState<Preset>("balanced");
  const [customProtein, setCustomProtein] = useState("30");
  const [customCarbs, setCustomCarbs] = useState("40");
  const [customFat, setCustomFat] = useState("30");

  const split = preset === "custom"
    ? { protein: Number(customProtein) || 0, carbs: Number(customCarbs) || 0, fat: Number(customFat) || 0 }
    : PRESETS[preset];

  const result = useMemo(() => {
    const cal = Number(calories);
    if (!Number.isFinite(cal) || cal <= 0) return null;
    const totalPct = split.protein + split.carbs + split.fat;
    if (Math.round(totalPct) !== 100) return null;

    const proteinGrams = (cal * (split.protein / 100)) / 4;
    const carbsGrams = (cal * (split.carbs / 100)) / 4;
    const fatGrams = (cal * (split.fat / 100)) / 9;
    return { proteinGrams, carbsGrams, fatGrams };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calories, split.protein, split.carbs, split.fat]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.caloriesLabel}</span>
            <input type="number" value={calories} onChange={(e) => setCalories(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.presetLabel}</span>
            <select value={preset} onChange={(e) => setPreset(e.target.value as Preset)}>
              <option value="balanced">{t.presetBalanced}</option>
              <option value="highProtein">{t.presetHighProtein}</option>
              <option value="lowCarb">{t.presetLowCarb}</option>
              <option value="custom">{t.presetCustom}</option>
            </select>
          </label>
          {preset === "custom" ? (
            <>
              <label className="tool-field">
                <span>{t.proteinLabel}</span>
                <input type="number" value={customProtein} onChange={(e) => setCustomProtein(e.target.value)} />
              </label>
              <label className="tool-field">
                <span>{t.carbsLabel}</span>
                <input type="number" value={customCarbs} onChange={(e) => setCustomCarbs(e.target.value)} />
              </label>
              <label className="tool-field">
                <span>{t.fatLabel}</span>
                <input type="number" value={customFat} onChange={(e) => setCustomFat(e.target.value)} />
              </label>
            </>
          ) : null}
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {result ? (
          <div className="tool-combined-results">
            <section style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {[
                { label: t.proteinGrams, value: result.proteinGrams },
                { label: t.carbsGrams, value: result.carbsGrams },
                { label: t.fatGrams, value: result.fatGrams },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex justify-between items-center"
                  style={{
                    padding: "10px 14px",
                    borderRadius: "8px",
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <span>{row.label}</span>
                  <span style={{ fontWeight: 700 }}>
                    {fmt(row.value)} {t.grams}
                  </span>
                </div>
              ))}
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
