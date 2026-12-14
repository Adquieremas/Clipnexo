"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Mode = "words" | "phrases";

const STOPWORDS: Record<SupportedLang, Set<string>> = {
  es: new Set(
    "el la los las un una unos unas de del al a en y o u que es son ser fue fueron era eran se su sus lo le les me mi mis tu tus te nos nuestro nuestra con por para sin sobre entre desde hasta hacia como pero si no ya muy mas más este esta estos estas ese esa esos esas también porque cuando donde quien quienes cual cuales todo toda todos todas otro otra otros otras".split(
      " "
    )
  ),
  en: new Set(
    "the a an and or of to in on at for with as by from is are was were be been being have has had do does did will would shall should can could may might must this that these those it its i you he she we they them his her their our your my not no so but if then than too very just about into over after before".split(
      " "
    )
  ),
  pt: new Set(
    "o a os as um uma uns umas de do da dos das em no na nos nas e ou que é são ser foi foram era eram se seu sua seus suas lhe lhes me meu minha meus minhas teu tua teus tuas te nosso nossa com por para sem sobre entre desde até como mas não já muito mais este esta estes estas esse essa esses essas também porque quando onde quem qual quais todo toda todos todas outro outra outros outras".split(
      " "
    )
  ),
};

const COPY = {
  es: {
    modeWords: "Palabras",
    modePhrases: "Frases",
    inputLabel: "Tu texto",
    inputPlaceholder: "Pega o escribe el texto que quieres revisar...",
    ignoreCommon: "Ignorar palabras comunes (el, y, de...)",
    minLength: "Longitud mínima",
    minWords: "Palabras mínimas por frase",
    doubledTitle: "Dobladas",
    doubledNone: "No se encontraron palabras dobladas consecutivas.",
    wordsTableTitle: "Palabras repetidas",
    phrasesTableTitle: "Frases repetidas",
    count: "VECES",
    word: "PALABRA",
    phrase: "FRASE",
    summaryWords: (words: number, doubled: number) =>
      `${words} ${words === 1 ? "palabra repetida" : "palabras repetidas"} · ${doubled} ${doubled === 1 ? "doblada" : "dobladas"}`,
    summaryPhrases: (phrases: number, doubled: number) =>
      `${phrases} ${phrases === 1 ? "frase repetida" : "frases repetidas"} · ${doubled} ${doubled === 1 ? "doblada" : "dobladas"}`,
    emptyTitle: "Tus resultados aparecerán aquí",
    emptyText: "Pega un texto para encontrar palabras o frases repetidas y dobles accidentales.",
    previewLabel: "Vista previa",
  },
  en: {
    modeWords: "Words",
    modePhrases: "Phrases",
    inputLabel: "Your text",
    inputPlaceholder: "Paste or type the text you want to check...",
    ignoreCommon: "Ignore common words (the, and, of...)",
    minLength: "Min length",
    minWords: "Min words per phrase",
    doubledTitle: "Doubled",
    doubledNone: "No consecutive doubled words found.",
    wordsTableTitle: "Repeated words",
    phrasesTableTitle: "Repeated phrases",
    count: "COUNT",
    word: "WORD",
    phrase: "PHRASE",
    summaryWords: (words: number, doubled: number) =>
      `${words} repeated ${words === 1 ? "word" : "words"} · ${doubled} doubled ${doubled === 1 ? "word" : "words"}`,
    summaryPhrases: (phrases: number, doubled: number) =>
      `${phrases} repeated ${phrases === 1 ? "phrase" : "phrases"} · ${doubled} doubled ${doubled === 1 ? "word" : "words"}`,
    emptyTitle: "Your results will appear here",
    emptyText: "Paste a text to find overused words or phrases and accidental doubles.",
    previewLabel: "Preview",
  },
  pt: {
    modeWords: "Palavras",
    modePhrases: "Frases",
    inputLabel: "Seu texto",
    inputPlaceholder: "Cole ou digite o texto que deseja revisar...",
    ignoreCommon: "Ignorar palavras comuns (o, e, de...)",
    minLength: "Tamanho mínimo",
    minWords: "Palavras mínimas por frase",
    doubledTitle: "Dobradas",
    doubledNone: "Nenhuma palavra dobrada consecutiva encontrada.",
    wordsTableTitle: "Palavras repetidas",
    phrasesTableTitle: "Frases repetidas",
    count: "VEZES",
    word: "PALAVRA",
    phrase: "FRASE",
    summaryWords: (words: number, doubled: number) =>
      `${words} ${words === 1 ? "palavra repetida" : "palavras repetidas"} · ${doubled} ${doubled === 1 ? "dobrada" : "dobradas"}`,
    summaryPhrases: (phrases: number, doubled: number) =>
      `${phrases} ${phrases === 1 ? "frase repetida" : "frases repetidas"} · ${doubled} ${doubled === 1 ? "dobrada" : "dobradas"}`,
    emptyTitle: "Seus resultados aparecerão aqui",
    emptyText: "Cole um texto para encontrar palavras ou frases repetidas e duplicações acidentais.",
    previewLabel: "Visualização",
  },
} as const;

