"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    namesLabel: "Lista de nombres (uno por línea)",
    namesPlaceholder: "Ana\nCarlos\nLucía\nPedro\n...",
    teamsLabel: "Número de equipos",
    generate: "Generar equipos",
    teamTitle: (n: number) => `Equipo ${n}`,
    invalid: "Escribe al menos tantos nombres como equipos quieras formar.",
    footer: "Generado en este dispositivo con crypto.getRandomValues. Nada se guarda ni se transmite.",
    previewLabel: "Vista previa",
  },
  en: {
    namesLabel: "List of names (one per line)",
    namesPlaceholder: "Anna\nCarlos\nLucy\nPeter\n...",
    teamsLabel: "Number of teams",
    generate: "Generate teams",
    teamTitle: (n: number) => `Team ${n}`,
    invalid: "Enter at least as many names as the number of teams you want to form.",
    footer: "Generated on this device with the Web Crypto CSPRNG. Nothing is stored or transmitted.",
    previewLabel: "Preview",
  },
  pt: {
    namesLabel: "Lista de nomes (um por linha)",
    namesPlaceholder: "Ana\nCarlos\nLúcia\nPedro\n...",
    teamsLabel: "Número de equipes",
    generate: "Gerar equipes",
    teamTitle: (n: number) => `Equipe ${n}`,
    invalid: "Digite ao menos tantos nomes quanto o número de equipes que você quer formar.",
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

export default function RandomTeamGenerator({ lang }: Props) {
  const t = COPY[lang];
  const [namesText, setNamesText] = useState("");
  const [teamCount, setTeamCount] = useState(2);
  const [regenToken, setRegenToken] = useState(0);
  const [mounted, setMounted] = useState(false);

  const names = useMemo(
    () => namesText.split("\n").map((n) => n.trim()).filter((n) => n.length > 0),
    [namesText]
  );

  const teams = useMemo(() => {
    if (!mounted) return null;
    void regenToken;
    const count = Math.max(2, Math.min(teamCount, 20));
    if (names.length < count) return null;

    const shuffled = secureShuffle(names);
    const result: string[][] = Array.from({ length: count }, () => []);
    shuffled.forEach((name, idx) => {
      result[idx % count].push(name);
    });
    return result;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, regenToken, names, teamCount]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.namesLabel}</span>
            <textarea
              value={namesText}
              onChange={(e) => setNamesText(e.target.value)}
              placeholder={t.namesPlaceholder}
              style={{ minHeight: "140px" }}
            />
          </label>
          <label className="tool-field">
            <span>{t.teamsLabel}</span>
            <input
              type="number"
              min={2}
              max={20}
              value={teamCount}
              onChange={(e) => setTeamCount(Math.max(2, Math.min(20, Number(e.target.value) || 2)))}
            />
          </label>
        </div>

        <div className="tool-actions" style={{ marginTop: "12px" }}>
          <button
            type="button"
            className="tool-button-secondary"
            onClick={() => {
              setMounted(true);
              setRegenToken((s) => s + 1);
            }}
          >
            {t.generate}
          </button>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {teams ? (
          <div className="tool-combined-results">
            <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {teams.map((team, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: "14px 16px",
                    borderRadius: "10px",
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <h4 style={{ margin: "0 0 8px", fontSize: "14px" }}>{t.teamTitle(idx + 1)}</h4>
                  <ul style={{ margin: 0, paddingLeft: "18px" }}>
                    {team.map((name, i) => (
                      <li key={i}>{name}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
            <p style={{ marginTop: "12px", fontSize: "12px", color: "var(--text-secondary)" }}>{t.footer}</p>
          </div>
        ) : mounted ? (
          <div className="tool-empty">
            <strong>{t.invalid}</strong>
          </div>
        ) : null}
      </div>
    </div>
  );
}
