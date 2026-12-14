"use client";

import { useEffect, useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Unit = "paragraphs" | "sentences" | "words";

const WORDS = [
  "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit", "sed", "do",
  "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore", "magna", "aliqua", "enim",
  "ad", "minim", "veniam", "quis", "nostrud", "exercitation", "ullamco", "laboris", "nisi", "aliquip",
  "ex", "ea", "commodo", "consequat", "duis", "aute", "irure", "in", "reprehenderit", "voluptate",
  "velit", "esse", "cillum", "dolore", "eu", "fugiat", "nulla", "pariatur", "excepteur", "sint",
  "occaecat", "cupidatat", "non", "proident", "sunt", "culpa", "qui", "officia", "deserunt", "mollit",
  "anim", "id", "est", "laborum", "perspiciatis", "unde", "omnis", "iste", "natus", "error",
  "voluptatem", "accusantium", "doloremque", "laudantium", "totam", "rem", "aperiam", "eaque", "ipsa",
  "quae", "ab", "illo", "inventore", "veritatis", "quasi", "architecto", "beatae", "vitae", "dicta",
  "sunt", "explicabo", "nemo", "ipsam", "quia", "voluptas", "aspernatur", "aut", "odit", "fugit",
  "consequuntur", "magni", "dolores", "eos", "ratione", "sequi", "nesciunt", "neque", "porro",
  "quisquam", "dolorem", "adipisci", "numquam", "eius", "modi", "tempora", "incidunt", "magnam",
  "quaerat", "etiam", "nostrum", "exercitationem", "ullam", "corporis", "suscipit", "laboriosam",
  "aliquid", "commodi", "autem", "vel", "eum", "iure", "quam", "nihil", "molestiae", "illum",
  "facere", "possimus", "assumenda", "repellendus", "temporibus", "quibusdam", "officiis", "debitis",
  "rerum", "necessitatibus", "saepe", "eveniet", "voluptates", "repudiandae", "recusandae", "itaque",
  "earum", "hic", "tenetur", "sapiente", "delectus", "reiciendis", "maiores", "alias", "perferendis",
  "doloribus", "asperiores", "repellat", "minima", "nostrum", "corrupti",
];

const COPY = {
  es: {
    unitLabel: "Generar",
    paragraphs: "Párrafos",
    sentences: "Oraciones",
    words: "Palabras",
    countLabel: "Cantidad",
    startLabel: "Empezar con «Lorem ipsum…»",
    wrapLabel: "Envolver en etiquetas <p>",
    shuffle: "Mezclar",
    copy: "Copiar",
    copied: "Copiado",
    stats: (words: number, chars: number) => `${words} palabras · ${chars} caracteres`,
    emptyTitle: "Tu texto de relleno aparecerá aquí",
    emptyText: "Elige cuántos párrafos, oraciones o palabras necesitas y genera texto de relleno al instante.",
    previewLabel: "Vista previa",
  },
  en: {
    unitLabel: "Generate",
    paragraphs: "Paragraphs",
    sentences: "Sentences",
    words: "Words",
    countLabel: "How many",
    startLabel: "Start with “Lorem ipsum…”",
    wrapLabel: "Wrap in <p> tags",
    shuffle: "Shuffle",
    copy: "Copy",
    copied: "Copied",
    stats: (words: number, chars: number) => `${words} words · ${chars} characters`,
    emptyTitle: "Your placeholder text will appear here",
    emptyText: "Choose how many paragraphs, sentences or words you need and generate placeholder text instantly.",
    previewLabel: "Preview",
  },
  pt: {
    unitLabel: "Gerar",
    paragraphs: "Parágrafos",
    sentences: "Frases",
    words: "Palavras",
    countLabel: "Quantidade",
    startLabel: "Começar com «Lorem ipsum…»",
    wrapLabel: "Envolver em tags <p>",
    shuffle: "Misturar",
    copy: "Copiar",
    copied: "Copiado",
    stats: (words: number, chars: number) => `${words} palavras · ${chars} caracteres`,
    emptyTitle: "Seu texto de preenchimento aparecerá aqui",
    emptyText: "Escolha quantos parágrafos, frases ou palavras precisa e gere texto de preenchimento instantaneamente.",
    previewLabel: "Visualização",
  },
} as const;

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickWord(): string {
  return WORDS[randomInt(0, WORDS.length - 1)];
}

function capitalize(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function buildSentence(wordCount: number): string {
  const words: string[] = [];
  for (let i = 0; i < wordCount; i++) {
    words.push(pickWord());
  }
  if (wordCount > 6 && Math.random() > 0.4) {
    const commaIndex = randomInt(2, wordCount - 3);
    words[commaIndex] = `${words[commaIndex]},`;
  }
  let sentence = words.join(" ");
  sentence = capitalize(sentence) + ".";
  return sentence;
}

function buildParagraph(sentenceCount: number, forceLoremStart: boolean): string {
  const sentences: string[] = [];
  for (let i = 0; i < sentenceCount; i++) {
    sentences.push(buildSentence(randomInt(6, 16)));
  }
  if (forceLoremStart) {
    sentences[0] = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.";
  }
  return sentences.join(" ");
}

function generate(unit: Unit, count: number, startWithLorem: boolean): string[] {
  const safeCount = Math.max(1, Math.min(count, 500));

  if (unit === "words") {
    const words: string[] = [];
    if (startWithLorem) {
      words.push(...["Lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit"].slice(0, safeCount));
    }
    while (words.length < safeCount) {
      words.push(pickWord());
    }
    return [words.slice(0, safeCount).join(" ")];
  }

  if (unit === "sentences") {
    const sentences: string[] = [];
    for (let i = 0; i < safeCount; i++) {
      sentences.push(buildSentence(randomInt(6, 16)));
    }
    if (startWithLorem) {
      sentences[0] = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.";
    }
    return sentences;
  }

  const paragraphs: string[] = [];
  for (let i = 0; i < safeCount; i++) {
    paragraphs.push(buildParagraph(randomInt(3, 7), startWithLorem && i === 0));
  }
  return paragraphs;
}

export default function LoremIpsumGenerator({ lang }: Props) {
  const t = COPY[lang];
  const [unit, setUnit] = useState<Unit>("paragraphs");
  const [count, setCount] = useState(3);
  const [startWithLorem, setStartWithLorem] = useState(true);
  const [wrapInP, setWrapInP] = useState(true);
  const [seed, setSeed] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const blocks = useMemo(() => {
    void seed;
    if (!mounted) return [];
    return generate(unit, count, startWithLorem);
  }, [mounted, unit, count, startWithLorem, seed]);

  const fullText = unit === "paragraphs" ? blocks.join("\n\n") : blocks.join(unit === "sentences" ? " " : " ");
  const wordCount = fullText.trim() ? fullText.trim().split(/\s+/).length : 0;
  const charCount = fullText.length;

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
      <div className="tool-grid">
        <label className="tool-field">
          <span>{t.unitLabel}</span>
          <select value={unit} onChange={(e) => setUnit(e.target.value as Unit)}>
            <option value="paragraphs">{t.paragraphs}</option>
            <option value="sentences">{t.sentences}</option>
            <option value="words">{t.words}</option>
          </select>
        </label>

        <label className="tool-field">
          <span>{t.countLabel}</span>
          <input
            type="number"
            min={1}
            max={500}
            value={count}
            onChange={(e) => setCount(Math.max(1, Number(e.target.value) || 1))}
          />
        </label>

        <label className="tool-field tool-checkbox-field">
          <input type="checkbox" checked={startWithLorem} onChange={(e) => setStartWithLorem(e.target.checked)} />
          <span>{t.startLabel}</span>
        </label>

        {unit === "paragraphs" ? (
          <label className="tool-field tool-checkbox-field">
            <input type="checkbox" checked={wrapInP} onChange={(e) => setWrapInP(e.target.checked)} />
            <span>{t.wrapLabel}</span>
          </label>
        ) : null}
      </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
      {blocks.length > 0 ? (
        <div className="tool-combined-results">
          <section>
            <div className="flex justify-between items-center mb-2">
              <h3 className="m-0 text-xl font-bold text-gray-800">{t.stats(wordCount, charCount)}</h3>
              <div className="flex gap-2">
                <button type="button" className="tool-button-secondary" onClick={() => setSeed((s) => s + 1)}>
                  {t.shuffle}
                </button>
                <CopyButton
                  text={
                    unit === "paragraphs"
                      ? wrapInP
                        ? blocks.map((p) => `<p>${p}</p>`).join("\n")
                        : blocks.join("\n\n")
                      : fullText
                  }
                  label={t.copy}
                  copiedLabel={t.copied}
                />
              </div>
            </div>
            <div
              style={{
                padding: "16px",
                borderRadius: "12px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              {unit === "paragraphs" ? (
                blocks.map((p, idx) => (
                  <p key={idx} style={{ margin: idx === 0 ? "0 0 12px" : "0 0 12px", fontSize: "15px" }}>
                    {p}
                  </p>
                ))
              ) : (
                <p style={{ margin: 0, fontSize: "15px", whiteSpace: "pre-wrap" }}>{fullText}</p>
              )}
            </div>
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
