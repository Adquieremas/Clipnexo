"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";
import CopyButton from "./CopyButton";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    numberLabel: "Cantidad",
    resultLabel: "Resultado",
    copy: "Copiar",
    copied: "Copiado",
    invalid: "Escribe un número entre 0 y 999,999,999,999.99.",
    centavo: "centavo",
    centavos: "centavos",
    con: "con",
    previewLabel: "Vista previa",
  },
  en: {
    numberLabel: "Amount",
    resultLabel: "Result",
    copy: "Copy",
    copied: "Copied",
    invalid: "Type a number between 0 and 999,999,999,999.99.",
    centavo: "cent",
    centavos: "cents",
    con: "and",
    previewLabel: "Preview",
  },
  pt: {
    numberLabel: "Quantia",
    resultLabel: "Resultado",
    copy: "Copiar",
    copied: "Copiado",
    invalid: "Digite um número entre 0 e 999.999.999.999,99.",
    centavo: "centavo",
    centavos: "centavos",
    con: "e",
    previewLabel: "Visualização",
  },
} as const;

const ES_UNITS = [
  "cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve",
  "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve",
  "veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve",
];
const ES_TENS: Record<number, string> = { 3: "treinta", 4: "cuarenta", 5: "cincuenta", 6: "sesenta", 7: "setenta", 8: "ochenta", 9: "noventa" };
const ES_HUNDREDS: Record<number, string> = { 2: "doscientos", 3: "trescientos", 4: "cuatrocientos", 5: "quinientos", 6: "seiscientos", 7: "setecientos", 8: "ochocientos", 9: "novecientos" };

function convertTripletEs(n: number): string {
  if (n === 0) return "";
  const hundredsDigit = Math.floor(n / 100);
  const rest = n % 100;
  const parts: string[] = [];
  if (hundredsDigit > 0) {
    parts.push(hundredsDigit === 1 ? (rest === 0 ? "cien" : "ciento") : ES_HUNDREDS[hundredsDigit]);
  }
  if (rest > 0) {
    if (rest <= 29) {
      parts.push(ES_UNITS[rest]);
    } else {
      const tensDigit = Math.floor(rest / 10);
      const unitsDigit = rest % 10;
      parts.push(unitsDigit === 0 ? ES_TENS[tensDigit] : `${ES_TENS[tensDigit]} y ${ES_UNITS[unitsDigit]}`);
    }
  }
  return parts.join(" ");
}

function numberToWordsEs(n: number): string {
  if (n === 0) return "cero";
  const g0 = n % 1000;
  const g1 = Math.floor(n / 1000) % 1000;
  const g2 = Math.floor(n / 1_000_000) % 1000;
  const g3 = Math.floor(n / 1_000_000_000) % 1000;

  const parts: string[] = [];
  if (g3 > 0) parts.push(g3 === 1 ? "mil millones" : `${convertTripletEs(g3)} mil millones`);
  if (g2 > 0) parts.push(g2 === 1 ? "un millón" : `${convertTripletEs(g2)} millones`);
  if (g1 > 0) parts.push(g1 === 1 ? "mil" : `${convertTripletEs(g1)} mil`);
  if (g0 > 0) parts.push(convertTripletEs(g0));
  return parts.join(" ");
}

const EN_ONES = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
  "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen",
];
const EN_TENS: Record<number, string> = { 2: "twenty", 3: "thirty", 4: "forty", 5: "fifty", 6: "sixty", 7: "seventy", 8: "eighty", 9: "ninety" };

function convertTripletEn(n: number): string {
  if (n === 0) return "";
  const hundredsDigit = Math.floor(n / 100);
  const rest = n % 100;
  const parts: string[] = [];
  if (hundredsDigit > 0) parts.push(`${EN_ONES[hundredsDigit]} hundred`);
  if (rest > 0) {
    if (rest < 20) {
      parts.push(EN_ONES[rest]);
    } else {
      const tensDigit = Math.floor(rest / 10);
      const unitsDigit = rest % 10;
      parts.push(unitsDigit === 0 ? EN_TENS[tensDigit] : `${EN_TENS[tensDigit]}-${EN_ONES[unitsDigit]}`);
    }
  }
  return parts.join(" ");
}

