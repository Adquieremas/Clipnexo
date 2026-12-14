"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Category = "length" | "mass" | "temperature" | "speed" | "data";

type UnitDef = {
  key: string;
  symbol: string;
  name: Record<SupportedLang, string>;
};

const LENGTH_UNITS: UnitDef[] = [
  { key: "nm", symbol: "nm", name: { es: "Nanómetro", en: "Nanometer", pt: "Nanômetro" } },
  { key: "um", symbol: "µm", name: { es: "Micrómetro", en: "Micrometer", pt: "Micrômetro" } },
  { key: "mm", symbol: "mm", name: { es: "Milímetro", en: "Millimeter", pt: "Milímetro" } },
  { key: "cm", symbol: "cm", name: { es: "Centímetro", en: "Centimeter", pt: "Centímetro" } },
  { key: "m", symbol: "m", name: { es: "Metro", en: "Meter", pt: "Metro" } },
  { key: "km", symbol: "km", name: { es: "Kilómetro", en: "Kilometer", pt: "Quilômetro" } },
  { key: "in", symbol: "in", name: { es: "Pulgada", en: "Inch", pt: "Polegada" } },
  { key: "ft", symbol: "ft", name: { es: "Pie", en: "Foot", pt: "Pé" } },
  { key: "yd", symbol: "yd", name: { es: "Yarda", en: "Yard", pt: "Jarda" } },
  { key: "mi", symbol: "mi", name: { es: "Milla", en: "Mile", pt: "Milha" } },
  { key: "nmi", symbol: "nmi", name: { es: "Milla náutica", en: "Nautical mile", pt: "Milha náutica" } },
  { key: "pt", symbol: "pt", name: { es: "Punto tipográfico", en: "Point (typographic)", pt: "Ponto tipográfico" } },
  { key: "px", symbol: "px", name: { es: "Píxel CSS (96 dpi)", en: "CSS pixel (96 dpi)", pt: "Pixel CSS (96 dpi)" } },
];

const LENGTH_METERS_PER_UNIT: Record<string, number> = {
  nm: 1e-9, um: 1e-6, mm: 0.001, cm: 0.01, m: 1, km: 1000,
  in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344, nmi: 1852,
  pt: 0.0254 / 72, px: 0.0254 / 96,
};

const MASS_UNITS: UnitDef[] = [
  { key: "mg", symbol: "mg", name: { es: "Miligramo", en: "Milligram", pt: "Miligrama" } },
  { key: "g", symbol: "g", name: { es: "Gramo", en: "Gram", pt: "Grama" } },
  { key: "kg", symbol: "kg", name: { es: "Kilogramo", en: "Kilogram", pt: "Quilograma" } },
  { key: "t", symbol: "t", name: { es: "Tonelada métrica", en: "Metric ton", pt: "Tonelada métrica" } },
  { key: "oz", symbol: "oz", name: { es: "Onza", en: "Ounce", pt: "Onça" } },
  { key: "lb", symbol: "lb", name: { es: "Libra", en: "Pound", pt: "Libra" } },
  { key: "st", symbol: "st", name: { es: "Piedra (stone)", en: "Stone", pt: "Stone" } },
  { key: "ton", symbol: "ton", name: { es: "Tonelada corta (US)", en: "Short ton (US)", pt: "Tonelada curta (EUA)" } },
];

const MASS_GRAMS_PER_UNIT: Record<string, number> = {
  mg: 0.001, g: 1, kg: 1000, t: 1_000_000,
  oz: 28.349523125, lb: 453.59237, st: 6350.29318, ton: 907184.74,
};

const TEMPERATURE_UNITS: UnitDef[] = [
  { key: "c", symbol: "°C", name: { es: "Celsius", en: "Celsius", pt: "Celsius" } },
  { key: "f", symbol: "°F", name: { es: "Fahrenheit", en: "Fahrenheit", pt: "Fahrenheit" } },
  { key: "k", symbol: "K", name: { es: "Kelvin", en: "Kelvin", pt: "Kelvin" } },
];

const SPEED_UNITS: UnitDef[] = [
  { key: "mps", symbol: "m/s", name: { es: "Metros por segundo", en: "Meters per second", pt: "Metros por segundo" } },
  { key: "kph", symbol: "km/h", name: { es: "Kilómetros por hora", en: "Kilometers per hour", pt: "Quilômetros por hora" } },
  { key: "mph", symbol: "mph", name: { es: "Millas por hora", en: "Miles per hour", pt: "Milhas por hora" } },
  { key: "kn", symbol: "kn", name: { es: "Nudo", en: "Knot", pt: "Nó" } },
  { key: "fps", symbol: "ft/s", name: { es: "Pies por segundo", en: "Feet per second", pt: "Pés por segundo" } },
];

