"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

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

const FORWARD_MAPS: CharMap[] = [
  buildOffsetMap(0x1d400, 0x1d41a, 0x1d7ce), // bold
  buildOffsetMap(0x1d434, 0x1d44e, null, {}, { h: "ℎ" }), // italic
  buildOffsetMap(0x1d468, 0x1d482, null), // bold italic
  buildOffsetMap(0x1d5a0, 0x1d5ba, 0x1d7e2), // sans
  buildOffsetMap(0x1d5d4, 0x1d5ee, 0x1d7ec), // sans bold
  buildOffsetMap(0x1d608, 0x1d622, null), // sans italic
  buildOffsetMap(0x1d63c, 0x1d656, null), // sans bold italic
  buildOffsetMap(0x1d49c, 0x1d4b6, null, { B: "ℬ", E: "ℰ", F: "ℱ", H: "ℋ", I: "ℐ", L: "ℒ", M: "ℳ", R: "ℛ" }, { e: "ℯ", g: "ℊ", o: "ℴ" }), // script
  buildOffsetMap(0x1d4d0, 0x1d4ea, null), // bold script
  buildOffsetMap(0x1d504, 0x1d51e, null, { C: "ℭ", H: "ℌ", I: "ℑ", R: "ℜ", Z: "ℨ" }), // fraktur
  buildOffsetMap(0x1d56c, 0x1d586, null), // bold fraktur
  buildOffsetMap(0x1d538, 0x1d552, 0x1d7d8, { C: "ℂ", H: "ℍ", N: "ℕ", P: "ℙ", Q: "ℚ", R: "ℝ" }), // double struck
  buildOffsetMap(0x1d670, 0x1d68a, 0x1d7f6), // monospace
  (() => {
    const map = buildOffsetMap(0xff21, 0xff41, 0xff10);
    map[" "] = "　";
    return map;
  })(), // fullwidth
];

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
};

const CIRCLED = (() => {
  const map = buildOffsetMap(0x24b6, 0x24d0, null);
  for (let i = 1; i <= 9; i++) map[String(i)] = String.fromCodePoint(0x2460 + i - 1);
  map["0"] = "⓪";
  return map;
})();

const CIRCLED_FILLED: CharMap = {};
for (let i = 0; i < 26; i++) CIRCLED_FILLED[String.fromCharCode(65 + i)] = String.fromCodePoint(0x1f150 + i);

const SQUARED: CharMap = {};
for (let i = 0; i < 26; i++) SQUARED[String.fromCharCode(65 + i)] = String.fromCodePoint(0x1f130 + i);

const SQUARED_FILLED: CharMap = {};
for (let i = 0; i < 26; i++) SQUARED_FILLED[String.fromCharCode(65 + i)] = String.fromCodePoint(0x1f170 + i);

const PARENTHESIZED: CharMap = {};
for (let i = 0; i < 26; i++) PARENTHESIZED[String.fromCharCode(97 + i)] = String.fromCodePoint(0x249c + i);
for (let i = 1; i <= 9; i++) PARENTHESIZED[String(i)] = String.fromCodePoint(0x2474 + i - 1);

function invert(map: CharMap): CharMap {
  const reversed: CharMap = {};
  for (const [plain, styled] of Object.entries(map)) {
    if (!(styled in reversed)) reversed[styled] = plain;
  }
  return reversed;
}

const REVERSE_MAP: CharMap = {};
for (const map of [...FORWARD_MAPS, SMALL_CAPS, SUPERSCRIPT, SUBSCRIPT, CIRCLED, CIRCLED_FILLED, SQUARED, SQUARED_FILLED, PARENTHESIZED]) {
  Object.assign(REVERSE_MAP, invert(map));
}

const REVERSE_UPSIDE_DOWN: CharMap = invert(UPSIDE_DOWN);

const COMBINING_MARKS = ["̶", "̲", "̳", "̸"];

function decodeMain(text: string): string {
  return Array.from(text)
    .filter((ch) => !COMBINING_MARKS.includes(ch))
    .map((ch) => REVERSE_MAP[ch] ?? ch)
    .join("");
}

function undoUpsideDown(text: string): string {
  const chars = Array.from(text).reverse();
  return chars.map((ch) => REVERSE_UPSIDE_DOWN[ch] ?? ch).join("");
}

const COPY = {
  es: {
    inputLabel: "Texto elegante",
    inputPlaceholder: "Pega aquí el texto con estilos Unicode (negrita, cursiva, script...)...",
    upsideDownToggle: "¿El texto está al revés (upside down)?",
    resultLabel: "Texto normal",
    copy: "Copiar",
    copied: "Copiado",
    emptyTitle: "Tu texto normal aparecerá aquí",
    emptyText: "Pega un texto estilizado con Unicode para convertirlo de vuelta a letras normales.",
    previewLabel: "Vista previa",
  },
  en: {
    inputLabel: "Fancy text",
    inputPlaceholder: "Paste the Unicode-styled text here (bold, italic, script...)...",
    upsideDownToggle: "Is the text upside down?",
    resultLabel: "Plain text",
    copy: "Copy",
    copied: "Copied",
    emptyTitle: "Your plain text will appear here",
    emptyText: "Paste Unicode-styled text to convert it back into normal letters.",
    previewLabel: "Preview",
  },
  pt: {
    inputLabel: "Texto estiloso",
    inputPlaceholder: "Cole aqui o texto com estilos Unicode (negrito, itálico, script...)...",
    upsideDownToggle: "O texto está de cabeça para baixo?",
    resultLabel: "Texto normal",
    copy: "Copiar",
    copied: "Copiado",
    emptyTitle: "Seu texto normal aparecerá aqui",
    emptyText: "Cole um texto estilizado com Unicode para convertê-lo de volta em letras normais.",
    previewLabel: "Visualização",
  },
} as const;

export default function FancyTextToPlain({ lang }: Props) {
  const t = COPY[lang];
  const [input, setInput] = useState("");
  const [isUpsideDown, setIsUpsideDown] = useState(false);

  const output = useMemo(() => {
    if (!input.trim()) return "";
    return isUpsideDown ? undoUpsideDown(input) : decodeMain(input);
  }, [input, isUpsideDown]);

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
              className="w-full h-40 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            />
          </label>
          <label className="tool-field tool-checkbox-field">
            <input type="checkbox" checked={isUpsideDown} onChange={(e) => setIsUpsideDown(e.target.checked)} />
            <span>{t.upsideDownToggle}</span>
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {input.trim() ? (
          <div className="tool-combined-results">
            <section style={{ gridColumn: "1 / -1" }}>
              <div className="flex justify-between items-center mb-2">
                <h3 className="m-0 text-base font-bold text-gray-800">{t.resultLabel}</h3>
                <CopyButton text={output} label={t.copy} copiedLabel={t.copied} />
              </div>
              <div
                style={{
                  padding: "16px",
                  borderRadius: "12px",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                }}
              >
                <p style={{ margin: 0, fontSize: "15px", whiteSpace: "pre-wrap" }}>{output}</p>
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
