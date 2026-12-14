"use client";

import { useMemo, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    dateTimeLabel: "Fecha y hora",
    fromLabel: "Zona horaria de origen",
    toLabel: "Zona horaria de destino",
    resultLabel: "Hora convertida",
    invalid: "Elige una fecha y hora válidas.",
    previewLabel: "Vista previa",
  },
  en: {
    dateTimeLabel: "Date and time",
    fromLabel: "Source time zone",
    toLabel: "Target time zone",
    resultLabel: "Converted time",
    invalid: "Choose a valid date and time.",
    previewLabel: "Preview",
  },
  pt: {
    dateTimeLabel: "Data e hora",
    fromLabel: "Fuso horário de origem",
    toLabel: "Fuso horário de destino",
    resultLabel: "Horário convertido",
    invalid: "Escolha uma data e hora válidas.",
    previewLabel: "Visualização",
  },
} as const;

const TIME_ZONES = [
  "UTC",
  "America/Los_Angeles",
  "America/Denver",
  "America/Chicago",
  "America/New_York",
  "America/Mexico_City",
  "America/Bogota",
  "America/Lima",
  "America/Santiago",
  "America/Sao_Paulo",
  "America/Buenos_Aires",
  "Europe/London",
  "Europe/Lisbon",
  "Europe/Madrid",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Rome",
  "Europe/Moscow",
  "Africa/Cairo",
  "Africa/Johannesburg",
  "Asia/Dubai",
  "Asia/Karachi",
  "Asia/Kolkata",
  "Asia/Bangkok",
  "Asia/Shanghai",
  "Asia/Tokyo",
  "Asia/Seoul",
  "Australia/Sydney",
  "Pacific/Auckland",
];

function getOffsetMinutes(utcMs: number, timeZone: string): number {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const parts = dtf.formatToParts(new Date(utcMs));
  const map: Record<string, string> = {};
  for (const part of parts) {
    map[part.type] = part.value;
  }
  const asUtc = Date.UTC(
    Number(map.year),
    Number(map.month) - 1,
    Number(map.day),
    Number(map.hour),
    Number(map.minute),
    Number(map.second)
  );
  return (asUtc - utcMs) / 60000;
}

function wallClockToUtc(dateTimeLocal: string, timeZone: string): number | null {
  const match = dateTimeLocal.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!match) return null;
  const [, y, m, d, h, mi] = match;
  const guessUtcMs = Date.UTC(Number(y), Number(m) - 1, Number(d), Number(h), Number(mi), 0);
  const offset1 = getOffsetMinutes(guessUtcMs, timeZone);
  const utcMs1 = guessUtcMs - offset1 * 60000;
  const offset2 = getOffsetMinutes(utcMs1, timeZone);
  return guessUtcMs - offset2 * 60000;
}

export default function TimeZoneConverter({ lang }: Props) {
  const t = COPY[lang];
  const [dateTime, setDateTime] = useState("");
  const [fromTz, setFromTz] = useState("America/New_York");
  const [toTz, setToTz] = useState("Europe/Madrid");

  const result = useMemo(() => {
    if (!dateTime) return null;
    const utcMs = wallClockToUtc(dateTime, fromTz);
    if (utcMs === null || !Number.isFinite(utcMs)) return null;

    const formatted = new Intl.DateTimeFormat(lang === "es" ? "es-ES" : lang === "pt" ? "pt-BR" : "en-US", {
      timeZone: toTz,
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(utcMs));

    return { formatted };
  }, [dateTime, fromTz, toTz, lang]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.dateTimeLabel}</span>
            <input type="datetime-local" value={dateTime} onChange={(e) => setDateTime(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.fromLabel}</span>
            <select value={fromTz} onChange={(e) => setFromTz(e.target.value)}>
              {TIME_ZONES.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </select>
          </label>
          <label className="tool-field">
            <span>{t.toLabel}</span>
            <select value={toTz} onChange={(e) => setToTz(e.target.value)}>
              {TIME_ZONES.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {result ? (
          <div className="tool-combined-results">
            <section>
              <p style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--text-secondary)" }}>{t.resultLabel}</p>
              <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800">{result.formatted}</h3>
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
