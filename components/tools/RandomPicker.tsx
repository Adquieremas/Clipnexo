"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    entriesLabel: "Entradas (una por línea)",
    entriesPlaceholder: "Ana\nLuis\nMaria\nPedro\nSofia\nCarlos",
    howManyLabel: "Cuántos elegir",
    pick: "Elegir",
    shuffleAll: "Mezclar todas",
    copy: "Copiar",
    copied: "Copiado",
    copyAll: "Copiar todo",
    entryCount: (n: number) => (n === 1 ? "1 entrada" : `${n} entradas`),
    emptyTitle: "Pulsa Elegir o Mezclar todas",
    emptyText: "Escribe una entrada por línea (nombres, números de boleto, lo que necesites para tu sorteo o giveaway) y pulsa un botón para obtener un resultado aleatorio justo.",
    footer: "Generado en este dispositivo con crypto.getRandomValues. Nada se guarda ni se transmite.",
    previewLabel: "Vista previa",
  },
  en: {
    entriesLabel: "Entries (one per line)",
    entriesPlaceholder: "Ana\nLuis\nMaria\nPedro\nSofia\nCarlos",
    howManyLabel: "How many to pick",
    pick: "Pick",
    shuffleAll: "Shuffle all",
    copy: "Copy",
    copied: "Copied",
    copyAll: "Copy all",
    entryCount: (n: number) => (n === 1 ? "1 entry" : `${n} entries`),
    emptyTitle: "Press Pick or Shuffle all",
    emptyText: "Type one entry per line (names, ticket numbers, anything for your raffle or giveaway) and press a button to get a fair random result.",
    footer: "Generated on this device with the Web Crypto CSPRNG. Nothing is stored or transmitted.",
    previewLabel: "Preview",
  },
  pt: {
    entriesLabel: "Entradas (uma por linha)",
    entriesPlaceholder: "Ana\nLuis\nMaria\nPedro\nSofia\nCarlos",
    howManyLabel: "Quantos escolher",
    pick: "Escolher",
    shuffleAll: "Misturar todas",
    copy: "Copiar",
    copied: "Copiado",
    copyAll: "Copiar tudo",
    entryCount: (n: number) => (n === 1 ? "1 entrada" : `${n} entradas`),
    emptyTitle: "Clique em Escolher ou Misturar todas",
    emptyText: "Digite uma entrada por linha (nomes, números de rifa, o que precisar para seu sorteio ou giveaway) e clique em um botão para obter um resultado aleatório justo.",
    footer: "Gerado neste dispositivo com o CSPRNG do Web Crypto. Nada é armazenado ou transmitido.",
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

function secureShuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export default function RandomPicker({ lang }: Props) {
  const t = COPY[lang];
  const [entriesText, setEntriesText] = useState("");
  const [pickCount, setPickCount] = useState(1);
  const [result, setResult] = useState<string[] | null>(null);

  const entries = useMemo(
    () => entriesText.split("\n").filter((line) => line.trim() !== ""),
    [entriesText]
  );

  const handlePick = () => {
    if (entries.length === 0) return;
    const n = Math.min(Math.max(1, pickCount), entries.length);
    setResult(secureShuffle(entries).slice(0, n));
  };

  const handleShuffleAll = () => {
    if (entries.length === 0) return;
    setResult(secureShuffle(entries));
  };

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.entriesLabel}</span>
            <textarea
              value={entriesText}
              onChange={(e) => setEntriesText(e.target.value)}
              placeholder={t.entriesPlaceholder}
              className="w-full h-48 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            />
            <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{t.entryCount(entries.length)}</span>
          </label>

          <label className="tool-field">
            <span>{t.howManyLabel}</span>
            <input
              type="number"
              min={1}
              max={Math.max(1, entries.length)}
              value={pickCount}
              onChange={(e) => setPickCount(Math.max(1, Number(e.target.value) || 1))}
            />
          </label>

          <div className="flex gap-2" style={{ alignItems: "flex-end" }}>
            <button type="button" className="tool-button-secondary" onClick={handlePick} disabled={entries.length === 0}>
              {t.pick}
            </button>
            <button type="button" className="tool-button-secondary" onClick={handleShuffleAll} disabled={entries.length === 0}>
              {t.shuffleAll}
            </button>
          </div>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {result && result.length > 0 ? (
          <div className="tool-combined-results">
            <section>
              {result.length === 1 ? (
                <div className="flex justify-between items-center mb-2">
                  <h3 className="m-0 text-xl font-bold text-gray-800">{result[0]}</h3>
                  <CopyButton text={result[0]} label={t.copy} copiedLabel={t.copied} />
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center mb-2">
                    <h4 style={{ margin: 0, fontSize: "14px", color: "var(--text-secondary)" }}>
                      {t.entryCount(result.length)}
                    </h4>
                    <CopyButton text={result.join("\n")} label={t.copyAll} copiedLabel={t.copied} />
                  </div>
                  {result.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between items-center"
                      style={{
                        padding: "10px 14px",
                        borderRadius: "8px",
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                        marginBottom: "8px",
                      }}
                    >
                      <span>
                        <strong style={{ marginRight: "8px", color: "var(--text-secondary)" }}>{idx + 1}.</strong>
                        {item}
                      </span>
                      <CopyButton text={item} label={t.copy} copiedLabel={t.copied} />
                    </div>
                  ))}
                </>
              )}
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
