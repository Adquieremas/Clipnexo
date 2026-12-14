"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Operation = "add" | "subtract" | "multiply" | "divide";

const COPY = {
  es: {
    fraction1: "Primera fracción",
    fraction2: "Segunda fracción",
    numerator: "Numerador",
    denominator: "Denominador",
    operationLabel: "Operación",
    add: "Suma (+)",
    subtract: "Resta (−)",
    multiply: "Multiplicación (×)",
    divide: "División (÷)",
    resultLabel: "Resultado",
    decimalLabel: "Valor decimal",
    invalid: "Introduce numeradores y denominadores válidos (el denominador no puede ser cero).",
    previewLabel: "Vista previa",
  },
  en: {
    fraction1: "First fraction",
    fraction2: "Second fraction",
    numerator: "Numerator",
    denominator: "Denominator",
    operationLabel: "Operation",
    add: "Addition (+)",
    subtract: "Subtraction (−)",
    multiply: "Multiplication (×)",
    divide: "Division (÷)",
    resultLabel: "Result",
    decimalLabel: "Decimal value",
    invalid: "Enter valid numerators and denominators (the denominator can't be zero).",
    previewLabel: "Preview",
  },
  pt: {
    fraction1: "Primeira fração",
    fraction2: "Segunda fração",
    numerator: "Numerador",
    denominator: "Denominador",
    operationLabel: "Operação",
    add: "Soma (+)",
    subtract: "Subtração (−)",
    multiply: "Multiplicação (×)",
    divide: "Divisão (÷)",
    resultLabel: "Resultado",
    decimalLabel: "Valor decimal",
    invalid: "Informe numeradores e denominadores válidos (o denominador não pode ser zero).",
    previewLabel: "Visualização",
  },
} as const;

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a || 1;
}

export default function FractionCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [n1, setN1] = useState("1");
  const [d1, setD1] = useState("2");
  const [operation, setOperation] = useState<Operation>("add");
  const [n2, setN2] = useState("1");
  const [d2, setD2] = useState("3");

  const result = useMemo(() => {
    const num1 = Number(n1);
    const den1 = Number(d1);
    const num2 = Number(n2);
    const den2 = Number(d2);
    if (![num1, den1, num2, den2].every(Number.isFinite)) return null;
    if (den1 === 0 || den2 === 0) return null;

    let resultNum: number;
    let resultDen: number;

    switch (operation) {
      case "add":
        resultNum = num1 * den2 + num2 * den1;
        resultDen = den1 * den2;
        break;
      case "subtract":
        resultNum = num1 * den2 - num2 * den1;
        resultDen = den1 * den2;
        break;
      case "multiply":
        resultNum = num1 * num2;
        resultDen = den1 * den2;
        break;
      case "divide":
        if (num2 === 0) return null;
        resultNum = num1 * den2;
        resultDen = den1 * num2;
        break;
    }

    if (resultDen < 0) {
      resultNum = -resultNum;
      resultDen = -resultDen;
    }

    const divisor = gcd(resultNum, resultDen);
    const simplifiedNum = resultNum / divisor;
    const simplifiedDen = resultDen / divisor;
    const decimal = resultDen !== 0 ? resultNum / resultDen : 0;

    return { simplifiedNum, simplifiedDen, decimal };
  }, [n1, d1, operation, n2, d2]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.fraction1} — {t.numerator}</span>
            <input type="number" value={n1} onChange={(e) => setN1(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.fraction1} — {t.denominator}</span>
            <input type="number" value={d1} onChange={(e) => setD1(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.operationLabel}</span>
            <select value={operation} onChange={(e) => setOperation(e.target.value as Operation)}>
              <option value="add">{t.add}</option>
              <option value="subtract">{t.subtract}</option>
              <option value="multiply">{t.multiply}</option>
              <option value="divide">{t.divide}</option>
            </select>
          </label>
          <label className="tool-field">
            <span>{t.fraction2} — {t.numerator}</span>
            <input type="number" value={n2} onChange={(e) => setN2(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.fraction2} — {t.denominator}</span>
            <input type="number" value={d2} onChange={(e) => setD2(e.target.value)} />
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
                {result.simplifiedNum} / {result.simplifiedDen}
              </h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.resultLabel}</p>
              <p style={{ margin: 0 }}>
                <strong>{t.decimalLabel}:</strong> {(Math.round(result.decimal * 10000) / 10000).toString()}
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
