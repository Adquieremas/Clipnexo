"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const strings = {
  es: {
    label: "Escribe tu texto",
    placeholder: "Escribe el nombre, bio o texto que quieres estilizar...",
    copy: "Copiar",
    copied: "Copiado",
    note: "Son caracteres Unicode reales, funcionan en bios, publicaciones y nombres. Algunos lectores de pantalla o apps pueden no mostrarlos igual: para texto importante usa texto normal.",
    emptyTitle: "Tus estilos aparecerán aquí",
    emptyText: "Escribe un texto para ver al instante 28 variantes listas para copiar.",
    previewLabel: "Vista previa",
  },
  en: {
    label: "Type your text",
    placeholder: "Type the name, bio or text you want to style...",
    copy: "Copy",
    copied: "Copied",
    note: "These are real Unicode characters, they work in bios, posts and names. Some screen readers or apps may not display them the same: use plain text for important text.",
    emptyTitle: "Your styles will appear here",
    emptyText: "Type a text to instantly see 28 variants ready to copy.",
    previewLabel: "Preview",
  },
  pt: {
    label: "Digite seu texto",
    placeholder: "Digite o nome, bio ou texto que deseja estilizar...",
    copy: "Copiar",
    copied: "Copiado",
    note: "São caracteres Unicode reais, funcionam em bios, publicações e nomes. Alguns leitores de tela ou apps podem não exibi-los da mesma forma: use texto simples para texto importante.",
    emptyTitle: "Seus estilos aparecerão aqui",
    emptyText: "Digite um texto para ver instantaneamente 28 variantes prontas para copiar.",
    previewLabel: "Visualização",
  },
} as const;

const styleLabels: Record<string, Record<SupportedLang, string>> = {
  bold: { es: "Negrita", en: "Bold", pt: "Negrito" },
  italic: { es: "Cursiva", en: "Italic", pt: "Itálico" },
  boldItalic: { es: "Negrita cursiva", en: "Bold italic", pt: "Negrito itálico" },
  sans: { es: "Sans", en: "Sans", pt: "Sans" },
  sansBold: { es: "Sans negrita", en: "Sans bold", pt: "Sans negrito" },
  sansItalic: { es: "Sans cursiva", en: "Sans italic", pt: "Sans itálico" },
  sansBoldItalic: { es: "Sans negrita cursiva", en: "Sans bold italic", pt: "Sans negrito itálico" },
  script: { es: "Script (cursiva elegante)", en: "Script", pt: "Script (cursivo elegante)" },
  boldScript: { es: "Script negrita", en: "Bold script", pt: "Script negrito" },
  fraktur: { es: "Fraktur (gótica)", en: "Fraktur (Gothic)", pt: "Fraktur (gótico)" },
  boldFraktur: { es: "Fraktur negrita", en: "Bold fraktur", pt: "Fraktur negrito" },
  doubleStruck: { es: "Doble trazo", en: "Double-struck", pt: "Traço duplo" },
  monospace: { es: "Monoespaciada", en: "Monospace", pt: "Monoespaçada" },
  fullwidth: { es: "Ancho completo (vaporwave)", en: "Fullwidth (vaporwave)", pt: "Largura total (vaporwave)" },
  smallCaps: { es: "Versalitas", en: "Small caps", pt: "Versaletes" },
  circled: { es: "Circulada", en: "Circled", pt: "Circulado" },
  circledFilled: { es: "Circulada rellena", en: "Circled (filled)", pt: "Circulado preenchido" },
  squared: { es: "Cuadrada", en: "Squared", pt: "Quadrado" },
  squaredFilled: { es: "Cuadrada rellena", en: "Squared (filled)", pt: "Quadrado preenchido" },
  parenthesized: { es: "Entre paréntesis", en: "Parenthesized", pt: "Entre parênteses" },
  superscript: { es: "Superíndice", en: "Superscript", pt: "Sobrescrito" },
  subscript: { es: "Subíndice", en: "Subscript", pt: "Subscrito" },
  upsideDown: { es: "Al revés", en: "Upside down", pt: "De cabeça para baixo" },
  strikethrough: { es: "Tachado", en: "Strikethrough", pt: "Tachado" },
  underline: { es: "Subrayado", en: "Underline", pt: "Sublinhado" },
  doubleUnderline: { es: "Subrayado doble", en: "Double underline", pt: "Sublinhado duplo" },
  slashed: { es: "Tachado diagonal", en: "Slashed", pt: "Cortado" },
  spaced: { es: "Espaciada", en: "Spaced", pt: "Espaçado" },
};

