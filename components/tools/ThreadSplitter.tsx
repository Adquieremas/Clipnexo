"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Platform = "x" | "threads" | "bluesky" | "mastodon" | "sms";
type NumberingStyle = "slash" | "paren" | "none";

const PLATFORM_LIMITS: Record<Platform, number> = {
  x: 280,
  threads: 500,
  bluesky: 300,
  mastodon: 500,
  sms: 160,
};

const strings = {
  es: {
    label: "Texto largo",
    placeholder: "Pega o escribe el texto largo que quieres dividir en publicaciones numeradas...",
    platformLabel: "Plataforma",
    platforms: {
      x: "X / Twitter (280)",
      threads: "Threads (500)",
      bluesky: "Bluesky (300)",
      mastodon: "Mastodon (500)",
      sms: "SMS (160)",
    },
    numberingLabel: "Numeración",
    numberingSlash: "1/5",
    numberingParen: "(1/5)",
    numberingNone: "Ninguna",
    copyAll: "Copiar todo",
    copyPost: (n: number) => `Copiar publicación ${n}`,
    postCount: (n: number) => (n === 1 ? "1 publicación" : `${n} publicaciones`),
    limitLabel: (n: number) => `límite de ${n} caracteres`,
    emptyTitle: "Tus publicaciones aparecerán aquí",
    emptyText: "Escribe un texto largo para dividirlo automáticamente en publicaciones numeradas según el límite de cada plataforma.",
    previewLabel: "Vista previa",
  },
  en: {
    label: "Long text",
    placeholder: "Paste or type the long text you want to split into numbered posts...",
    platformLabel: "Platform",
    platforms: {
      x: "X / Twitter (280)",
      threads: "Threads (500)",
      bluesky: "Bluesky (300)",
      mastodon: "Mastodon (500)",
      sms: "SMS (160)",
    },
    numberingLabel: "Numbering",
    numberingSlash: "1/5",
    numberingParen: "(1/5)",
    numberingNone: "None",
    copyAll: "Copy all",
    copyPost: (n: number) => `Copy post ${n}`,
    postCount: (n: number) => (n === 1 ? "1 post" : `${n} posts`),
    limitLabel: (n: number) => `${n} character limit`,
    emptyTitle: "Your posts will appear here",
    emptyText: "Type a long text to automatically split it into numbered posts based on each platform's limit.",
    previewLabel: "Preview",
  },
  pt: {
    label: "Texto longo",
    placeholder: "Cole ou digite o texto longo que deseja dividir em publicações numeradas...",
    platformLabel: "Plataforma",
    platforms: {
      x: "X / Twitter (280)",
      threads: "Threads (500)",
      bluesky: "Bluesky (300)",
      mastodon: "Mastodon (500)",
      sms: "SMS (160)",
    },
    numberingLabel: "Numeração",
    numberingSlash: "1/5",
    numberingParen: "(1/5)",
    numberingNone: "Nenhuma",
    copyAll: "Copiar tudo",
    copyPost: (n: number) => `Copiar publicação ${n}`,
    postCount: (n: number) => (n === 1 ? "1 publicação" : `${n} publicações`),
    limitLabel: (n: number) => `limite de ${n} caracteres`,
    emptyTitle: "Suas publicações aparecerão aqui",
    emptyText: "Digite um texto longo para dividi-lo automaticamente em publicações numeradas de acordo com o limite de cada plataforma.",
    previewLabel: "Visualização",
  },
} as const;

const SUFFIX_RESERVE: Record<NumberingStyle, number> = {
  slash: 6,
  paren: 8,
  none: 0,
};

function splitIntoSentences(text: string): string[] {
  return text
    .trim()
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function packSentences(sentences: string[], effectiveLimit: number): string[] {
  const posts: string[] = [];
  let current = "";

  const pushCurrent = () => {
    if (current) posts.push(current);
    current = "";
  };

  for (const sentence of sentences) {
    const candidate = current ? `${current} ${sentence}` : sentence;
    if (candidate.length <= effectiveLimit) {
      current = candidate;
      continue;
    }

    pushCurrent();

    if (sentence.length <= effectiveLimit) {
      current = sentence;
      continue;
    }

    const words = sentence.split(/\s+/);
    let chunk = "";
    for (const word of words) {
      const wordCandidate = chunk ? `${chunk} ${word}` : word;
      if (wordCandidate.length <= effectiveLimit) {
        chunk = wordCandidate;
      } else {
        if (chunk) posts.push(chunk);
        chunk = word;
      }
    }
    current = chunk;
  }

  pushCurrent();
  return posts;
}

function applyNumbering(posts: string[], style: NumberingStyle): string[] {
  if (style === "none" || posts.length === 0) return posts;
  const total = posts.length;
  return posts.map((post, idx) => {
    const n = idx + 1;
    return style === "slash" ? `${post} ${n}/${total}` : `${post} (${n}/${total})`;
  });
}

export default function ThreadSplitter({ lang }: Props) {
  const t = strings[lang];
  const [text, setText] = useState("");
  const [platform, setPlatform] = useState<Platform>("x");
  const [numbering, setNumbering] = useState<NumberingStyle>("slash");

  const limit = PLATFORM_LIMITS[platform];

  const posts = useMemo(() => {
    if (!text.trim()) return [];
    const sentences = splitIntoSentences(text);
    const effectiveLimit = Math.max(1, limit - SUFFIX_RESERVE[numbering]);
    const rawPosts = packSentences(sentences, effectiveLimit);
    return applyNumbering(rawPosts, numbering);
  }, [text, limit, numbering]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
      <div className="tool-grid">
        <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
          <span>{t.label}</span>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t.placeholder}
            className="w-full h-40 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
          />
        </label>

        <label className="tool-field">
          <span>{t.platformLabel}</span>
          <select value={platform} onChange={(e) => setPlatform(e.target.value as Platform)}>
            {(Object.keys(PLATFORM_LIMITS) as Platform[]).map((p) => (
              <option key={p} value={p}>
                {t.platforms[p]}
              </option>
            ))}
          </select>
        </label>

        <label className="tool-field">
          <span>{t.numberingLabel}</span>
          <select value={numbering} onChange={(e) => setNumbering(e.target.value as NumberingStyle)}>
            <option value="slash">{t.numberingSlash}</option>
            <option value="paren">{t.numberingParen}</option>
            <option value="none">{t.numberingNone}</option>
          </select>
        </label>
      </div>
      </div>

      <div className="tool-preview-col">
      <div className="tool-preview-label">
        <span>{t.previewLabel}</span>
      </div>
      {posts.length > 0 ? (
        <div className="tool-combined-results">
          <section>
            <div className="flex justify-between items-center mb-2">
              <h3 className="m-0 text-xl font-bold text-gray-800">
                {t.postCount(posts.length)} · {t.limitLabel(limit)}
              </h3>
              <CopyButton text={posts.join("\n\n")} label={t.copyAll} copiedLabel={t.copyAll} />
            </div>
            {posts.map((post, idx) => (
              <div
                key={idx}
                style={{
                  marginBottom: "10px",
                  padding: "12px 16px",
                  borderRadius: "8px",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                }}
              >
                <div className="flex justify-between items-center mb-1">
                  <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
                    {post.length}/{limit}
                  </span>
                  <CopyButton text={post} label={t.copyPost(idx + 1)} copiedLabel={t.copyPost(idx + 1)} />
                </div>
                <p style={{ margin: 0, fontSize: "15px", whiteSpace: "pre-wrap" }}>{post}</p>
              </div>
            ))}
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
