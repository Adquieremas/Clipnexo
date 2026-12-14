"use client";

import { useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Mode = "full" | "first" | "last" | "username";

const FIRST_NAMES = [
  "Sophie", "Emma", "Katherine", "Alan", "Omar", "Liam", "Nadia", "Grace", "Arjun", "Mateo",
  "Frances", "Amara", "Lucas", "Mia", "Noah", "Ines", "Diego", "Priya", "Leo", "Hana",
  "Marco", "Yuki", "Kwame", "Elena", "Sam", "Zara", "Theo", "Aisha", "Finn", "Camila",
];

const LAST_NAMES = [
  "Turing", "Hopper", "Müller", "Mensah", "Sharma", "Stroustrup", "Torvalds", "Johnson",
  "Lovelace", "Hamilton", "Ritchie", "Berners-Lee", "Ng", "Kaur", "Oliveira", "Novak",
  "Abara", "Fontaine", "Petrov", "Nakamura", "Costa", "Ferreira", "Haddad", "Allen",
];

const COPY = {
  es: {
    modeLabel: "Tipo",
    modes: { full: "Nombre completo", first: "Nombre", last: "Apellido", username: "Nombre de usuario" },
    howManyLabel: "Cuántos",
    generate: "Generar",
    copyAll: "Copiar todo",
    copy: "Copiar",
    copied: "Copiado",
    resultCount: (n: number) => (n === 1 ? "1 nombre inventado" : `${n} nombres inventados`),
    footer: "Generado con crypto.getRandomValues en este dispositivo. Son nombres inventados, no corresponden a personas reales.",
    emptyTitle: "Pulsa Generar",
    emptyText: "Elige el tipo de nombre y cuántos quieres generar.",
    previewLabel: "Vista previa",
  },
  en: {
    modeLabel: "Type",
    modes: { full: "Full name", first: "First name", last: "Last name", username: "Username" },
    howManyLabel: "How many",
    generate: "Generate",
    copyAll: "Copy all",
    copy: "Copy",
    copied: "Copied",
    resultCount: (n: number) => (n === 1 ? "1 made-up name" : `${n} made-up names`),
    footer: "Generated with the Web Crypto CSPRNG on this device. These are made-up names, not real people.",
    emptyTitle: "Press Generate",
    emptyText: "Choose the name type and how many you want to generate.",
    previewLabel: "Preview",
  },
  pt: {
    modeLabel: "Tipo",
    modes: { full: "Nome completo", first: "Nome", last: "Sobrenome", username: "Nome de usuário" },
    howManyLabel: "Quantos",
    generate: "Gerar",
    copyAll: "Copiar tudo",
    copy: "Copiar",
    copied: "Copiado",
    resultCount: (n: number) => (n === 1 ? "1 nome inventado" : `${n} nomes inventados`),
    footer: "Gerado com o CSPRNG do Web Crypto neste dispositivo. São nomes inventados, não correspondem a pessoas reais.",
    emptyTitle: "Clique em Gerar",
    emptyText: "Escolha o tipo de nome e quantos deseja gerar.",
    previewLabel: "Visualização",
  },
} as const;

function getCrypto(): Crypto | null {
  if (typeof window === "undefined" || !window.crypto) return null;
  return window.crypto;
}

function secureRandomInt(maxExclusive: number): number {
  const c = getCrypto();
  if (!c || maxExclusive <= 0) return 0;
  const array = new Uint32Array(1);
  const limit = Math.floor(0xffffffff / maxExclusive) * maxExclusive;
  let x: number;
  do {
    c.getRandomValues(array);
    x = array[0];
  } while (x >= limit);
  return x % maxExclusive;
}

function pickOne<T>(arr: T[]): T {
  return arr[secureRandomInt(arr.length)];
}

function generateOne(mode: Mode): string {
  const first = pickOne(FIRST_NAMES);
  const last = pickOne(LAST_NAMES);
  if (mode === "first") return first;
  if (mode === "last") return last;
  if (mode === "username") {
    const num = 10 + secureRandomInt(990);
    return `${first.toLowerCase()}_${last.toLowerCase().replace(/[^a-z]/g, "").slice(0, 4)}${num}`;
  }
  return `${first} ${last}`;
}

export default function RandomNameGenerator({ lang }: Props) {
  const t = COPY[lang];
  const [mode, setMode] = useState<Mode>("full");
  const [howMany, setHowMany] = useState(10);
  const [result, setResult] = useState<string[] | null>(null);

  const handleGenerate = () => {
    const count = Math.max(1, Math.min(100, howMany));
    setResult(Array.from({ length: count }, () => generateOne(mode)));
  };

  const resultText = result ? result.join("\n") : "";

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
      <div className="tool-grid">
        <label className="tool-field">
          <span>{t.modeLabel}</span>
          <select value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
            {(Object.keys(t.modes) as Mode[]).map((key) => (
              <option key={key} value={key}>
                {t.modes[key]}
              </option>
            ))}
          </select>
        </label>
        <label className="tool-field">
          <span>{t.howManyLabel}</span>
          <input
            type="number"
            min={1}
            max={100}
            value={howMany}
            onChange={(e) => setHowMany(Math.max(1, Math.min(100, Number(e.target.value) || 1)))}
          />
        </label>
        <button type="button" className="tool-button-secondary" onClick={handleGenerate} style={{ alignSelf: "end" }}>
          {t.generate}
        </button>
      </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
      {result && result.length > 0 ? (
        <div className="tool-combined-results">
          <section>
            <div className="flex justify-between items-center mb-2">
              <p style={{ margin: 0, fontSize: "14px", color: "var(--text-secondary)" }}>{t.resultCount(result.length)}</p>
              <CopyButton text={resultText} label={t.copyAll} copiedLabel={t.copied} />
            </div>
            <ul style={{ margin: "12px 0 0", paddingLeft: 0, listStyle: "none", display: "grid", gap: "6px" }}>
              {result.map((name, i) => (
                <li key={i} className="flex justify-between items-center" style={{ gap: "8px" }}>
                  <span style={{ fontFamily: "monospace", fontSize: "15px" }}>{name}</span>
                  <CopyButton text={name} label={t.copy} copiedLabel={t.copied} />
                </li>
              ))}
            </ul>
            <p style={{ margin: "16px 0 0", fontSize: "12px", color: "var(--text-secondary)" }}>{t.footer}</p>
          </section>
        </div>
      ) : (
        <div className="tool-empty">
          <strong>{t.emptyTitle}</strong>
          <p>{t.emptyText}</p>
        </div>
      )}
      </div>
    </div>
  );
}