const STYLE_ORDER = [
  "bold",
  "italic",
  "boldItalic",
  "sansBold",
  "sansItalic",
  "sansBoldItalic",
  "sans",
  "script",
  "boldScript",
  "fraktur",
  "boldFraktur",
  "doubleStruck",
  "monospace",
  "fullwidth",
  "smallCaps",
  "circled",
  "circledFilled",
  "squared",
  "squaredFilled",
  "parenthesized",
  "superscript",
  "subscript",
  "upsideDown",
  "strikethrough",
  "underline",
  "doubleUnderline",
  "slashed",
  "spaced",
];

type CharMap = Record<string, string>;

function buildOffsetMap(
  upperStart: number,
  lowerStart: number,
  digitStart: number | null,
  upperExceptions: Record<string, string> = {},
  lowerExceptions: Record<string, string> = {}
): CharMap {
  const map: CharMap = {};
  for (let i = 0; i < 26; i++) {
    const U = String.fromCharCode(65 + i);
    const L = String.fromCharCode(97 + i);
    map[U] = upperExceptions[U] ?? String.fromCodePoint(upperStart + i);
    map[L] = lowerExceptions[L] ?? String.fromCodePoint(lowerStart + i);
  }
  if (digitStart !== null) {
    for (let i = 0; i < 10; i++) {
      map[String(i)] = String.fromCodePoint(digitStart + i);
    }
  }
  return map;
}

function applyMap(text: string, map: CharMap): string {
  return Array.from(text)
    .map((ch) => map[ch] ?? ch)
    .join("");
}

function applySingleCaseMap(text: string, map: CharMap, toUpper: boolean): string {
  return Array.from(text)
    .map((ch) => {
      const key = toUpper ? ch.toUpperCase() : ch.toLowerCase();
      return map[key] ?? ch;
    })
    .join("");
}

const BOLD = buildOffsetMap(0x1d400, 0x1d41a, 0x1d7ce);
const ITALIC = buildOffsetMap(0x1d434, 0x1d44e, null, {}, { h: "ℎ" });
const BOLD_ITALIC = buildOffsetMap(0x1d468, 0x1d482, null);
const SANS = buildOffsetMap(0x1d5a0, 0x1d5ba, 0x1d7e2);
const SANS_BOLD = buildOffsetMap(0x1d5d4, 0x1d5ee, 0x1d7ec);
const SANS_ITALIC = buildOffsetMap(0x1d608, 0x1d622, null);
const SANS_BOLD_ITALIC = buildOffsetMap(0x1d63c, 0x1d656, null);
const SCRIPT = buildOffsetMap(
  0x1d49c,
  0x1d4b6,
  null,
  { B: "ℬ", E: "ℰ", F: "ℱ", H: "ℋ", I: "ℐ", L: "ℒ", M: "ℳ", R: "ℛ" },
  { e: "ℯ", g: "ℊ", o: "ℴ" }
);
const BOLD_SCRIPT = buildOffsetMap(0x1d4d0, 0x1d4ea, null);
const FRAKTUR = buildOffsetMap(0x1d504, 0x1d51e, null, {
  C: "ℭ",
  H: "ℌ",
  I: "ℑ",
  R: "ℜ",
  Z: "ℨ",
});
const BOLD_FRAKTUR = buildOffsetMap(0x1d56c, 0x1d586, null);
const DOUBLE_STRUCK = buildOffsetMap(0x1d538, 0x1d552, 0x1d7d8, {
  C: "ℂ",
  H: "ℍ",
  N: "ℕ",
  P: "ℙ",
  Q: "ℚ",
  R: "ℝ",
});
const MONOSPACE = buildOffsetMap(0x1d670, 0x1d68a, 0x1d7f6);
const FULLWIDTH = (() => {
  const map = buildOffsetMap(0xff21, 0xff41, 0xff10);
  map[" "] = "　";
  return map;
})();