const SPEED_MPS_PER_UNIT: Record<string, number> = {
  mps: 1, kph: 1 / 3.6, mph: 0.44704, kn: 1852 / 3600, fps: 0.3048,
};

const DATA_UNITS: UnitDef[] = [
  { key: "bit", symbol: "bit", name: { es: "Bit", en: "Bit", pt: "Bit" } },
  { key: "B", symbol: "B", name: { es: "Byte", en: "Byte", pt: "Byte" } },
  { key: "KB", symbol: "KB", name: { es: "Kilobyte", en: "Kilobyte", pt: "Kilobyte" } },
  { key: "MB", symbol: "MB", name: { es: "Megabyte", en: "Megabyte", pt: "Megabyte" } },
  { key: "GB", symbol: "GB", name: { es: "Gigabyte", en: "Gigabyte", pt: "Gigabyte" } },
  { key: "TB", symbol: "TB", name: { es: "Terabyte", en: "Terabyte", pt: "Terabyte" } },
  { key: "KiB", symbol: "KiB", name: { es: "Kibibyte", en: "Kibibyte", pt: "Kibibyte" } },
  { key: "MiB", symbol: "MiB", name: { es: "Mebibyte", en: "Mebibyte", pt: "Mebibyte" } },
  { key: "GiB", symbol: "GiB", name: { es: "Gibibyte", en: "Gibibyte", pt: "Gibibyte" } },
  { key: "TiB", symbol: "TiB", name: { es: "Tebibyte", en: "Tebibyte", pt: "Tebibyte" } },
];

const DATA_BITS_PER_UNIT: Record<string, number> = {
  bit: 1, B: 8, KB: 8000, MB: 8_000_000, GB: 8_000_000_000, TB: 8_000_000_000_000,
  KiB: 8192, MiB: 8_388_608, GiB: 8_589_934_592, TiB: 8_796_093_022_208,
};

const CATEGORY_UNITS: Record<Category, UnitDef[]> = {
  length: LENGTH_UNITS,
  mass: MASS_UNITS,
  temperature: TEMPERATURE_UNITS,
  speed: SPEED_UNITS,
  data: DATA_UNITS,
};

const DEFAULT_UNITS: Record<Category, { from: string; to: string }> = {
  length: { from: "m", to: "ft" },
  mass: { from: "kg", to: "lb" },
  temperature: { from: "c", to: "f" },
  speed: { from: "kph", to: "mph" },
  data: { from: "MB", to: "GB" },
};

function toCelsius(value: number, unit: string): number {
  if (unit === "c") return value;
  if (unit === "f") return ((value - 32) * 5) / 9;
  return value - 273.15;
}

function fromCelsius(celsius: number, unit: string): number {
  if (unit === "c") return celsius;
  if (unit === "f") return (celsius * 9) / 5 + 32;
  return celsius + 273.15;
}

function convert(value: number, from: string, to: string, category: Category): number {
  if (category === "temperature") return fromCelsius(toCelsius(value, from), to);
  const perUnit =
    category === "length" ? LENGTH_METERS_PER_UNIT :
    category === "mass" ? MASS_GRAMS_PER_UNIT :
    category === "speed" ? SPEED_MPS_PER_UNIT :
    DATA_BITS_PER_UNIT;
  return (value * perUnit[from]) / perUnit[to];
}

function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return "—";
  if (n === 0) return "0";
  const abs = Math.abs(n);
  if (abs !== 0 && (abs < 0.000001 || abs >= 1e15)) {
    return n.toExponential(6).replace(/e\+?(-?)(\d+)/, "e$1$2");
  }
  const rounded = Number(n.toPrecision(10));
  return rounded.toLocaleString(undefined, { maximumFractionDigits: 10 });
}

const COPY = {
  es: {
    categoryLabel: "Categoría",
    categories: { length: "Longitud", mass: "Masa", temperature: "Temperatura", speed: "Velocidad", data: "Datos" },
    fromLabel: "De",
    toLabel: "A",
    valueLabel: "Valor",
    swap: "Intercambiar",
    resultLabel: "Resultado",
    copy: "Copiar",
    copied: "Copiado",
    refTitle: (unitLabel: string) => `1 ${unitLabel} equivale a`,
    footer: "Todo se calcula en tu navegador. Nada se sube a ningún servidor.",
    previewLabel: "Vista previa",
  },
  en: {
    categoryLabel: "Category",
    categories: { length: "Length", mass: "Mass", temperature: "Temperature", speed: "Speed", data: "Data" },
    fromLabel: "From",
    toLabel: "To",
    valueLabel: "Value",
    swap: "Swap",
    resultLabel: "Result",
    copy: "Copy",
    copied: "Copied",
    refTitle: (unitLabel: string) => `1 ${unitLabel} equals`,
    footer: "Everything is calculated in your browser. Nothing is ever uploaded to any server.",
    previewLabel: "Preview",
  },
  pt: {
    categoryLabel: "Categoria",
    categories: { length: "Comprimento", mass: "Massa", temperature: "Temperatura", speed: "Velocidade", data: "Dados" },
    fromLabel: "De",
    toLabel: "Para",
    valueLabel: "Valor",
    swap: "Trocar",
    resultLabel: "Resultado",
    copy: "Copiar",
    copied: "Copiado",
    refTitle: (unitLabel: string) => `1 ${unitLabel} equivale a`,
    footer: "Tudo é calculado no seu navegador. Nada é enviado a nenhum servidor.",
    previewLabel: "Visualização",
  },
} as const;