function numberToWordsEn(n: number): string {
  if (n === 0) return "zero";
  const g0 = n % 1000;
  const g1 = Math.floor(n / 1000) % 1000;
  const g2 = Math.floor(n / 1_000_000) % 1000;
  const g3 = Math.floor(n / 1_000_000_000) % 1000;

  const parts: string[] = [];
  if (g3 > 0) parts.push(`${convertTripletEn(g3)} billion`);
  if (g2 > 0) parts.push(`${convertTripletEn(g2)} million`);
  if (g1 > 0) parts.push(`${convertTripletEn(g1)} thousand`);
  if (g0 > 0) parts.push(convertTripletEn(g0));
  return parts.join(" ");
}

const PT_ONES = [
  "zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove",
  "dez", "onze", "doze", "treze", "catorze", "quinze", "dezesseis", "dezessete", "dezoito", "dezenove",
];
const PT_TENS: Record<number, string> = { 2: "vinte", 3: "trinta", 4: "quarenta", 5: "cinquenta", 6: "sessenta", 7: "setenta", 8: "oitenta", 9: "noventa" };
const PT_HUNDREDS: Record<number, string> = { 2: "duzentos", 3: "trezentos", 4: "quatrocentos", 5: "quinhentos", 6: "seiscentos", 7: "setecentos", 8: "oitocentos", 9: "novecentos" };

function convertTripletPt(n: number): string {
  if (n === 0) return "";
  const hundredsDigit = Math.floor(n / 100);
  const rest = n % 100;
  const parts: string[] = [];
  if (hundredsDigit > 0) {
    parts.push(hundredsDigit === 1 ? (rest === 0 ? "cem" : "cento") : PT_HUNDREDS[hundredsDigit]);
  }
  if (rest > 0) {
    if (rest < 20) {
      parts.push(PT_ONES[rest]);
    } else {
      const tensDigit = Math.floor(rest / 10);
      const unitsDigit = rest % 10;
      parts.push(unitsDigit === 0 ? PT_TENS[tensDigit] : `${PT_TENS[tensDigit]} e ${PT_ONES[unitsDigit]}`);
    }
  }
  return parts.join(" e ");
}

function numberToWordsPt(n: number): string {
  if (n === 0) return "zero";
  const g0 = n % 1000;
  const g1 = Math.floor(n / 1000) % 1000;
  const g2 = Math.floor(n / 1_000_000) % 1000;
  const g3 = Math.floor(n / 1_000_000_000) % 1000;

  const higherParts: string[] = [];
  if (g3 > 0) higherParts.push(g3 === 1 ? "um bilhão" : `${convertTripletPt(g3)} bilhões`);
  if (g2 > 0) higherParts.push(g2 === 1 ? "um milhão" : `${convertTripletPt(g2)} milhões`);
  if (g1 > 0) higherParts.push(g1 === 1 ? "mil" : `${convertTripletPt(g1)} mil`);

  if (g0 === 0) return higherParts.join(" ");
  if (higherParts.length === 0) return convertTripletPt(g0);

  const joiner = g0 < 100 ? "e" : "";
  return [higherParts.join(" "), joiner, convertTripletPt(g0)].filter(Boolean).join(" ");
}

const CONVERTERS: Record<SupportedLang, (n: number) => string> = {
  es: numberToWordsEs,
  en: numberToWordsEn,
  pt: numberToWordsPt,
};

function capitalize(s: string): string {
  return s.length > 0 ? s[0].toUpperCase() + s.slice(1) : s;
}

export default function NumberToWords({ lang }: Props) {
  const t = COPY[lang];
  const [input, setInput] = useState("1250.75");

  const result = useMemo(() => {
    const trimmed = input.trim();
    if (!/^\d+(\.\d{1,2})?$/.test(trimmed)) return null;

    const [intPart, decPart = ""] = trimmed.split(".");
    const integerValue = Number(intPart);
    if (!Number.isFinite(integerValue) || integerValue > 999_999_999_999) return null;

    const cents = decPart ? Number(decPart.padEnd(2, "0")) : 0;

    const convert = CONVERTERS[lang];
    let text = capitalize(convert(integerValue));
    if (cents > 0) {
      const centsWord = cents === 1 ? t.centavo : t.centavos;
      text += ` ${t.con} ${convert(cents)} ${centsWord}`;
    }
    return text;
  }, [input, lang, t.centavo, t.centavos, t.con]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.numberLabel}</span>
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} inputMode="decimal" />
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
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800" style={{ fontSize: "22px", lineHeight: 1.4 }}>
                {result}
              </h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.resultLabel}</p>
              <CopyButton text={result} label={t.copy} copiedLabel={t.copied} />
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
