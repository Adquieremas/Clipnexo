"use client";

import { useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type AngleMode = "DEG" | "RAD" | "GRAD";

const COPY = {
  es: {
    angleMode: "Ángulo",
    memory: "Memoria",
    history: "Historial",
    noHistory: "Los resultados apareceran aquí.",
    error: "Error",
    clearHistory: "Borrar historial",
  },
  en: {
    angleMode: "Angle",
    memory: "Memory",
    history: "History",
    noHistory: "Results will appear here.",
    error: "Error",
    clearHistory: "Clear history",
  },
  pt: {
    angleMode: "Ângulo",
    memory: "Memória",
    history: "Histórico",
    noHistory: "Os resultados vão aparecer aqui.",
    error: "Erro",
    clearHistory: "Limpar histórico",
  },
} as const;

type Token =
  | { type: "num"; value: number }
  | { type: "ident"; value: string }
  | { type: "op"; value: string };

function tokenize(expr: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < expr.length) {
    const c = expr[i];
    if (c === " ") {
      i++;
      continue;
    }
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < expr.length && /[0-9.]/.test(expr[j])) j++;
      tokens.push({ type: "num", value: Number(expr.slice(i, j)) });
      i = j;
      continue;
    }
    if (/[a-zA-Z_]/.test(c)) {
      let j = i;
      while (j < expr.length && /[a-zA-Z0-9_]/.test(expr[j])) j++;
      tokens.push({ type: "ident", value: expr.slice(i, j) });
      i = j;
      continue;
    }
    if ("+-*/^!%(),".includes(c)) {
      tokens.push({ type: "op", value: c });
      i++;
      continue;
    }
    throw new Error(`Unexpected character: ${c}`);
  }
  return tokens;
}

const CONSTANTS: Record<string, number> = {
  pi: Math.PI,
  e: Math.E,
  phi: (1 + Math.sqrt(5)) / 2,
  tau: Math.PI * 2,
};

function factorial(n: number): number {
  if (n < 0 || Math.floor(n) !== n) throw new Error("factorial of non-integer");
  if (n > 170) return Infinity;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function gcd(a: number, b: number): number {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) [a, b] = [b, a % b];
  return a;
}

function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

function nPr(n: number, r: number): number {
  return factorial(n) / factorial(n - r);
}

function nCr(n: number, r: number): number {
  return factorial(n) / (factorial(r) * factorial(n - r));
}

class Parser {
  tokens: Token[];
  pos = 0;
  angleMode: AngleMode;
  ans: number;
  memory: number;

  constructor(tokens: Token[], angleMode: AngleMode, ans: number, memory: number) {
    this.tokens = tokens;
    this.angleMode = angleMode;
    this.ans = ans;
    this.memory = memory;
  }

  peek(): Token | undefined {
    return this.tokens[this.pos];
  }

  consume(): Token {
    const t = this.tokens[this.pos];
    if (!t) throw new Error("Unexpected end of expression");
    this.pos++;
    return t;
  }

  expectOp(op: string) {
    const t = this.consume();
    if (t.type !== "op" || t.value !== op) throw new Error(`Expected "${op}"`);
  }

  toRad(value: number): number {
    if (this.angleMode === "DEG") return (value * Math.PI) / 180;
    if (this.angleMode === "GRAD") return (value * Math.PI) / 200;
    return value;
  }

  fromRad(value: number): number {
    if (this.angleMode === "DEG") return (value * 180) / Math.PI;
    if (this.angleMode === "GRAD") return (value * 200) / Math.PI;
    return value;
  }

  parse(): number {
    const value = this.parseExpression();
    if (this.pos < this.tokens.length) throw new Error("Unexpected trailing input");
    return value;
  }

  parseExpression(): number {
    let value = this.parseTerm();
    while (this.peek()?.type === "op" && (this.peek()?.value === "+" || this.peek()?.value === "-")) {
      const op = this.consume() as { type: "op"; value: string };
      const rhs = this.parseTerm();
      value = op.value === "+" ? value + rhs : value - rhs;
    }
    return value;
  }

  parseTerm(): number {
    let value = this.parseUnary();
    while (this.peek()?.type === "op" && (this.peek()?.value === "*" || this.peek()?.value === "/")) {
      const op = this.consume() as { type: "op"; value: string };
      const rhs = this.parseUnary();
      value = op.value === "*" ? value * rhs : value / rhs;
    }
    return value;
  }