export default function UnitConverter({ lang }: Props) {
  const t = COPY[lang];
  const [category, setCategory] = useState<Category>("length");
  const [fromUnit, setFromUnit] = useState(DEFAULT_UNITS.length.from);
  const [toUnit, setToUnit] = useState(DEFAULT_UNITS.length.to);
  const [value, setValue] = useState("1");

  const units = CATEGORY_UNITS[category];

  const unitSymbol = (key: string) => units.find((u) => u.key === key)?.symbol ?? key;

  const handleCategoryChange = (next: Category) => {
    setCategory(next);
    setFromUnit(DEFAULT_UNITS[next].from);
    setToUnit(DEFAULT_UNITS[next].to);
  };

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const numericValue = Number(value);
  const result = useMemo(() => {
    if (!Number.isFinite(numericValue)) return null;
    return convert(numericValue, fromUnit, toUnit, category);
  }, [numericValue, fromUnit, toUnit, category]);

  const resultText = result !== null ? formatNumber(result) : "";

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.categoryLabel}</span>
            <select value={category} onChange={(e) => handleCategoryChange(e.target.value as Category)}>
              {(Object.keys(t.categories) as Category[]).map((key) => (
                <option key={key} value={key}>
                  {t.categories[key]}
                </option>
              ))}
            </select>
          </label>
          <label className="tool-field">
            <span>{t.valueLabel}</span>
            <input type="number" value={value} onChange={(e) => setValue(e.target.value)} />
          </label>
        </div>

        <div className="tool-grid" style={{ marginTop: "16px", alignItems: "end" }}>
          <label className="tool-field">
            <span>{t.fromLabel}</span>
            <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
              {units.map((u) => (
                <option key={u.key} value={u.key}>
                  {u.name[lang]} ({u.symbol})
                </option>
              ))}
            </select>
          </label>
          <button type="button" className="tool-button-secondary" onClick={handleSwap}>
            ⇄ {t.swap}
          </button>
          <label className="tool-field">
            <span>{t.toLabel}</span>
            <select value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
              {units.map((u) => (
                <option key={u.key} value={u.key}>
                  {u.name[lang]} ({u.symbol})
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
        <div className="tool-combined-results">
          <section>
            <div className="flex justify-between items-center mb-2">
              <h3 className="m-0 text-xl font-bold text-gray-800" style={{ fontFamily: "monospace", wordBreak: "break-word" }}>
                {resultText || "—"} {toUnit && result !== null ? units.find((u) => u.key === toUnit)?.symbol : ""}
              </h3>
              <CopyButton text={resultText} label={t.copy} copiedLabel={t.copied} />
            </div>
            <p style={{ margin: 0, fontSize: "14px", color: "var(--text-secondary)" }}>
              {value || "0"} {units.find((u) => u.key === fromUnit)?.symbol} = {resultText} {units.find((u) => u.key === toUnit)?.symbol}
            </p>
          </section>

          {category !== "temperature" && (
            <section style={{ marginTop: "8px" }}>
              <h3 className="m-0 mb-2 text-base font-bold text-gray-800">{t.refTitle(unitSymbol(fromUnit))}</h3>
              <ul style={{ margin: 0, paddingLeft: "18px", display: "grid", gap: "4px" }}>
                {units
                  .filter((u) => u.key !== fromUnit)
                  .map((u) => (
                    <li key={u.key} style={{ fontSize: "14px", color: "var(--text-primary)" }}>
                      {formatNumber(convert(1, fromUnit, u.key, category))} {u.symbol}
                      <span style={{ color: "var(--text-secondary)" }}> — {u.name[lang]}</span>
                    </li>
                  ))}
              </ul>
            </section>
          )}

          <p style={{ margin: "16px 0 0", fontSize: "12px", color: "var(--text-secondary)" }}>{t.footer}</p>
        </div>
      </div>
    </div>
  );
}