const SMALL_CAPS: CharMap = {
  A: "ᴀ", B: "ʙ", C: "ᴄ", D: "ᴅ", E: "ᴇ", F: "ꜰ",
  G: "ɢ", H: "ʜ", I: "ɪ", J: "ᴊ", K: "ᴋ", L: "ʟ",
  M: "ᴍ", N: "ɴ", O: "ᴏ", P: "ᴘ", Q: "ǫ", R: "ʀ",
  S: "s", T: "ᴛ", U: "ᴜ", V: "ᴠ", W: "ᴡ", X: "x",
  Y: "ʏ", Z: "ᴢ",
};

const SUPERSCRIPT: CharMap = {
  a: "ᵃ", b: "ᵇ", c: "ᶜ", d: "ᵈ", e: "ᵉ", f: "ᶠ",
  g: "ᵍ", h: "ʰ", i: "ⁱ", j: "ʲ", k: "ᵏ", l: "ˡ",
  m: "ᵐ", n: "ⁿ", o: "ᵒ", p: "ᵖ", r: "ʳ", s: "ˢ",
  t: "ᵗ", u: "ᵘ", v: "ᵛ", w: "ʷ", x: "ˣ", y: "ʸ",
  z: "ᶻ",
  A: "ᴬ", B: "ᴮ", D: "ᴰ", E: "ᴱ", G: "ᴳ", H: "ᴴ",
  I: "ᴵ", J: "ᴶ", K: "ᴷ", L: "ᴸ", M: "ᴹ", N: "ᴺ",
  O: "ᴼ", P: "ᴾ", R: "ᴿ", T: "ᵀ", U: "ᵁ", V: "ⱽ",
  W: "ᵂ",
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴",
  "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
  "+": "⁺", "-": "⁻", "=": "⁼", "(": "⁽", ")": "⁾",
};

const SUBSCRIPT: CharMap = {
  a: "ₐ", e: "ₑ", o: "ₒ", x: "ₓ", h: "ₕ", k: "ₖ",
  l: "ₗ", m: "ₘ", n: "ₙ", p: "ₚ", s: "ₛ", t: "ₜ",
  i: "ᵢ", r: "ᵣ", u: "ᵤ", v: "ᵥ", j: "ⱼ",
  "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄",
  "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉",
  "+": "₊", "-": "₋", "=": "₌", "(": "₍", ")": "₎",
};

const UPSIDE_DOWN: CharMap = {
  a: "ɐ", b: "q", c: "ɔ", d: "p", e: "ǝ", f: "ɟ",
  g: "ƃ", h: "ɥ", i: "ᴉ", j: "ɾ", k: "ʞ", l: "l",
  m: "w", n: "u", o: "o", p: "d", q: "b", r: "ɹ", s: "s", t: "ʇ",
  u: "n", v: "ʌ", w: "m", x: "x", y: "ʎ", z: "z",
  A: "∀", B: "\u{a4ed}", C: "Ɔ", D: "ᗡ", E: "Ǝ",
  F: "Ⅎ", G: "⅁", H: "H", I: "I", J: "ſ", K: "ʞ",
  L: "\u{a780}", M: "W", N: "N", O: "O", P: "Ԁ", Q: "Q",
  R: "ᴚ", S: "S", T: "⊥", U: "∩", V: "Λ", W: "M",
  X: "X", Y: "⅄", Z: "Z",
  "0": "0", "1": "Ɩ", "2": "ᄅ", "3": "Ɛ", "4": "ㄣ",
  "5": "ϛ", "6": "9", "7": "ㄥ", "8": "8", "9": "6",
  ",": "'", ".": "˙", "!": "¡", "?": "¿", "'": ",",
  "\"": "„", "(": ")", ")": "(", "[": "]", "]": "[", "{": "}",
  "}": "{", "<": ">", ">": "<", "_": "‾", "&": "⅋",
};

const CIRCLED = (() => {
  const map = buildOffsetMap(0x24b6, 0x24d0, null);
  for (let i = 1; i <= 9; i++) map[String(i)] = String.fromCodePoint(0x2460 + i - 1);
  map["0"] = "⓪";
  return map;
})();

