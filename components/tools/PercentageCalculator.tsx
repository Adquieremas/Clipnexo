"use client";

import { useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    percentOfTitle: "Porcentaje de un número",
    percentOfPrefix: "¿Cuánto es",
    percentOfMid: "% de",
    whatPercentTitle: "Qué porcentaje es",
    whatPercentPrefix: "¿",
    whatPercentMid: "qué % de",
    whatPercentSuffix: "?",
    changeTitle: "Cambio porcentual",
    changeFrom: "De",
    changeTo: "a",
    increaseTitle: "Aumento / disminución",
    increaseMid: "cambia un",
    increaseSuffix: "%",
    differenceTitle: "Diferencia porcentual",
    differenceBetween: "Entre",
    differenceAnd: "y",
    marginTitle: "Margen y markup",
    marginCost: "Costo",
    marginPrice: "precio de venta",
    marginResult: (margin: string, markup: string) => `${margin}% de margen · ${markup}% de markup`,
    resultPrefix: "=",
  },
  en: {
    percentOfTitle: "Percent of a number",
    percentOfPrefix: "What is",
    percentOfMid: "% of",
    whatPercentTitle: "What percent is",
    whatPercentPrefix: "",
    whatPercentMid: "what % of",
    whatPercentSuffix: "?",
    changeTitle: "Percentage change",
    changeFrom: "From",
    changeTo: "to",
    increaseTitle: "Increase / decrease",
    increaseMid: "changed by",
    increaseSuffix: "%",
    differenceTitle: "Percentage difference",
    differenceBetween: "Between",
    differenceAnd: "and",
    marginTitle: "Margin & markup",
    marginCost: "Cost",
    marginPrice: "price",
    marginResult: (margin: string, markup: string) => `${margin}% margin · ${markup}% markup`,
    resultPrefix: "=",
  },
  pt: {
    percentOfTitle: "Porcentagem de um número",
    percentOfPrefix: "Quanto é",
    percentOfMid: "% de",
    whatPercentTitle: "Que porcentagem é",
    whatPercentPrefix: "",
    whatPercentMid: "que % de",
    whatPercentSuffix: "?",
    changeTitle: "Mudança percentual",
    changeFrom: "De",
    changeTo: "para",
    increaseTitle: "Aumento / diminuição",
    increaseMid: "mudou",
    increaseSuffix: "%",
    differenceTitle: "Diferença percentual",
    differenceBetween: "Entre",
    differenceAnd: "e",
    marginTitle: "Margem e markup",
    marginCost: "Custo",
    marginPrice: "preço de venda",
    marginResult: (margin: string, markup: string) => `${margin}% de margem · ${markup}% de markup`,
    resultPrefix: "=",
  },
} as const;

function fmt(n: number): string {
  if (!Number.isFinite(n)) return "—";
  return (Math.round(n * 100) / 100).toLocaleString(undefined, { maximumFractionDigits: 2 });
}

