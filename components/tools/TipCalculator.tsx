"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const TIP_PRESETS = [10, 15, 18, 20, 25];

const COPY = {
  es: {
    billLabel: "Importe de la cuenta",
    tipLabel: "Propina",
    customLabel: "Propina personalizada (%)",
    peopleLabel: "Personas",
    roundUpLabel: "Redondear cada parte hacia arriba",
    perPerson: "Cada persona paga",
    tip: "Propina",
    total: "Total con propina",
    perPersonSuffix: "por persona",
    invalid: "Introduce un importe y un número de personas válidos.",
    previewLabel: "Vista previa",
  },
  en: {
    billLabel: "Bill amount",
    tipLabel: "Tip",
    customLabel: "Custom tip %",
    peopleLabel: "People",
    roundUpLabel: "Round each share up to a whole amount",
    perPerson: "Each person pays",
    tip: "Tip",
    total: "Total with tip",
    perPersonSuffix: "per person",
    invalid: "Enter a valid bill amount and number of people.",
    previewLabel: "Preview",
  },
  pt: {
    billLabel: "Valor da conta",
    tipLabel: "Gorjeta",
    customLabel: "Gorjeta personalizada (%)",
    peopleLabel: "Pessoas",
    roundUpLabel: "Arredondar cada parte para cima",
    perPerson: "Cada pessoa paga",
    tip: "Gorjeta",
    total: "Total com gorjeta",
    perPersonSuffix: "por pessoa",
    invalid: "Informe um valor e um número de pessoas válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function TipCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [bill, setBill] = useState("64.50");
  const [tipPercent, setTipPercent] = useState(18);
  const [isCustom, setIsCustom] = useState(false);
  const [customPercent, setCustomPercent] = useState("18");
  const [people, setPeople] = useState(2);
  const [roundUp, setRoundUp] = useState(false);

  const effectiveTipPercent = isCustom ? Number(customPercent) || 0 : tipPercent;

  const result = useMemo(() => {
    const billValue = Number(bill);
    const peopleCount = Math.max(1, Math.floor(people) || 1);
    if (!Number.isFinite(billValue) || billValue < 0) return null;

    const rawTotal = billValue * (1 + effectiveTipPercent / 100);
    let total = rawTotal;
    let perPerson = rawTotal / peopleCount;

    if (roundUp) {
      perPerson = Math.ceil(perPerson);
      total = perPerson * peopleCount;
    }

    const tipAmount = total - billValue;
    return { perPerson, tipAmount, total };
  }, [bill, effectiveTipPercent, people, roundUp]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.billLabel}</span>
            <input type="number" value={bill} onChange={(e) => setBill(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.tipLabel}</span>
            <select
              value={isCustom ? "custom" : String(tipPercent)}
              onChange={(e) => {
                if (e.target.value === "custom") {
                  setIsCustom(true);
                } else {
                  setIsCustom(false);
                  setTipPercent(Number(e.target.value));
                }
              }}
            >
              {TIP_PRESETS.map((p) => (
                <option key={p} value={p}>
                  {p}%
                </option>
              ))}
              <option value="custom">{t.customLabel}</option>
            </select>
          </label>
          {isCustom && (
            <label className="tool-field">
              <span>{t.customLabel}</span>
              <input type="number" value={customPercent} onChange={(e) => setCustomPercent(e.target.value)} />
            </label>
          )}
          <label className="tool-field">
            <span>{t.peopleLabel}</span>
            <input
              type="number"
              min={1}
              value={people}
              onChange={(e) => setPeople(Math.max(1, Number(e.target.value) || 1))}
            />
          </label>
        </div>

        <label className="tool-field tool-checkbox-field" style={{ marginTop: "16px", flexDirection: "row", alignItems: "center" }}>
          <input type="checkbox" checked={roundUp} onChange={(e) => setRoundUp(e.target.checked)} />
          <span>{t.roundUpLabel}</span>
        </label>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {result ? (
          <div className="tool-combined-results">
            <section>
              <h3 className="m-0 mb-1 text-2xl font-bold text-gray-800">{fmt(result.perPerson)}</h3>
              <p style={{ margin: "0 0 14px", fontSize: "14px", color: "var(--text-secondary)" }}>{t.perPersonSuffix}</p>
              <p style={{ margin: 0 }}>
                <strong>{t.perPerson}:</strong> {fmt(result.perPerson)}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.tip}:</strong> {fmt(result.tipAmount)}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.total}:</strong> {fmt(result.total)}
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
