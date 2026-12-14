"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type DiffOp = { type: "equal" | "add" | "remove"; value: string };

const COPY = {
  es: {
    original: "Original",
    modified: "Modificado",
    placeholder: "Pega el texto aquí...",
    ignoreCase: "Ignorar mayúsculas/minúsculas",
    ignoreWhitespace: "Ignorar espacios extra",
    swap: "Intercambiar",
    resultTitle: "Diferencias",
    added: "añadido",
    removed: "eliminado",
    noChanges: "Los textos son idénticos.",
    emptyTitle: "Las diferencias aparecerán aquí",
    emptyText: "Pega dos versiones de un texto para ver qué cambió.",
    previewLabel: "Vista previa",
  },
  en: {
    original: "Original",
    modified: "Modified",
    placeholder: "Paste the text here...",
    ignoreCase: "Ignore case",
    ignoreWhitespace: "Ignore extra whitespace",
    swap: "Swap",
    resultTitle: "Differences",
    added: "added",
    removed: "removed",
    noChanges: "The texts are identical.",
    emptyTitle: "Differences will appear here",
    emptyText: "Paste two versions of a text to see what changed.",
    previewLabel: "Preview",
  },
  pt: {
    original: "Original",
    modified: "Modificado",
    placeholder: "Cole o texto aqui...",
    ignoreCase: "Ignorar maiúsculas/minúsculas",
    ignoreWhitespace: "Ignorar espaços extras",
    swap: "Trocar",
    resultTitle: "Diferenças",
    added: "adicionado",
    removed: "removido",
    noChanges: "Os textos são idênticos.",
    emptyTitle: "As diferenças aparecerão aqui",
    emptyText: "Cole duas versões de um texto para ver o que mudou.",
    previewLabel: "Visualização",
  },
} as const;

function diffArrays(a: string[], b: string[], keyA: string[], keyB: string[]): DiffOp[] {
  const n = a.length;
  const m = b.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = keyA[i] === keyB[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const result: DiffOp[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (keyA[i] === keyB[j]) {
      result.push({ type: "equal", value: a[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      result.push({ type: "remove", value: a[i] });
      i++;
    } else {
      result.push({ type: "add", value: b[j] });
      j++;
    }
  }
  while (i < n) {
    result.push({ type: "remove", value: a[i] });
    i++;
  }
  while (j < m) {
    result.push({ type: "add", value: b[j] });
    j++;
  }
  return result;
}

function tokenizeWords(text: string): string[] {
  return text.split(/(\s+)/).filter((t) => t.length > 0);
}

function normalizeToken(token: string, ignoreCase: boolean, ignoreWhitespace: boolean): string {
  let t = token;
  if (ignoreCase) t = t.toLowerCase();
  if (ignoreWhitespace && /^\s+$/.test(t)) t = " ";
  return t;
}

export default function TextDiff({ lang }: Props) {
  const t = COPY[lang];
  const [original, setOriginal] = useState("");
  const [modified, setModified] = useState("");
  const [ignoreCase, setIgnoreCase] = useState(false);
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(false);

  const diff = useMemo(() => {
    if (!original.trim() && !modified.trim()) return null;

    const originalLines = original.split("\n");
    const modifiedLines = modified.split("\n");
    const useLineDiff = originalLines.length > 1 || modifiedLines.length > 1;

    if (useLineDiff) {
      const keyA = originalLines.map((l) => normalizeToken(l, ignoreCase, ignoreWhitespace));
      const keyB = modifiedLines.map((l) => normalizeToken(l, ignoreCase, ignoreWhitespace));
      return { ops: diffArrays(originalLines, modifiedLines, keyA, keyB), isLineDiff: true };
    }

    const aTokens = tokenizeWords(original);
    const bTokens = tokenizeWords(modified);
    const keyA = aTokens.map((tk) => normalizeToken(tk, ignoreCase, ignoreWhitespace));
    const keyB = bTokens.map((tk) => normalizeToken(tk, ignoreCase, ignoreWhitespace));
    return { ops: diffArrays(aTokens, bTokens, keyA, keyB), isLineDiff: false };
  }, [original, modified, ignoreCase, ignoreWhitespace]);

  const hasChanges = diff?.ops.some((op) => op.type !== "equal") ?? false;

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
      <div className="tool-grid">
        <label className="tool-field">
          <span>{t.original}</span>
          <textarea
            value={original}
            onChange={(e) => setOriginal(e.target.value)}
            placeholder={t.placeholder}
            className="w-full h-40 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
          />
        </label>
        <label className="tool-field">
          <span>{t.modified}</span>
          <textarea
            value={modified}
            onChange={(e) => setModified(e.target.value)}
            placeholder={t.placeholder}
            className="w-full h-40 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
          />
        </label>
        <label className="tool-field tool-checkbox-field">
          <input type="checkbox" checked={ignoreCase} onChange={(e) => setIgnoreCase(e.target.checked)} />
          <span>{t.ignoreCase}</span>
        </label>
        <label className="tool-field tool-checkbox-field">
          <input
            type="checkbox"
            checked={ignoreWhitespace}
            onChange={(e) => setIgnoreWhitespace(e.target.checked)}
          />
          <span>{t.ignoreWhitespace}</span>
        </label>
        <button
          type="button"
          className="tool-button-secondary"
          onClick={() => {
            setOriginal(modified);
            setModified(original);
          }}
        >
          {t.swap}
        </button>
      </div>
      </div>

      <div className="tool-preview-col">
      <div className="tool-preview-label">
        <span>{t.previewLabel}</span>
      </div>
      {diff ? (
        <div className="tool-combined-results">
          <section style={{ gridColumn: "1 / -1" }}>
            <h3 className="m-0 mb-2 text-base font-bold text-gray-800">{t.resultTitle}</h3>
            {hasChanges ? (
              <div
                style={{
                  padding: "16px",
                  borderRadius: "12px",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  fontSize: "15px",
                  whiteSpace: "pre-wrap",
                  lineHeight: diff.isLineDiff ? "1.8" : "1.6",
                }}
              >
                {diff.ops.map((op, idx) => {
                  if (op.type === "equal") return <span key={idx}>{op.value}{diff.isLineDiff ? "\n" : ""}</span>;
                  const style =
                    op.type === "add"
                      ? { background: "rgba(34,197,94,0.2)", textDecoration: "none" }
                      : { background: "rgba(239,68,68,0.2)", textDecoration: "line-through" };
                  return (
                    <span key={idx} style={style} title={op.type === "add" ? t.added : t.removed}>
                      {op.value}
                      {diff.isLineDiff ? "\n" : ""}
                    </span>
                  );
                })}
              </div>
            ) : (
              <p style={{ margin: 0, color: "var(--text-secondary)" }}>{t.noChanges}</p>
            )}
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