export default function PercentageCalculator({ lang }: Props) {
  const t = COPY[lang];

  const [poX, setPoX] = useState(15);
  const [poY, setPoY] = useState(240);

  const [wpX, setWpX] = useState(36);
  const [wpY, setWpY] = useState(240);

  const [chFrom, setChFrom] = useState(80);
  const [chTo, setChTo] = useState(100);

  const [incX, setIncX] = useState(120);
  const [incPct, setIncPct] = useState(20);

  const [diffA, setDiffA] = useState(90);
  const [diffB, setDiffB] = useState(110);

  const [cost, setCost] = useState(60);
  const [price, setPrice] = useState(100);

  const percentOfResult = (poX / 100) * poY;
  const whatPercentResult = wpY !== 0 ? (wpX / wpY) * 100 : NaN;
  const changeResult = chFrom !== 0 ? ((chTo - chFrom) / chFrom) * 100 : NaN;
  const increaseResult = incX * (1 + incPct / 100);
  const diffResult = diffA + diffB !== 0 ? (Math.abs(diffA - diffB) / ((diffA + diffB) / 2)) * 100 : NaN;
  const marginResult = price !== 0 ? ((price - cost) / price) * 100 : NaN;
  const markupResult = cost !== 0 ? ((price - cost) / cost) * 100 : NaN;

  return (
    <div className="tool-card">
      <div className="tool-combined-results">
        <section>
          <h3 className="m-0 mb-2 text-base font-bold text-gray-800">{t.percentOfTitle}</h3>
          <div className="flex items-center gap-2" style={{ flexWrap: "wrap" }}>
            <span>{t.percentOfPrefix}</span>
            <input type="number" value={poX} onChange={(e) => setPoX(Number(e.target.value) || 0)} style={{ width: "90px" }} />
            <span>{t.percentOfMid}</span>
            <input type="number" value={poY} onChange={(e) => setPoY(Number(e.target.value) || 0)} style={{ width: "90px" }} />
            <strong>{t.resultPrefix} {fmt(percentOfResult)}</strong>
          </div>
        </section>

        <section style={{ marginTop: "20px" }}>
          <h3 className="m-0 mb-2 text-base font-bold text-gray-800">{t.whatPercentTitle}</h3>
          <div className="flex items-center gap-2" style={{ flexWrap: "wrap" }}>
            <input type="number" value={wpX} onChange={(e) => setWpX(Number(e.target.value) || 0)} style={{ width: "90px" }} />
            <span>{t.whatPercentMid}</span>
            <input type="number" value={wpY} onChange={(e) => setWpY(Number(e.target.value) || 0)} style={{ width: "90px" }} />
            <span>{t.whatPercentSuffix}</span>
            <strong>{t.resultPrefix} {fmt(whatPercentResult)}%</strong>
          </div>
        </section>

        <section style={{ marginTop: "20px" }}>
          <h3 className="m-0 mb-2 text-base font-bold text-gray-800">{t.changeTitle}</h3>
          <div className="flex items-center gap-2" style={{ flexWrap: "wrap" }}>
            <span>{t.changeFrom}</span>
            <input type="number" value={chFrom} onChange={(e) => setChFrom(Number(e.target.value) || 0)} style={{ width: "90px" }} />
            <span>{t.changeTo}</span>
            <input type="number" value={chTo} onChange={(e) => setChTo(Number(e.target.value) || 0)} style={{ width: "90px" }} />
            <strong>{t.resultPrefix} {fmt(changeResult)}%</strong>
          </div>
        </section>

        <section style={{ marginTop: "20px" }}>
          <h3 className="m-0 mb-2 text-base font-bold text-gray-800">{t.increaseTitle}</h3>
          <div className="flex items-center gap-2" style={{ flexWrap: "wrap" }}>
            <input type="number" value={incX} onChange={(e) => setIncX(Number(e.target.value) || 0)} style={{ width: "90px" }} />
            <span>{t.increaseMid}</span>
            <input type="number" value={incPct} onChange={(e) => setIncPct(Number(e.target.value) || 0)} style={{ width: "90px" }} />
            <span>{t.increaseSuffix}</span>
            <strong>{t.resultPrefix} {fmt(increaseResult)}</strong>
          </div>
        </section>

        <section style={{ marginTop: "20px" }}>
          <h3 className="m-0 mb-2 text-base font-bold text-gray-800">{t.differenceTitle}</h3>
          <div className="flex items-center gap-2" style={{ flexWrap: "wrap" }}>
            <span>{t.differenceBetween}</span>
            <input type="number" value={diffA} onChange={(e) => setDiffA(Number(e.target.value) || 0)} style={{ width: "90px" }} />
            <span>{t.differenceAnd}</span>
            <input type="number" value={diffB} onChange={(e) => setDiffB(Number(e.target.value) || 0)} style={{ width: "90px" }} />
            <strong>{t.resultPrefix} {fmt(diffResult)}%</strong>
          </div>
        </section>

        <section style={{ marginTop: "20px" }}>
          <h3 className="m-0 mb-2 text-base font-bold text-gray-800">{t.marginTitle}</h3>
          <div className="flex items-center gap-2" style={{ flexWrap: "wrap" }}>
            <span>{t.marginCost}</span>
            <input type="number" value={cost} onChange={(e) => setCost(Number(e.target.value) || 0)} style={{ width: "90px" }} />
            <span>{t.marginPrice}</span>
            <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value) || 0)} style={{ width: "90px" }} />
            <strong>{t.resultPrefix} {t.marginResult(fmt(marginResult), fmt(markupResult))}</strong>
          </div>
        </section>
      </div>
    </div>
  );
}