function normalizeWord(word: string): string {
  return word.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
}

export default function DuplicateWordFinder({ lang }: Props) {
  const t = COPY[lang];
  const [mode, setMode] = useState<Mode>("words");
  const [input, setInput] = useState("");
  const [ignoreCommon, setIgnoreCommon] = useState(true);
  const [minLength, setMinLength] = useState(2);
  const [minWords, setMinWords] = useState(2);

  const result = useMemo(() => {
    if (!input.trim()) return null;

    const rawWords = input.split(/\s+/).filter((w) => w.length > 0);
    const normalized = rawWords.map(normalizeWord);

    const doubled: string[] = [];
    let i = 0;
    while (i < rawWords.length - 1) {
      if (normalized[i] && normalized[i] === normalized[i + 1]) {
        doubled.push(`${rawWords[i]} ${rawWords[i + 1]}`);
        i += 2;
      } else {
        i += 1;
      }
    }

    if (mode === "words") {
      const frequency = new Map<string, number>();
      for (const w of normalized) {
        if (w.length < minLength) continue;
        if (ignoreCommon && STOPWORDS[lang].has(w)) continue;
        if (/^\d+$/.test(w)) continue;
        frequency.set(w, (frequency.get(w) ?? 0) + 1);
      }
      const repeated = [...frequency.entries()]
        .filter(([, count]) => count >= 2)
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

      return { doubled, items: repeated };
    }

    const nGramCounts = new Map<string, number>();
    const maxN = Math.min(minWords + 4, normalized.length);
    for (let n = minWords; n <= maxN; n++) {
      for (let start = 0; start + n <= normalized.length; start++) {
        const slice = normalized.slice(start, start + n);
        if (slice.some((w) => w.length === 0)) continue;
        const key = slice.join(" ");
        nGramCounts.set(key, (nGramCounts.get(key) ?? 0) + 1);
      }
    }
    const repeatedPhrases = [...nGramCounts.entries()]
      .filter(([, count]) => count >= 2)
      .sort((a, b) => b[1] - a[1] || b[0].split(" ").length - a[0].split(" ").length)
      .slice(0, 20);

    return { doubled, items: repeatedPhrases };
  }, [input, mode, ignoreCommon, minLength, minWords, lang]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <select value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
              <option value="words">{t.modeWords}</option>
              <option value="phrases">{t.modePhrases}</option>
            </select>
          </label>
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.inputLabel}</span>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.inputPlaceholder}
              className="w-full h-48 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            />
          </label>
          {mode === "words" ? (
            <>
              <label className="tool-field tool-checkbox-field">
                <input type="checkbox" checked={ignoreCommon} onChange={(e) => setIgnoreCommon(e.target.checked)} />
                <span>{t.ignoreCommon}</span>
              </label>
              <label className="tool-field">
                <span>{t.minLength}</span>
                <input
                  type="number"
                  min={1}
                  value={minLength}
                  onChange={(e) => setMinLength(Math.max(1, Number(e.target.value) || 1))}
                />
              </label>
            </>
          ) : (
            <label className="tool-field">
              <span>{t.minWords}</span>
              <input
                type="number"
                min={2}
                value={minWords}
                onChange={(e) => setMinWords(Math.max(2, Number(e.target.value) || 2))}
              />
            </label>
          )}
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {result ? (
          <div className="tool-combined-results">
            <section style={{ gridColumn: "1 / -1" }}>
              <h3 className="m-0 mb-2 text-base font-bold text-gray-800">{t.doubledTitle}</h3>
              {result.doubled.length > 0 ? (
                <p style={{ margin: 0, fontSize: "14px" }}>
                  {result.doubled.map((d) => `"${d}"`).join(", ")}
                </p>
              ) : (
                <p style={{ margin: 0, fontSize: "14px", color: "var(--text-secondary)" }}>{t.doubledNone}</p>
              )}
            </section>
            <section style={{ gridColumn: "1 / -1" }}>
              <h3 className="m-0 mb-2 text-base font-bold text-gray-800">
                {mode === "words" ? t.wordsTableTitle : t.phrasesTableTitle}
              </h3>
              {result.items.length > 0 ? (
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid var(--border)", textAlign: "left" }}>
                      <th style={{ padding: "6px 8px" }}>{t.count}</th>
                      <th style={{ padding: "6px 8px" }}>{mode === "words" ? t.word : t.phrase}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.items.map(([key, count]) => (
                      <tr key={key} style={{ borderBottom: "1px solid var(--border)" }}>
                        <td style={{ padding: "6px 8px" }}>{count}</td>
                        <td style={{ padding: "6px 8px" }}>{key}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p style={{ margin: 0, fontSize: "14px", color: "var(--text-secondary)" }}>-</p>
              )}
              <p style={{ margin: "10px 0 0", fontSize: "13px", color: "var(--text-secondary)" }}>
                {mode === "words"
                  ? t.summaryWords(result.items.length, result.doubled.length)
                  : t.summaryPhrases(result.items.length, result.doubled.length)}
              </p>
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
