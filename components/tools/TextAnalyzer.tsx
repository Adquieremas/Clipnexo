"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const SPEAKING_WPM = 150;

const STOPWORDS: Record<SupportedLang, Set<string>> = {
  es: new Set(
    "el la los las un una unos unas de del al a en y o u que es son ser fue fueron era eran se su sus lo le les me mi mis tu tus te nos nuestro nuestra con por para sin sobre entre desde hasta hacia como pero si no ya muy mas más este esta estos estas ese esa esos esas también porque cuando donde quien quienes cual cuales todo toda todos todas otro otra otros otras uno eso esto aquí allí ahí tan tanto cada sí".split(
      " "
    )
  ),
  en: new Set(
    "the a an and or of to in on at for with as by from is are was were be been being have has had do does did will would shall should can could may might must this that these those it its i you he she we they them his her their our your my not no so but if then than too very just about into over after before".split(
      " "
    )
  ),
  pt: new Set(
    "o a os as um uma uns umas de do da dos das em no na nos nas e ou que é são ser foi foram era eram se seu sua seus suas lhe lhes me meu minha meus minhas teu tua teus tuas te nosso nossa com por para sem sobre entre desde até como mas não já muito mais este esta estes estas esse essa esses essas também porque quando onde quem qual quais todo toda todos todas outro outra outros outras isso isto aqui ali tão tanto cada sim".split(
      " "
    )
  ),
};

const COPY = {
  es: {
    inputLabel: "Tu texto",
    inputPlaceholder: "Pega o escribe el texto que quieres analizar...",
    speedLabel: "Velocidad de lectura (palabras por minuto)",
    counts: "Conteo",
    words: "Palabras",
    characters: "Caracteres",
    withoutSpaces: (n: number) => `${n.toLocaleString()} sin espacios`,
    sentences: "Oraciones",
    paragraphs: "Párrafos",
    lines: "Líneas",
    uniqueWords: "Palabras únicas",
    bytes: "Bytes (UTF-8)",
    readability: "Legibilidad",
    readingTime: "Tiempo de lectura",
    speakingTime: "Tiempo hablado",
    avgSentence: "Promedio por oración",
    avgSentenceUnit: (n: string) => `${n} palabras`,
    avgWord: "Promedio por palabra",
    avgWordUnit: (n: string) => `${n} caracteres`,
    longestWord: "Palabra más larga",
    frequentWords: "Palabras más frecuentes",
    frequentHint: "Se excluyen palabras comunes como \"el\" y \"de\".",
    count: "veces",
    emptyTitle: "Tus estadísticas aparecerán aquí",
    emptyText: "Escribe o pega un texto para ver el conteo de palabras, tiempo de lectura y más.",
    sec: "seg",
    min: "min",
    previewLabel: "Vista previa",
  },
  en: {
    inputLabel: "Your text",
    inputPlaceholder: "Paste or type the text you want to analyze...",
    speedLabel: "Reading speed (words per minute)",
    counts: "Counts",
    words: "Words",
    characters: "Characters",
    withoutSpaces: (n: number) => `${n.toLocaleString()} without spaces`,
    sentences: "Sentences",
    paragraphs: "Paragraphs",
    lines: "Lines",
    uniqueWords: "Unique words",
    bytes: "Bytes (UTF-8)",
    readability: "Readability",
    readingTime: "Reading time",
    speakingTime: "Speaking time",
    avgSentence: "Avg sentence",
    avgSentenceUnit: (n: string) => `${n} words`,
    avgWord: "Avg word",
    avgWordUnit: (n: string) => `${n} chars`,
    longestWord: "Longest word",
    frequentWords: "Most frequent words",
    frequentHint: "Common words like \"the\" and \"and\" are excluded.",
    count: "times",
    emptyTitle: "Your statistics will appear here",
    emptyText: "Type or paste a text to see word count, reading time and more.",
    sec: "sec",
    min: "min",
    previewLabel: "Preview",
  },
  pt: {
    inputLabel: "Seu texto",
    inputPlaceholder: "Cole ou digite o texto que deseja analisar...",
    speedLabel: "Velocidade de leitura (palavras por minuto)",
    counts: "Contagem",
    words: "Palavras",
    characters: "Caracteres",
    withoutSpaces: (n: number) => `${n.toLocaleString()} sem espaços`,
    sentences: "Frases",
    paragraphs: "Parágrafos",
    lines: "Linhas",
    uniqueWords: "Palavras únicas",
    bytes: "Bytes (UTF-8)",
    readability: "Legibilidade",
    readingTime: "Tempo de leitura",
    speakingTime: "Tempo falado",
    avgSentence: "Média por frase",
    avgSentenceUnit: (n: string) => `${n} palavras`,
    avgWord: "Média por palavra",
    avgWordUnit: (n: string) => `${n} caracteres`,
    longestWord: "Palavra mais longa",
    frequentWords: "Palavras mais frequentes",
    frequentHint: "Palavras comuns como \"o\" e \"de\" são excluídas.",
    count: "vezes",
    emptyTitle: "Suas estatísticas aparecerão aqui",
    emptyText: "Digite ou cole um texto para ver a contagem de palavras, tempo de leitura e mais.",
    sec: "seg",
    min: "min",
    previewLabel: "Visualização",
  },
} as const;

