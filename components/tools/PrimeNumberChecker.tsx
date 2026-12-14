"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    numberLabel: "Número",
    isPrime: "Es un número primo",
    isComposite: "No es un número primo",
    factorsLabel: "Factorización en primos",
    prevPrimeLabel: "Primo anterior",
    nextPrimeLabel: "Primo siguiente",
    none: "No hay",
    invalid: "Escribe un número entero mayor que 1.",
    previewLabel: "Vista previa",
  },
  en: {
    numberLabel: "Number",
    isPrime: "Is a prime number",
    isComposite: "Is not a prime number",
    factorsLabel: "Prime factorization",
    prevPrimeLabel: "Previous prime",
    nextPrimeLabel: "Next prime",
    none: "None",
    invalid: "Type a whole number greater than 1.",
    previewLabel: "Preview",
  },
  pt: {
    numberLabel: "Número",
    isPrime: "É um número primo",
    isComposite: "Não é um número primo",
    factorsLabel: "Fatoração em primos",
    prevPrimeLabel: "Primo anterior",
    nextPrimeLabel: "Primo seguinte",
    none: "Nenhum",
    invalid: "Digite um número inteiro maior que 1.",
    previewLabel: "Visualização",
  },
} as const;

function isPrime(n: number): boolean {
  if (n < 2) return false;
  if (n < 4) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function primeFactors(n: number): number[] {
  const factors: number[] = [];
  let remaining = n;
  let divisor = 2;
  while (divisor * divisor <= remaining) {
    while (remaining % divisor === 0) {
      factors.push(divisor);
      remaining /= divisor;
    }
    divisor += 1;
  }
  if (remaining > 1) factors.push(remaining);
  return factors;
}

function previousPrime(n: number): number | null {
  for (let i = n - 1; i >= 2; i -= 1) {
    if (isPrime(i)) return i;
  }
  return null;
}

function nextPrime(n: number): number {
  let i = n + 1;
  while (!isPrime(i)) i += 1;
  return i;
}

export default function PrimeNumberChecker({ lang }: Props) {
  const t = COPY[lang];
  const [input, setInput] = useState("97");

  const result = useMemo(() => {
    const n = Number(input);
    if (!Number.isFinite(n) || !Number.isInteger(n) || n < 2 || n > 1_000_000_000) return null;

    const prime = isPrime(n);
    return {
      n,
      prime,
      factors: primeFactors(n),
      prev: previousPrime(n),
      next: nextPrime(n),
    };
  }, [input]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.numberLabel}</span>
            <input type="number" value={input} onChange={(e) => setInput(e.target.value)} min={2} />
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
                {result.prime ? t.isPrime : t.isComposite}
              </h3>
              <p style={{ margin: "8px 0 0" }}>
                <strong>{t.factorsLabel}:</strong> {result.factors.join(" × ")}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.prevPrimeLabel}:</strong> {result.prev ?? t.none}
              </p>
              <p style={{ margin: "4px 0 0" }}>
                <strong>{t.nextPrimeLabel}:</strong> {result.next}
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