  parseUnary(): number {
    if (this.peek()?.type === "op" && this.peek()?.value === "-") {
      this.consume();
      return -this.parseUnary();
    }
    if (this.peek()?.type === "op" && this.peek()?.value === "+") {
      this.consume();
      return this.parseUnary();
    }
    return this.parsePower();
  }

  parsePower(): number {
    const base = this.parsePostfix();
    if (this.peek()?.type === "op" && this.peek()?.value === "^") {
      this.consume();
      const exponent = this.parseUnary();
      return Math.pow(base, exponent);
    }
    return base;
  }

  parsePostfix(): number {
    let value = this.parsePrimary();
    while (this.peek()?.type === "op" && (this.peek()?.value === "!" || this.peek()?.value === "%")) {
      const op = this.consume() as { type: "op"; value: string };
      value = op.value === "!" ? factorial(value) : value / 100;
    }
    return value;
  }

  parseArgs(): number[] {
    const args: number[] = [];
    this.expectOp("(");
    if (!(this.peek()?.type === "op" && this.peek()?.value === ")")) {
      args.push(this.parseExpression());
      while (this.peek()?.type === "op" && this.peek()?.value === ",") {
        this.consume();
        args.push(this.parseExpression());
      }
    }
    this.expectOp(")");
    return args;
  }

  parsePrimary(): number {
    const t = this.peek();
    if (!t) throw new Error("Unexpected end of expression");

    if (t.type === "num") {
      this.consume();
      return t.value;
    }

    if (t.type === "op" && t.value === "(") {
      this.consume();
      const value = this.parseExpression();
      this.expectOp(")");
      return value;
    }

    if (t.type === "ident") {
      const name = t.value.toLowerCase();
      this.consume();

      if (name === "ans") return this.ans;
      if (name === "m") return this.memory;
      if (name in CONSTANTS) return CONSTANTS[name];

      const oneArg = (fn: (x: number) => number) => {
        const [x] = this.parseArgs();
        return fn(x);
      };
      const twoArgs = (fn: (a: number, b: number) => number) => {
        const [a, b] = this.parseArgs();
        return fn(a, b);
      };

      switch (name) {
        case "sin":
          return oneArg((x) => Math.sin(this.toRad(x)));
        case "cos":
          return oneArg((x) => Math.cos(this.toRad(x)));
        case "tan":
          return oneArg((x) => Math.tan(this.toRad(x)));
        case "asin":
          return oneArg((x) => this.fromRad(Math.asin(x)));
        case "acos":
          return oneArg((x) => this.fromRad(Math.acos(x)));
        case "atan":
          return oneArg((x) => this.fromRad(Math.atan(x)));
        case "sec":
          return oneArg((x) => 1 / Math.cos(this.toRad(x)));
        case "csc":
          return oneArg((x) => 1 / Math.sin(this.toRad(x)));
        case "cot":
          return oneArg((x) => 1 / Math.tan(this.toRad(x)));
        case "sinh":
          return oneArg((x) => Math.sinh(x));
        case "cosh":
          return oneArg((x) => Math.cosh(x));
        case "tanh":
          return oneArg((x) => Math.tanh(x));
        case "asinh":
          return oneArg((x) => Math.asinh(x));
        case "acosh":
          return oneArg((x) => Math.acosh(x));
        case "atanh":
          return oneArg((x) => Math.atanh(x));
        case "ln":
          return oneArg((x) => Math.log(x));
        case "log":
          return oneArg((x) => Math.log10(x));
        case "log2":
          return oneArg((x) => Math.log2(x));
        case "logb":
          return twoArgs((x, base) => Math.log(x) / Math.log(base));
        case "exp":
          return oneArg((x) => Math.exp(x));
        case "sqrt":
          return oneArg((x) => Math.sqrt(x));
        case "cbrt":
          return oneArg((x) => Math.cbrt(x));
        case "root":
          return twoArgs((x, n) => Math.pow(x, 1 / n));
        case "abs":
          return oneArg((x) => Math.abs(x));
        case "floor":
          return oneArg((x) => Math.floor(x));
        case "ceil":
          return oneArg((x) => Math.ceil(x));
        case "round":
          return twoArgs((x, d) => Math.round(x * Math.pow(10, d)) / Math.pow(10, d));
        case "sign":
          return oneArg((x) => Math.sign(x));
        case "mod":
          return twoArgs((a, b) => a % b);
        case "gcd":
          return twoArgs(gcd);
        case "lcm":
          return twoArgs(lcm);
        case "npr":
          return twoArgs(nPr);
        case "ncr":
          return twoArgs(nCr);
        case "fact":
          return oneArg(factorial);
        default:
          throw new Error(`Unknown function: ${name}`);
      }
    }

    throw new Error("Unexpected token");
  }
}

