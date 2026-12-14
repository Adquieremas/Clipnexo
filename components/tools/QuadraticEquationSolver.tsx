"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    aLabel: "Coeficiente a (de x²)",
    bLabel: "Coeficiente b (de x)",
    cLabel: "Término c",
    discriminantLabel: "Discriminante (b² − 4ac)",
    rootsLabel: "Raíces",
    rootsRealLabel: "Dos raíces reales",
    rootsDoubleLabel: "Raíz doble",
    rootsComplexLabel: "Dos raíces complejas",
    invalid: "El coeficiente a no puede ser cero, y todos los valores deben ser números válidos.",
    previewLabel: "Vista previa",
  },
  en: {
    aLabel: "Coefficient a (of x²)",
    bLabel: "Coefficient b (of x)",
    cLabel: "Term c",
    discriminantLabel: "Discriminant (b² − 4ac)",
    rootsLabel: "Roots",
    rootsRealLabel: "Two real roots",
    rootsDoubleLabel: "Double root",
    rootsComplexLabel: "Two complex roots",
    invalid: "Coefficient a can't be zero, and all values must be valid numbers.",
    previewLabel: "Preview",
  },
  pt: {
    aLabel: "Coeficiente a (de x²)",
    bLabel: "Coeficiente b (de x)",
    cLabel: "Termo c",
    discriminantLabel: "Discriminante (b² − 4ac)",
    rootsLabel: "Raízes",
    rootsRealLabel: "Duas raízes reais",
    rootsDoubleLabel: "Raiz dupla",
    rootsComplexLabel: "Duas raízes complexas",
    invalid: "O coeficiente a não pode ser zero, e todos os valores devem ser números válidos.",
    previewLabel: "Visualização",
  },
} as const;

function fmt(n: number): string {
  return (Math.round(n * 10000) / 10000).toString();
}

export default function QuadraticEquationSolver({ lang }: Props) {
  const t = COPY[lang];
  const [a, setA] = useState("1");
  const [b, setB] = useState("-3");
  const [c, setC] = useState("2");

  const result = useMemo(() => {
    const aValue = Number(a);
    const bValue = Number(b);
    const cValue = Number(c);
    if (![aValue, bValue, cValue].every(Number.isFinite) || aValue === 0) return null;

    const discriminant = bValue * bValue - 4 * aValue * cValue;

    if (discriminant > 0) {
      const sqrtD = Math.sqrt(discriminant);
      const x1 = (-bValue + sqrtD) / (2 * aValue);
      const x2 = (-bValue - sqrtD) / (2 * aValue);
      return { discriminant, type: "real" as const, x1, x2 };
    }
    if (discriminant === 0) {
      const x = -bValue / (2 * aValue);
      return { discriminant, type: "double" as const, x };
    }
    const realPart = -bValue / (2 * aValue);
    const imaginaryPart = Math.sqrt(-discriminant) / (2 * aValue);
    return { discriminant, type: "complex" as const, realPart, imaginaryPart };
  }, [a, b, c]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.aLabel}</span>
            <input type="number" value={a} onChange={(e) => setA(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.bLabel}</span>
            <input type="number" value={b} onChange={(e) => setB(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.cLabel}</span>
            <input type="number" value={c} onChange={(e) => setC(e.target.value)} />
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
              <p style={{ margin: 0 }}>
                <strong>{t.discriminantLabel}:</strong> {fmt(result.discriminant)}
              </p>
              {result.type === "real" && (
                <>
                  <p style={{ margin: "8px 0 0", fontSize: "13px", color: "var(--text-secondary)" }}>{t.rootsRealLabel}</p>
                  <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">
                    x₁ = {fmt(result.x1)}, x₂ = {fmt(result.x2)}
                  </h3>
                </>
              )}
              {result.type === "double" && (
                <>
                  <p style={{ margin: "8px 0 0", fontSize: "13px", color: "var(--text-secondary)" }}>{t.rootsDoubleLabel}</p>
                  <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">x = {fmt(result.x)}</h3>
                </>
              )}
              {result.type === "complex" && (
                <>
                  <p style={{ margin: "8px 0 0", fontSize: "13px", color: "var(--text-secondary)" }}>{t.rootsComplexLabel}</p>
                  <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">
                    x = {fmt(result.realPart)} ± {fmt(result.imaginaryPart)}i
                  </h3>
                </>
              )}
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
