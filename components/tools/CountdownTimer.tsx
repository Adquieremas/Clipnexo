"use client";

import { useEffect, useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    targetLabel: "Fecha y hora del evento",
    days: "Días",
    hours: "Horas",
    minutes: "Minutos",
    seconds: "Segundos",
    started: "¡El evento ya comenzó!",
    invalid: "Elige una fecha y hora para iniciar la cuenta regresiva.",
    previewLabel: "Vista previa",
  },
  en: {
    targetLabel: "Event date and time",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    started: "The event has started!",
    invalid: "Pick a date and time to start the countdown.",
    previewLabel: "Preview",
  },
  pt: {
    targetLabel: "Data e hora do evento",
    days: "Dias",
    hours: "Horas",
    minutes: "Minutos",
    seconds: "Segundos",
    started: "O evento já começou!",
    invalid: "Escolha uma data e hora para iniciar a contagem regressiva.",
    previewLabel: "Visualização",
  },
} as const;

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export default function CountdownTimer({ lang }: Props) {
  const t = COPY[lang];
  const [target, setTarget] = useState("");
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const remaining = useMemo(() => {
    if (!target) return null;
    const targetTime = new Date(target).getTime();
    if (!Number.isFinite(targetTime)) return null;
    const diff = targetTime - now;
    if (diff <= 0) return { finished: true as const };

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return { finished: false as const, days, hours, minutes, seconds };
  }, [target, now]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.targetLabel}</span>
            <input type="datetime-local" value={target} onChange={(e) => setTarget(e.target.value)} />
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {remaining && !remaining.finished ? (
          <div className="tool-combined-results">
            <section style={{ textAlign: "center" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
                {[
                  { value: remaining.days, label: t.days },
                  { value: remaining.hours, label: t.hours },
                  { value: remaining.minutes, label: t.minutes },
                  { value: remaining.seconds, label: t.seconds },
                ].map((item) => (
                  <div key={item.label} style={{ padding: "14px", backgroundColor: "var(--surface)", borderRadius: "10px", border: "1px solid var(--border)" }}>
                    <strong style={{ fontSize: "28px", display: "block" }}>{pad(item.value)}</strong>
                    <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{item.label}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        ) : remaining && remaining.finished ? (
          <div className="tool-combined-results">
            <section style={{ textAlign: "center" }}>
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">🎉 {t.started}</h3>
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
