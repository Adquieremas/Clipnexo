"use client";

import { useEffect, useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Mode = "password" | "passphrase" | "random" | "key";
type RandomCharset = "alnumMixed" | "alnumLower" | "hex" | "digits" | "base58" | "custom";
type KeySize = 128 | 192 | 256 | 384 | 512;

const LOOKALIKES = "Il1O0";

const WORDS = [
  "horn", "baron", "canyon", "canoe", "gem", "walrus", "napkin", "crest", "flock", "paddle",
  "plaza", "crater", "desert", "diver", "grand", "woods", "yodel", "needle", "sonic", "banjo",
  "polar", "blaze", "energy", "shadow", "ticket", "syrup", "grid", "noodle", "library", "forest",
  "harbor", "ladder", "meadow", "orchid", "pepper", "quartz", "ribbon", "saddle", "tunnel", "violet",
  "wander", "amber", "brisk", "cedar", "drift", "ember", "frost", "glade", "hazel", "ivory",
  "jungle", "kernel", "lumen", "marble", "nectar", "onyx", "pebble", "quiver", "raven", "sprout",
  "timber", "umber", "vapor", "willow", "xenon", "yonder", "zephyr", "anchor", "boulder", "cosmic",
  "dapper", "ethos", "flint", "granite", "harvest", "igloo", "jasper", "kindle", "lagoon", "monarch",
  "nimbus", "oasis", "prairie", "quokka", "rustic", "summit", "tundra", "utopia", "vortex", "wildfire",
  "yarrow", "zigzag", "acorn", "breeze", "cliff", "dawn", "echo", "falcon", "glacier", "haven",
  "island", "jigsaw", "kayak", "lantern", "mirage", "nugget", "opal", "pyramid", "quest", "ridge",
  "siren", "thistle", "unicorn", "valley", "whisper", "xylophone", "yacht", "zebra", "arrow", "beacon",
  "candle", "dune", "ember", "feather", "globe", "hammock", "inlet", "journey", "knight", "lotus",
  "mosaic", "nebula", "orbit", "puzzle", "quartet", "river", "stone", "trail", "urban", "velvet",
  "wave", "xerox", "yield", "zinc",
];

const COPY = {
  es: {
    modeLabel: "Generador",
    modePassword: "Contraseña",
    modePassphrase: "Frase de contraseña",
    modeRandom: "Cadena aleatoria",
    modeKey: "Clave secreta",
    copy: "Copiar",
    copied: "Copiado",
    newOne: "Nueva",
    entropy: (bits: number) => `${bits} bits de entropía`,
    lengthLabel: "Longitud",
    lowerLabel: "Minúsculas a–z",
    upperLabel: "Mayúsculas A–Z",
    digitsLabel: "Dígitos 0–9",
    symbolsLabel: "Símbolos !@#",
    avoidLookalikesLabel: "Evitar caracteres ambiguos (Il1O0)",
    howManyLabel: "Cuántas",
    wordsLabel: "Palabras",
    separatorLabel: "Separador",
    capitalizeLabel: "Capitalizar palabras",
    addDigitLabel: "Añadir un dígito",
    charsetLabel: "Caracteres",
    charsetAlnumMixed: "A-z 0-9",
    charsetAlnumLower: "a-z 0-9",
    charsetHex: "Hex",
    charsetDigits: "Dígitos",
    charsetBase58: "Base58",
    charsetCustom: "Personalizado",
    customPlaceholder: "Tus propios caracteres",
    keySizeLabel: "Tamaño de la clave",
    moreLabel: "Más",
    copyAll: "Copiar todas",
    strength: { weak: "Débil", fair: "Aceptable", strong: "Fuerte", excellent: "Excelente" },
    footer: "Generado en este dispositivo con crypto.getRandomValues. Nada se guarda ni se transmite.",
    previewLabel: "Vista previa",
  },
  en: {
    modeLabel: "Generator",
    modePassword: "Password",
    modePassphrase: "Passphrase",
    modeRandom: "Random string",
    modeKey: "Secret key",
    copy: "Copy",
    copied: "Copied",
    newOne: "New",
    entropy: (bits: number) => `${bits} bits of entropy`,
    lengthLabel: "Length",
    lowerLabel: "Lowercase a–z",
    upperLabel: "Uppercase A–Z",
    digitsLabel: "Digits 0–9",
    symbolsLabel: "Symbols !@#",
    avoidLookalikesLabel: "Avoid look-alikes (Il1O0)",
    howManyLabel: "How many",
    wordsLabel: "Words",
    separatorLabel: "Separator",
    capitalizeLabel: "Capitalize words",
    addDigitLabel: "Add a digit",
    charsetLabel: "Characters",
    charsetAlnumMixed: "A-z 0-9",
    charsetAlnumLower: "a-z 0-9",
    charsetHex: "Hex",
    charsetDigits: "Digits",
    charsetBase58: "Base58",
    charsetCustom: "Custom",
    customPlaceholder: "Your own characters",
    keySizeLabel: "Key size",
    moreLabel: "More",
    copyAll: "Copy all",
    strength: { weak: "Weak", fair: "Fair", strong: "Strong", excellent: "Excellent" },
    footer: "Generated on this device with the Web Crypto CSPRNG. Nothing is stored or transmitted.",
    previewLabel: "Preview",
  },
  pt: {
    modeLabel: "Gerador",
    modePassword: "Senha",
    modePassphrase: "Frase secreta",
    modeRandom: "String aleatória",
    modeKey: "Chave secreta",
    copy: "Copiar",
    copied: "Copiado",
    newOne: "Nova",
    entropy: (bits: number) => `${bits} bits de entropia`,
    lengthLabel: "Comprimento",
    lowerLabel: "Minúsculas a–z",
    upperLabel: "Maiúsculas A–Z",
    digitsLabel: "Dígitos 0–9",
    symbolsLabel: "Símbolos !@#",
    avoidLookalikesLabel: "Evitar caracteres ambíguos (Il1O0)",
    howManyLabel: "Quantas",
    wordsLabel: "Palavras",
    separatorLabel: "Separador",
    capitalizeLabel: "Capitalizar palavras",
    addDigitLabel: "Adicionar um dígito",
    charsetLabel: "Caracteres",
    charsetAlnumMixed: "A-z 0-9",
    charsetAlnumLower: "a-z 0-9",
    charsetHex: "Hex",
    charsetDigits: "Dígitos",
    charsetBase58: "Base58",
    charsetCustom: "Personalizado",
    customPlaceholder: "Seus próprios caracteres",
    keySizeLabel: "Tamanho da chave",
    moreLabel: "Mais",
    copyAll: "Copiar todas",
    strength: { weak: "Fraca", fair: "Aceitável", strong: "Forte", excellent: "Excelente" },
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

function secureRandomBytes(length: number): Uint8Array {
  const c = getCrypto();
  const bytes = new Uint8Array(length);
  if (c) c.getRandomValues(bytes);
  return bytes;
}

function pickFrom(pool: string): string {
  return pool[secureRandomInt(pool.length)];
}

function buildPasswordPool(lower: boolean, upper: boolean, digits: boolean, symbols: boolean, avoidLookalikes: boolean): string {
  let pool = "";
  if (lower) pool += "abcdefghijklmnopqrstuvwxyz";
  if (upper) pool += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (digits) pool += "0123456789";
  if (symbols) pool += "!@#$%^&*()_+-=[]{}|;:,.<>?";
  if (avoidLookalikes) {
    pool = Array.from(pool)
      .filter((ch) => !LOOKALIKES.includes(ch))
      .join("");
  }
  return pool;
}

function generatePassword(pool: string, length: number): string {
  if (!pool) return "";
  const chars: string[] = [];
  for (let i = 0; i < length; i++) chars.push(pickFrom(pool));
  return chars.join("");
}

function generatePassphrase(wordCount: number, separator: string, capitalize: boolean, addDigit: boolean): string {
  const words: string[] = [];
  for (let i = 0; i < wordCount; i++) {
    let word = WORDS[secureRandomInt(WORDS.length)];
    if (capitalize) word = word.charAt(0).toUpperCase() + word.slice(1);
    words.push(word);
  }
  if (addDigit && words.length > 0) {
    const idx = secureRandomInt(words.length);
    words[idx] = `${words[idx]}${secureRandomInt(10)}`;
  }
  return words.join(separator);
}

const CHARSET_POOLS: Record<Exclude<RandomCharset, "custom">, string> = {
  alnumMixed: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
  alnumLower: "abcdefghijklmnopqrstuvwxyz0123456789",
  hex: "0123456789abcdef",
  digits: "0123456789",
  base58: "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz",
};

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function bytesToBase64(bytes: Uint8Array, urlSafe: boolean): string {
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  let base64 = typeof window !== "undefined" ? window.btoa(binary) : "";
  if (urlSafe) base64 = base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return base64;
}

function estimateStrength(bits: number): "weak" | "fair" | "strong" | "excellent" {
  if (bits < 40) return "weak";
  if (bits < 70) return "fair";
  if (bits < 100) return "strong";
  return "excellent";
}

export default function PasswordGenerator({ lang }: Props) {
  const t = COPY[lang];
  const [mode, setMode] = useState<Mode>("password");

  const [pwLength, setPwLength] = useState(20);
  const [useLower, setUseLower] = useState(true);
  const [useUpper, setUseUpper] = useState(true);
  const [useDigits, setUseDigits] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [avoidLookalikes, setAvoidLookalikes] = useState(false);

  const [phraseWords, setPhraseWords] = useState(6);
  const [separator, setSeparator] = useState("-");
  const [capitalize, setCapitalize] = useState(true);
  const [addDigit, setAddDigit] = useState(true);

  const [randomLength, setRandomLength] = useState(32);
  const [randomCharset, setRandomCharset] = useState<RandomCharset>("alnumMixed");
  const [customCharset, setCustomCharset] = useState("");

  const [keySize, setKeySize] = useState<KeySize>(256);

  const [howMany, setHowMany] = useState(5);
  const [regenToken, setRegenToken] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const passwordPool = useMemo(
    () => buildPasswordPool(useLower, useUpper, useDigits, useSymbols, avoidLookalikes),
    [useLower, useUpper, useDigits, useSymbols, avoidLookalikes]
  );

  const randomPool = randomCharset === "custom" ? customCharset : CHARSET_POOLS[randomCharset];

  const results = useMemo(() => {
    if (!mounted) return { main: "", extras: [] as string[], bits: 0 };
    void regenToken;

    const count = Math.max(1, Math.min(howMany, 50));

    if (mode === "password") {
      if (!passwordPool) return { main: "", extras: [], bits: 0 };
      const items = Array.from({ length: count }, () => generatePassword(passwordPool, pwLength));
      const bits = Math.round(pwLength * Math.log2(passwordPool.length));
      return { main: items[0], extras: items.slice(1, 5), bits };
    }

    if (mode === "passphrase") {
      const items = Array.from({ length: count }, () =>
        generatePassphrase(phraseWords, separator, capitalize, addDigit)
      );
      const bits = Math.round(phraseWords * Math.log2(WORDS.length) + (addDigit ? Math.log2(10) : 0));
      return { main: items[0], extras: items.slice(1, 5), bits };
    }

    if (mode === "random") {
      if (!randomPool) return { main: "", extras: [], bits: 0 };
      const items = Array.from({ length: count }, () => generatePassword(randomPool, randomLength));
      const bits = Math.round(randomLength * Math.log2(randomPool.length));
      return { main: items[0], extras: items.slice(1, 5), bits };
    }

    const byteLength = keySize / 8;
    const items = Array.from({ length: count }, () => bytesToHex(secureRandomBytes(byteLength)));
    return { main: items[0], extras: items.slice(1, 5), bits: keySize };
  }, [
    mounted,
    regenToken,
    mode,
    howMany,
    passwordPool,
    pwLength,
    phraseWords,
    separator,
    capitalize,
    addDigit,
    randomPool,
    randomLength,
    keySize,
  ]);

  const strength = estimateStrength(results.bits);

  const keyEncodings = useMemo(() => {
    if (mode !== "key" || !results.main) return null;
    const bytes = new Uint8Array((results.main.length / 2) | 0);
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = parseInt(results.main.slice(i * 2, i * 2 + 2), 16);
    }
    return {
      hex: results.main,
      base64: bytesToBase64(bytes, false),
      base64url: bytesToBase64(bytes, true),
    };
  }, [mode, results.main]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
      <div className="tool-grid">
        <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
          <span>{t.modeLabel}</span>
          <select value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
            <option value="password">{t.modePassword}</option>
            <option value="passphrase">{t.modePassphrase}</option>
            <option value="random">{t.modeRandom}</option>
            <option value="key">{t.modeKey}</option>
          </select>
        </label>

        {mode === "password" ? (
          <>
            <label className="tool-field">
              <span>{t.lengthLabel}</span>
              <input
                type="number"
                min={6}
                max={128}
                value={pwLength}
                onChange={(e) => setPwLength(Math.max(6, Math.min(128, Number(e.target.value) || 6)))}
              />
            </label>
            <label className="tool-field tool-checkbox-field">
              <input type="checkbox" checked={useLower} onChange={(e) => setUseLower(e.target.checked)} />
              <span>{t.lowerLabel}</span>
            </label>
            <label className="tool-field tool-checkbox-field">
              <input type="checkbox" checked={useUpper} onChange={(e) => setUseUpper(e.target.checked)} />
              <span>{t.upperLabel}</span>
            </label>
            <label className="tool-field tool-checkbox-field">
              <input type="checkbox" checked={useDigits} onChange={(e) => setUseDigits(e.target.checked)} />
              <span>{t.digitsLabel}</span>
            </label>
            <label className="tool-field tool-checkbox-field">
              <input type="checkbox" checked={useSymbols} onChange={(e) => setUseSymbols(e.target.checked)} />
              <span>{t.symbolsLabel}</span>
            </label>
            <label className="tool-field tool-checkbox-field">
              <input
                type="checkbox"
                checked={avoidLookalikes}
                onChange={(e) => setAvoidLookalikes(e.target.checked)}
              />
              <span>{t.avoidLookalikesLabel}</span>
            </label>
          </>
        ) : null}

        {mode === "passphrase" ? (
          <>
            <label className="tool-field">
              <span>{t.wordsLabel}</span>
              <input
                type="number"
                min={3}
                max={12}
                value={phraseWords}
                onChange={(e) => setPhraseWords(Math.max(3, Math.min(12, Number(e.target.value) || 3)))}
              />
            </label>
            <label className="tool-field">
              <span>{t.separatorLabel}</span>
              <input type="text" value={separator} onChange={(e) => setSeparator(e.target.value)} />
            </label>
            <label className="tool-field tool-checkbox-field">
              <input type="checkbox" checked={capitalize} onChange={(e) => setCapitalize(e.target.checked)} />
              <span>{t.capitalizeLabel}</span>
            </label>
            <label className="tool-field tool-checkbox-field">
              <input type="checkbox" checked={addDigit} onChange={(e) => setAddDigit(e.target.checked)} />
              <span>{t.addDigitLabel}</span>
            </label>
          </>
        ) : null}

        {mode === "random" ? (
          <>
            <label className="tool-field">
              <span>{t.lengthLabel}</span>
              <input
                type="number"
                min={4}
                max={256}
                value={randomLength}
                onChange={(e) => setRandomLength(Math.max(4, Math.min(256, Number(e.target.value) || 4)))}
              />
            </label>
            <label className="tool-field">
              <span>{t.charsetLabel}</span>
              <select value={randomCharset} onChange={(e) => setRandomCharset(e.target.value as RandomCharset)}>
                <option value="alnumMixed">{t.charsetAlnumMixed}</option>
                <option value="alnumLower">{t.charsetAlnumLower}</option>
                <option value="hex">{t.charsetHex}</option>
                <option value="digits">{t.charsetDigits}</option>
                <option value="base58">{t.charsetBase58}</option>
                <option value="custom">{t.charsetCustom}</option>
              </select>
            </label>
            {randomCharset === "custom" ? (
              <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
                <input
                  type="text"
                  value={customCharset}
                  onChange={(e) => setCustomCharset(e.target.value)}
                  placeholder={t.customPlaceholder}
                />
              </label>
            ) : null}
          </>
        ) : null}

        {mode === "key" ? (
          <label className="tool-field">
            <span>{t.keySizeLabel}</span>
            <select value={keySize} onChange={(e) => setKeySize(Number(e.target.value) as KeySize)}>
              <option value={128}>128-bit</option>
              <option value={192}>192-bit</option>
              <option value={256}>256-bit</option>
              <option value={384}>384-bit</option>
              <option value={512}>512-bit</option>
            </select>
          </label>
        ) : null}

        <label className="tool-field">
          <span>{t.howManyLabel}</span>
          <input
            type="number"
            min={1}
            max={50}
            value={howMany}
            onChange={(e) => setHowMany(Math.max(1, Math.min(50, Number(e.target.value) || 1)))}
          />
        </label>
      </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
      {results.main ? (
        <div className="tool-combined-results">
          <section>
            <div className="flex justify-between items-center mb-2">
              <h3
                className="m-0 text-xl font-bold text-gray-800"
                style={{ fontFamily: "monospace", wordBreak: "break-all" }}
              >
                {results.main}
              </h3>
              <div className="flex gap-2">
                <button type="button" className="tool-button-secondary" onClick={() => setRegenToken((s) => s + 1)}>
                  {t.newOne}
                </button>
                <CopyButton text={results.main} label={t.copy} copiedLabel={t.copied} />
              </div>
            </div>
            <p style={{ margin: "0 0 16px", fontSize: "14px", color: "var(--text-secondary)" }}>
              {t.entropy(results.bits)} · {t.strength[strength]}
            </p>

            {mode === "key" && keyEncodings ? (
              <div
                style={{
                  padding: "16px",
                  borderRadius: "12px",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  marginBottom: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {(["hex", "base64", "base64url"] as const).map((enc) => (
                  <div key={enc} className="flex justify-between items-center gap-2">
                    <span style={{ fontFamily: "monospace", fontSize: "13px", wordBreak: "break-all" }}>
                      {keyEncodings[enc]}
                    </span>
                    <CopyButton text={keyEncodings[enc]} label={t.copy} copiedLabel={t.copied} />
                  </div>
                ))}
              </div>
            ) : null}

            {results.extras.length > 0 ? (
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h4 style={{ margin: 0, fontSize: "14px", color: "var(--text-secondary)" }}>{t.moreLabel}</h4>
                  <CopyButton
                    text={[results.main, ...results.extras].join("\n")}
                    label={t.copyAll}
                    copiedLabel={t.copied}
                  />
                </div>
                {results.extras.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center"
                    style={{
                      padding: "10px 14px",
                      borderRadius: "8px",
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      marginBottom: "8px",
                      fontFamily: "monospace",
                      fontSize: "13px",
                      wordBreak: "break-all",
                    }}
                  >
                    <span>{item}</span>
                    <CopyButton text={item} label={t.copy} copiedLabel={t.copied} />
                  </div>
                ))}
              </div>
            ) : null}

            <p style={{ margin: "16px 0 0", fontSize: "12px", color: "var(--text-secondary)" }}>{t.footer}</p>
          </section>
        </div>
      ) : null}
      </div>
    </div>
  );
}