function evaluate(expr: string, angleMode: AngleMode, ans: number, memory: number): number {
  const tokens = tokenize(expr);
  const parser = new Parser(tokens, angleMode, ans, memory);
  const value = parser.parse();
  if (!Number.isFinite(value)) throw new Error("Not a finite number");
  return value;
}

function fmtResult(n: number): string {
  if (Object.is(n, -0)) n = 0;
  if (Math.abs(n) >= 1e15 || (Math.abs(n) < 1e-9 && n !== 0)) return n.toExponential(6);
  return n.toLocaleString(undefined, { maximumFractionDigits: 10 });
}

type HistoryEntry = { expression: string; result: string };

const BUTTON_ROWS: { label: string; insert: string }[][] = [
  [
    { label: "sin⁻¹", insert: "asin(" },
    { label: "sin", insert: "sin(" },
    { label: "cos⁻¹", insert: "acos(" },
    { label: "cos", insert: "cos(" },
    { label: "tan⁻¹", insert: "atan(" },
    { label: "tan", insert: "tan(" },
  ],
  [
    { label: "ln", insert: "ln(" },
    { label: "log", insert: "log(" },
    { label: "log₂", insert: "log2(" },
    { label: "eˣ", insert: "exp(" },
    { label: "10ˣ", insert: "10^" },
    { label: "x!", insert: "!" },
  ],
  [
    { label: "√", insert: "sqrt(" },
    { label: "∛", insert: "cbrt(" },
    { label: "x²", insert: "^2" },
    { label: "x³", insert: "^3" },
    { label: "xʸ", insert: "^" },
    { label: "1/x", insert: "^-1" },
  ],
  [
    { label: "nPr", insert: "npr(" },
    { label: "nCr", insert: "ncr(" },
    { label: "gcd", insert: "gcd(" },
    { label: "lcm", insert: "lcm(" },
    { label: "mod", insert: "mod(" },
    { label: "π", insert: "pi" },
  ],
];

const KEYPAD_ROWS: { label: string; insert?: string; action?: string }[][] = [
  [
    { label: "(", insert: "(" },
    { label: ")", insert: ")" },
    { label: "%", insert: "%" },
    { label: "AC", action: "clear" },
    { label: "⌫", action: "delete" },
  ],
  [
    { label: "7", insert: "7" },
    { label: "8", insert: "8" },
    { label: "9", insert: "9" },
    { label: "÷", insert: "/" },
    { label: "e", insert: "e" },
  ],
  [
    { label: "4", insert: "4" },
    { label: "5", insert: "5" },
    { label: "6", insert: "6" },
    { label: "×", insert: "*" },
    { label: "Ans", action: "ans" },
  ],
  [
    { label: "1", insert: "1" },
    { label: "2", insert: "2" },
    { label: "3", insert: "3" },
    { label: "−", insert: "-" },
    { label: "±", action: "negate" },
  ],
  [
    { label: "0", insert: "0" },
    { label: ".", insert: "." },
    { label: ",", insert: "," },
    { label: "+", insert: "+" },
    { label: "=", action: "equals" },
  ],
];