const CIRCLED_FILLED: CharMap = {};
for (let i = 0; i < 26; i++) {
  CIRCLED_FILLED[String.fromCharCode(65 + i)] = String.fromCodePoint(0x1f150 + i);
}

const SQUARED: CharMap = {};
for (let i = 0; i < 26; i++) {
  SQUARED[String.fromCharCode(65 + i)] = String.fromCodePoint(0x1f130 + i);
}

const SQUARED_FILLED: CharMap = {};
for (let i = 0; i < 26; i++) {
  SQUARED_FILLED[String.fromCharCode(65 + i)] = String.fromCodePoint(0x1f170 + i);
}

const PARENTHESIZED: CharMap = {};
for (let i = 0; i < 26; i++) {
  PARENTHESIZED[String.fromCharCode(97 + i)] = String.fromCodePoint(0x249c + i);
}
for (let i = 1; i <= 9; i++) {
  PARENTHESIZED[String(i)] = String.fromCodePoint(0x2474 + i - 1);
}

function toUpsideDown(text: string): string {
  const chars = Array.from(text).map((ch) => UPSIDE_DOWN[ch] ?? ch);
  return chars.reverse().join("");
}

function withCombining(text: string, mark: string): string {
  return Array.from(text)
    .map((ch) => (ch === " " ? ch : ch + mark))
    .join("");
}

function toSpaced(text: string): string {
  return Array.from(text)
    .join(" ")
    .replace(/ {2,}/g, " ")
    .trim();
}

function buildStyles(text: string): Record<string, string> {
  return {
    bold: applyMap(text, BOLD),
    italic: applyMap(text, ITALIC),
    boldItalic: applyMap(text, BOLD_ITALIC),
    sansBold: applyMap(text, SANS_BOLD),
    sansItalic: applyMap(text, SANS_ITALIC),
    sansBoldItalic: applyMap(text, SANS_BOLD_ITALIC),
    sans: applyMap(text, SANS),
    script: applyMap(text, SCRIPT),
    boldScript: applyMap(text, BOLD_SCRIPT),
    fraktur: applyMap(text, FRAKTUR),
    boldFraktur: applyMap(text, BOLD_FRAKTUR),
    doubleStruck: applyMap(text, DOUBLE_STRUCK),
    monospace: applyMap(text, MONOSPACE),
    fullwidth: applyMap(text, FULLWIDTH),
    smallCaps: applySingleCaseMap(text, SMALL_CAPS, true),
    circled: applyMap(text, CIRCLED),
    circledFilled: applySingleCaseMap(text, CIRCLED_FILLED, true),
    squared: applySingleCaseMap(text, SQUARED, true),
    squaredFilled: applySingleCaseMap(text, SQUARED_FILLED, true),
    parenthesized: applySingleCaseMap(text, PARENTHESIZED, false),
    superscript: applyMap(text, SUPERSCRIPT),
    subscript: applySingleCaseMap(text, SUBSCRIPT, false),
    upsideDown: toUpsideDown(text),
    strikethrough: withCombining(text, "̶"),
    underline: withCombining(text, "̲"),
    doubleUnderline: withCombining(text, "̳"),
    slashed: withCombining(text, "̸"),
    spaced: toSpaced(text),
  };
}

export default function FancyTextGenerator({ lang }: Props) {
  const t = strings[lang];
  const [text, setText] = useState("");

  const styles = useMemo(() => buildStyles(text), [text]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.label}</span>
            <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder={t.placeholder} />
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {text.trim() ? (
          <div className="tool-combined-results">
            {STYLE_ORDER.map((id) => (
              <section key={id}>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="m-0 text-base font-bold text-gray-800">{styleLabels[id][lang]}</h3>
                  <CopyButton text={styles[id]} label={t.copy} copiedLabel={t.copied} />
                </div>
                <p
                  style={{
                    margin: 0,
                    padding: "12px 16px",
                    borderRadius: "8px",
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    fontSize: "16px",
                    wordBreak: "break-word",
                  }}
                >
                  {styles[id]}
                </p>
              </section>
            ))}
            <p style={{ color: "var(--text-secondary)", fontSize: "13px", marginTop: "8px" }}>{t.note}</p>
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