function formatDuration(totalSeconds: number, sec: string, min: string): string {
  const rounded = Math.round(totalSeconds);
  if (rounded < 60) return `${rounded} ${sec}`;
  const minutes = Math.floor(rounded / 60);
  const seconds = rounded % 60;
  if (seconds === 0) return `${minutes} ${min}`;
  return `${minutes} ${min} ${seconds} ${sec}`;
}

function normalizeWord(word: string): string {
  return word
    .toLowerCase()
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
}

export default function TextAnalyzer({ lang }: Props) {
  const t = COPY[lang];
  const [input, setInput] = useState("");
  const [wpm, setWpm] = useState(238);

  const stats = useMemo(() => {
    if (!input.trim()) return null;

    const rawWords = input.split(/\s+/).filter((w) => w.length > 0);
    const wordCount = rawWords.length;
    const characters = input.length;
    const charactersNoSpaces = input.replace(/\s/g, "").length;
    const bytes = new TextEncoder().encode(input).length;
    const lineArray = input.split("\n");
    const lineCount = lineArray.length;

    const sentenceMatches = input.match(/[^.!?]+[.!?]+/g);
    const sentenceCount = sentenceMatches && sentenceMatches.length > 0 ? sentenceMatches.length : wordCount > 0 ? 1 : 0;

    const paragraphs = input.split(/\n\s*\n/).map((p) => p.trim()).filter((p) => p.length > 0);
    const paragraphCount = paragraphs.length > 0 ? paragraphs.length : wordCount > 0 ? 1 : 0;

    const normalizedWords = rawWords.map(normalizeWord).filter((w) => w.length > 0);
    const uniqueWords = new Set(normalizedWords).size;

    let longestWord = "";
    for (const w of normalizedWords) {
      if (w.length > longestWord.length) longestWord = w;
    }

    const totalWordChars = normalizedWords.reduce((sum, w) => sum + w.length, 0);
    const avgWordLength = normalizedWords.length > 0 ? totalWordChars / normalizedWords.length : 0;
    const avgSentenceLength = sentenceCount > 0 ? wordCount / sentenceCount : 0;

    const readingSeconds = wpm > 0 ? (wordCount / wpm) * 60 : 0;
    const speakingSeconds = (wordCount / SPEAKING_WPM) * 60;

    const frequency = new Map<string, number>();
    for (const w of normalizedWords) {
      if (w.length < 3 || STOPWORDS[lang].has(w) || /^\d+$/.test(w)) continue;
      frequency.set(w, (frequency.get(w) ?? 0) + 1);
    }
    const frequentWords = [...frequency.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 12);

    return {
      wordCount,
      characters,
      charactersNoSpaces,
      bytes,
      lineCount,
      sentenceCount,
      paragraphCount,
      uniqueWords,
      longestWord,
      avgWordLength,
      avgSentenceLength,
      readingSeconds,
      speakingSeconds,
      frequentWords,
    };
  }, [input, wpm, lang]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.inputLabel}</span>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.inputPlaceholder}
              className="w-full h-48 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            />
          </label>
          <label className="tool-field">
            <span>{t.speedLabel}</span>
            <input
              type="number"
              min={1}
              value={wpm}
              onChange={(e) => setWpm(Math.max(1, Number(e.target.value) || 1))}
            />
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
      <div className="tool-preview-label">
        <span>{t.previewLabel}</span>
      </div>
      {stats ? (
        <div className="tool-combined-results">
          <section>
            <h3 className="m-0 mb-2 text-base font-bold text-gray-800">{t.counts}</h3>
            <p style={{ margin: 0 }}>
              <strong>{t.words}:</strong> {stats.wordCount.toLocaleString()}
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.characters}:</strong> {stats.characters.toLocaleString()} ({t.withoutSpaces(stats.charactersNoSpaces)})
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.sentences}:</strong> {stats.sentenceCount}
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.paragraphs}:</strong> {stats.paragraphCount}
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.lines}:</strong> {stats.lineCount}
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.uniqueWords}:</strong> {stats.uniqueWords}
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.bytes}:</strong> {stats.bytes.toLocaleString()}
            </p>
          </section>
          <section>
            <h3 className="m-0 mb-2 text-base font-bold text-gray-800">{t.readability}</h3>
            <p style={{ margin: 0 }}>
              <strong>{t.readingTime}:</strong> {formatDuration(stats.readingSeconds, t.sec, t.min)}
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.speakingTime}:</strong> {formatDuration(stats.speakingSeconds, t.sec, t.min)}
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.avgSentence}:</strong> {t.avgSentenceUnit(stats.avgSentenceLength.toFixed(1))}
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.avgWord}:</strong> {t.avgWordUnit(stats.avgWordLength.toFixed(1))}
            </p>
            <p style={{ margin: "4px 0 0" }}>
              <strong>{t.longestWord}:</strong> {stats.longestWord || "-"}
            </p>
          </section>
          {stats.frequentWords.length > 0 && (
            <section style={{ gridColumn: "1 / -1" }}>
              <h3 className="m-0 mb-1 text-base font-bold text-gray-800">{t.frequentWords}</h3>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.frequentHint}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {stats.frequentWords.map(([word, count]) => (
                  <span
                    key={word}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "999px",
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      fontSize: "13px",
                    }}
                  >
                    {word} · {count} {t.count}
                  </span>
                ))}
              </div>
            </section>
          )}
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
