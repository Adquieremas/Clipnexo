"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Mode = "wakeUp" | "bedtime";

const CYCLE_MINUTES = 90;
const FALL_ASLEEP_MINUTES = 15;
const CYCLE_OPTIONS = [6, 5, 4, 3];

const COPY = {
  es: {
    modeLabel: "Quiero calcular",
    modeWakeUp: "A qué hora despertar (ya sé cuándo me acuesto)",
    modeBedtime: "A qué hora acostarme (ya sé cuándo quiero despertar)",
    timeLabel: "Hora",
    resultsTitle: "Horas recomendadas",
    cycles: (n: number) => `${n} ciclos`,
    invalid: "Indica una hora válida.",
    previewLabel: "Vista previa",
  },
  en: {
    modeLabel: "I want to calculate",
    modeWakeUp: "When to wake up (I know my bedtime)",
    modeBedtime: "When to go to bed (I know my wake-up time)",
    timeLabel: "Time",
    resultsTitle: "Recommended times",
    cycles: (n: number) => `${n} cycles`,
    invalid: "Enter a valid time.",
    previewLabel: "Preview",
  },
  pt: {
    modeLabel: "Quero calcular",
    modeWakeUp: "A que horas acordar (já sei quando vou dormir)",
    modeBedtime: "A que horas dormir (já sei quando quero acordar)",
    timeLabel: "Horário",
    resultsTitle: "Horários recomendados",
    cycles: (n: number) => `${n} ciclos`,
    invalid: "Informe um horário válido.",
    previewLabel: "Visualização",
  },
} as const;

function parseTime(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;
  return h * 60 + m;
}

function minutesToTime(totalMinutes: number): string {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export default function SleepCycleCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [mode, setMode] = useState<Mode>("wakeUp");
  const [time, setTime] = useState("23:00");

  const results = useMemo(() => {
    const baseMinutes = parseTime(time);
    if (baseMinutes === null) return null;

    return CYCLE_OPTIONS.map((cycles) => {
      const totalSleepMinutes = cycles * CYCLE_MINUTES;
      const targetMinutes =
        mode === "wakeUp" ? baseMinutes + FALL_ASLEEP_MINUTES + totalSleepMinutes : baseMinutes - FALL_ASLEEP_MINUTES - totalSleepMinutes;
      return { cycles, time: minutesToTime(targetMinutes) };
    });
  }, [time, mode]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.modeLabel}</span>
            <select value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
              <option value="wakeUp">{t.modeWakeUp}</option>
              <option value="bedtime">{t.modeBedtime}</option>
            </select>
          </label>
          <label className="tool-field">
            <span>{t.timeLabel}</span>
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {results ? (
          <div className="tool-combined-results">
            <section>
              <h4 style={{ margin: "0 0 10px", fontSize: "14px" }}>{t.resultsTitle}</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {results.map((r) => (
                  <div
                    key={r.cycles}
                    className="flex justify-between items-center"
                    style={{
                      padding: "10px 14px",
                      borderRadius: "8px",
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <span style={{ fontSize: "18px", fontWeight: 700 }}>{r.time}</span>
                    <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{t.cycles(r.cycles)}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div className="tool-empty">
            <strong>{t.invalid}</strong>
          </div>
        )}
      </div>
    </div>
  );
}
