"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Op = "add" | "subtract";

type Block = {
  id: number;
  op: Op;
  hours: string;
  minutes: string;
  seconds: string;
};

const COPY = {
  es: {
    hoursLabel: "Horas",
    minutesLabel: "Minutos",
    secondsLabel: "Segundos",
    add: "Sumar",
    subtract: "Restar",
    addBlock: "Añadir bloque",
    remove: "Quitar",
    totalLabel: "Resultado total",
    decimalLabel: "En horas decimales",
    minutesDecimalLabel: "En minutos decimales",
    negativeNote: "El resultado es negativo.",
    previewLabel: "Vista previa",
  },
  en: {
    hoursLabel: "Hours",
    minutesLabel: "Minutes",
    secondsLabel: "Seconds",
    add: "Add",
    subtract: "Subtract",
    addBlock: "Add block",
    remove: "Remove",
    totalLabel: "Total result",
    decimalLabel: "In decimal hours",
    minutesDecimalLabel: "In decimal minutes",
    negativeNote: "The result is negative.",
    previewLabel: "Preview",
  },
  pt: {
    hoursLabel: "Horas",
    minutesLabel: "Minutos",
    secondsLabel: "Segundos",
    add: "Somar",
    subtract: "Subtrair",
    addBlock: "Adicionar bloco",
    remove: "Remover",
    totalLabel: "Resultado total",
    decimalLabel: "Em horas decimais",
    minutesDecimalLabel: "Em minutos decimais",
    negativeNote: "O resultado é negativo.",
    previewLabel: "Visualização",
  },
} as const;

let nextId = 2;

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export default function TimeCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [blocks, setBlocks] = useState<Block[]>([
    { id: 0, op: "add", hours: "8", minutes: "30", seconds: "0" },
    { id: 1, op: "add", hours: "2", minutes: "45", seconds: "0" },
  ]);

  const updateBlock = (id: number, patch: Partial<Block>) => {
    setBlocks((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  };

  const addBlock = () => {
    setBlocks((prev) => [...prev, { id: nextId++, op: "add", hours: "0", minutes: "0", seconds: "0" }]);
  };

  const removeBlock = (id: number) => {
    setBlocks((prev) => (prev.length > 1 ? prev.filter((b) => b.id !== id) : prev));
  };

  const totalSeconds = useMemo(() => {
    return blocks.reduce((acc, b) => {
      const h = Number(b.hours) || 0;
      const m = Number(b.minutes) || 0;
      const s = Number(b.seconds) || 0;
      const blockSeconds = h * 3600 + m * 60 + s;
      return b.op === "add" ? acc + blockSeconds : acc - blockSeconds;
    }, 0);
  }, [blocks]);

  const isNegative = totalSeconds < 0;
  const absSeconds = Math.abs(totalSeconds);
  const hours = Math.floor(absSeconds / 3600);
  const minutes = Math.floor((absSeconds % 3600) / 60);
  const seconds = Math.floor(absSeconds % 60);
  const decimalHours = (totalSeconds / 3600).toFixed(2);
  const decimalMinutes = (totalSeconds / 60).toFixed(2);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        {blocks.map((b, idx) => (
          <div key={b.id} className="tool-grid" style={{ marginBottom: "10px", alignItems: "end" }}>
            {idx > 0 && (
              <label className="tool-field">
                <span>&nbsp;</span>
                <select value={b.op} onChange={(e) => updateBlock(b.id, { op: e.target.value as Op })}>
                  <option value="add">{t.add}</option>
                  <option value="subtract">{t.subtract}</option>
                </select>
              </label>
            )}
            <label className="tool-field">
              <span>{t.hoursLabel}</span>
              <input type="number" value={b.hours} onChange={(e) => updateBlock(b.id, { hours: e.target.value })} />
            </label>
            <label className="tool-field">
              <span>{t.minutesLabel}</span>
              <input type="number" value={b.minutes} onChange={(e) => updateBlock(b.id, { minutes: e.target.value })} />
            </label>
            <label className="tool-field">
              <span>{t.secondsLabel}</span>
              <input type="number" value={b.seconds} onChange={(e) => updateBlock(b.id, { seconds: e.target.value })} />
            </label>
            {blocks.length > 1 && (
              <button type="button" className="tool-button-secondary" onClick={() => removeBlock(b.id)}>
                {t.remove}
              </button>
            )}
          </div>
        ))}

        <button type="button" className="tool-button-secondary" onClick={addBlock}>
          {t.addBlock}
        </button>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        <div className="tool-combined-results">
          <section>
            <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">
              {isNegative ? "-" : ""}{pad(hours)}:{pad(minutes)}:{pad(seconds)}
            </h3>
            <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.totalLabel}</p>
            <p style={{ margin: 0 }}>
              <strong>{t.decimalLabel}:</strong> {decimalHours}
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.minutesDecimalLabel}:</strong> {decimalMinutes}
            </p>
            {isNegative && (
              <p style={{ margin: "8px 0 0", color: "var(--text-secondary)", fontSize: "13px" }}>{t.negativeNote}</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