export default function ScientificCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [expression, setExpression] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [angleMode, setAngleMode] = useState<AngleMode>("DEG");
  const [ans, setAns] = useState(0);
  const [memory, setMemory] = useState(0);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [errored, setErrored] = useState(false);

  const insert = (text: string) => {
    setErrored(false);
    setExpression((prev) => prev + text);
  };

  const tryPreview = (expr: string) => {
    if (!expr.trim()) {
      setPreview(null);
      return;
    }
    try {
      const value = evaluate(expr, angleMode, ans, memory);
      setPreview(fmtResult(value));
    } catch {
      setPreview(null);
    }
  };

  const handleChange = (value: string) => {
    setExpression(value);
    setErrored(false);
    tryPreview(value);
  };

  const handleEquals = () => {
    if (!expression.trim()) return;
    try {
      const value = evaluate(expression, angleMode, ans, memory);
      const resultText = fmtResult(value);
      setAns(value);
      setHistory((prev) => [{ expression, result: resultText }, ...prev].slice(0, 50));
      setExpression(resultText);
      setPreview(null);
      setErrored(false);
    } catch {
      setErrored(true);
      setPreview(null);
    }
  };

  const handleAction = (action: string) => {
    if (action === "clear") {
      setExpression("");
      setPreview(null);
      setErrored(false);
      return;
    }
    if (action === "delete") {
      setExpression((prev) => prev.slice(0, -1));
      setErrored(false);
      return;
    }
    if (action === "ans") {
      insert(fmtResult(ans).replace(/,/g, ""));
      return;
    }
    if (action === "negate") {
      setExpression((prev) => (prev.startsWith("-") ? prev.slice(1) : `-${prev}`));
      return;
    }
    if (action === "equals") {
      handleEquals();
      return;
    }
  };

  return (
    <div className="tool-card">
      <div className="tool-grid" style={{ marginBottom: "12px" }}>
        <label className="tool-field">
          <span>{t.angleMode}</span>
          <select value={angleMode} onChange={(e) => setAngleMode(e.target.value as AngleMode)}>
            <option value="DEG">DEG</option>
            <option value="RAD">RAD</option>
            <option value="GRAD">GRAD</option>
          </select>
        </label>
        <label className="tool-field">
          <span>{t.memory}</span>
          <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
            <button type="button" className="tool-button-secondary" onClick={() => setMemory(0)}>
              MC
            </button>
            <button type="button" className="tool-button-secondary" onClick={() => insert(fmtResult(memory).replace(/,/g, ""))}>
              MR
            </button>
            <button
              type="button"
              className="tool-button-secondary"
              onClick={() => {
                try {
                  setMemory(evaluate(expression || "0", angleMode, ans, memory));
                } catch {
                  /* ignore */
                }
              }}
            >
              MS
            </button>
            <button
              type="button"
              className="tool-button-secondary"
              onClick={() => {
                try {
                  setMemory((prev) => prev + evaluate(expression || "0", angleMode, ans, memory));
                } catch {
                  /* ignore */
                }
              }}
            >
              M+
            </button>
            <button
              type="button"
              className="tool-button-secondary"
              onClick={() => {
                try {
                  setMemory((prev) => prev - evaluate(expression || "0", angleMode, ans, memory));
                } catch {
                  /* ignore */
                }
              }}
            >
              M−
            </button>
          </div>
        </label>
      </div>

      <input
        type="text"
        value={expression}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="0"
        style={{ width: "100%", fontSize: "20px", padding: "10px", fontFamily: "monospace" }}
      />
      <div style={{ minHeight: "20px", fontSize: "14px", color: "var(--text-secondary)", margin: "4px 0 12px" }}>
        {errored ? t.error : preview ?? " "}
      </div>

      <div style={{ display: "grid", gap: "6px", marginBottom: "10px" }}>
        {BUTTON_ROWS.map((row, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "6px" }}>
            {row.map((btn) => (
              <button key={btn.label} type="button" className="tool-button-secondary" onClick={() => insert(btn.insert)}>
                {btn.label}
              </button>
            ))}
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gap: "6px" }}>
        {KEYPAD_ROWS.map((row, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "6px" }}>
            {row.map((btn) => (
              <button
                key={btn.label}
                type="button"
                className="tool-button-secondary"
                onClick={() => (btn.action ? handleAction(btn.action) : insert(btn.insert ?? ""))}
              >
                {btn.label}
              </button>
            ))}
          </div>
        ))}
      </div>

      {history.length > 0 && (
        <div className="tool-combined-results" style={{ marginTop: "16px" }}>
          <section>
            <div className="flex justify-between items-center mb-2">
              <p style={{ margin: 0, fontSize: "14px", fontWeight: 600 }}>{t.history}</p>
              <button type="button" className="tool-button-secondary" onClick={() => setHistory([])}>
                {t.clearHistory}
              </button>
            </div>
            <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none", display: "grid", gap: "6px" }}>
              {history.map((entry, i) => (
                <li key={i} className="flex justify-between items-center" style={{ gap: "8px" }}>
                  <button
                    type="button"
                    style={{ background: "none", border: "none", color: "var(--text-secondary)", fontSize: "13px", cursor: "pointer", textAlign: "left" }}
                    onClick={() => handleChange(entry.expression)}
                  >
                    {entry.expression}
                  </button>
                  <button
                    type="button"
                    style={{ background: "none", border: "none", fontFamily: "monospace", fontSize: "15px", cursor: "pointer" }}
                    onClick={() => insert(entry.result.replace(/,/g, ""))}
                  >
                    = {entry.result}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}
