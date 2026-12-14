"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type Mode = "between" | "add";

const WEEKDAY_NAMES: Record<SupportedLang, string[]> = {
  es: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  pt: ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"],
};

const COPY = {
  es: {
    modeLabel: "Modo",
    modeBetween: "Días entre fechas",
    modeAdd: "Sumar / restar días",
    startLabel: "Fecha de inicio",
    endLabel: "Fecha final",
    differenceLabel: "Diferencia",
    diffText: (y: number, m: number, d: number) => {
      const parts: string[] = [];
      if (y > 0) parts.push(`${y}a`);
      parts.push(`${m}m`);
      parts.push(`${d}d`);
      return parts.join(" ");
    },
    totalDaysLabel: "Total de días",
    weeksLabel: "Semanas",
    businessDaysLabel: "Días hábiles",
    businessDaysHint: "Lun–Vie, sin contar el día final; no se restan festivos",
    hoursLabel: "Horas",
    dateLabel: "Fecha",
    daysToAddLabel: "Días a sumar",
    daysToAddHint: "Usa un número negativo para ir hacia atrás",
    resultingDateLabel: "Fecha resultante",
    copy: "Copiar",
    copied: "Copiado",
    emptyTitle: "Elige las fechas",
    emptyTextBetween: "Indica una fecha de inicio y una final para calcular los días, semanas y días hábiles entre ellas.",
    emptyTextAdd: "Indica una fecha y cuántos días quieres sumar o restar.",
    previewLabel: "Vista previa",
  },
  en: {
    modeLabel: "Mode",
    modeBetween: "Days between",
    modeAdd: "Add / subtract days",
    startLabel: "Start date",
    endLabel: "End date",
    differenceLabel: "Difference",
    diffText: (y: number, m: number, d: number) => {
      const parts: string[] = [];
      if (y > 0) parts.push(`${y}y`);
      parts.push(`${m}m`);
      parts.push(`${d}d`);
      return parts.join(" ");
    },
    totalDaysLabel: "Total days",
    weeksLabel: "Weeks",
    businessDaysLabel: "Business days",
    businessDaysHint: "Mon–Fri, excluding the end date; holidays not counted",
    hoursLabel: "Hours",
    dateLabel: "Date",
    daysToAddLabel: "Days to add",
    daysToAddHint: "Use a negative number to go back in time",
    resultingDateLabel: "Resulting date",
    copy: "Copy",
    copied: "Copied",
    emptyTitle: "Choose the dates",
    emptyTextBetween: "Enter a start and end date to calculate the days, weeks and business days between them.",
    emptyTextAdd: "Enter a date and how many days you want to add or subtract.",
    previewLabel: "Preview",
  },
  pt: {
    modeLabel: "Modo",
    modeBetween: "Dias entre datas",
    modeAdd: "Somar / subtrair dias",
    startLabel: "Data inicial",
    endLabel: "Data final",
    differenceLabel: "Diferença",
    diffText: (y: number, m: number, d: number) => {
      const parts: string[] = [];
      if (y > 0) parts.push(`${y}a`);
      parts.push(`${m}m`);
      parts.push(`${d}d`);
      return parts.join(" ");
    },
    totalDaysLabel: "Total de dias",
    weeksLabel: "Semanas",
    businessDaysLabel: "Dias úteis",
    businessDaysHint: "Seg–Sex, sem contar o dia final; feriados não são descontados",
    hoursLabel: "Horas",
    dateLabel: "Data",
    daysToAddLabel: "Dias a somar",
    daysToAddHint: "Use um número negativo para voltar no tempo",
    resultingDateLabel: "Data resultante",
    copy: "Copiar",
    copied: "Copiado",
    emptyTitle: "Escolha as datas",
    emptyTextBetween: "Informe uma data inicial e uma final para calcular os dias, semanas e dias úteis entre elas.",
    emptyTextAdd: "Informe uma data e quantos dias deseja somar ou subtrair.",
    previewLabel: "Visualização",
  },
} as const;

function parseLocalDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [, y, m, d] = match;
  const date = new Date(Number(y), Number(m) - 1, Number(d));
  if (date.getFullYear() !== Number(y) || date.getMonth() !== Number(m) - 1 || date.getDate() !== Number(d)) return null;
  return date;
}

function daysInMonth(year: number, monthIndex: number): number {
  return new Date(year, monthIndex + 1, 0).getDate();
}

function calendarDiff(start: Date, end: Date): { years: number; months: number; days: number } {
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonthIndex = end.getMonth() - 1;
    const prevYear = prevMonthIndex < 0 ? end.getFullYear() - 1 : end.getFullYear();
    const normalizedMonth = ((prevMonthIndex % 12) + 12) % 12;
    days += daysInMonth(prevYear, normalizedMonth);
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}

function countBusinessDays(start: Date, end: Date): number {
  let count = 0;
  const cursor = new Date(start);
  while (cursor < end) {
    const weekday = cursor.getDay();
    if (weekday !== 0 && weekday !== 6) count += 1;
    cursor.setDate(cursor.getDate() + 1);
  }
  return count;
}

function formatIso(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function DateDifferenceCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [mode, setMode] = useState<Mode>("between");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [addDate, setAddDate] = useState("");
  const [daysToAdd, setDaysToAdd] = useState(0);

  const betweenResult = useMemo(() => {
    const start = parseLocalDate(startDate);
    const end = parseLocalDate(endDate);
    if (!start || !end) return null;
    const earlier = start <= end ? start : end;
    const later = start <= end ? end : start;

    const { years, months, days } = calendarDiff(earlier, later);
    const totalDays = Math.round((later.getTime() - earlier.getTime()) / 86400000);
    const weeks = Math.round((totalDays / 7) * 100) / 100;
    const businessDays = countBusinessDays(earlier, later);
    const hours = totalDays * 24;

    return { years, months, days, totalDays, weeks, businessDays, hours };
  }, [startDate, endDate]);

  const addResult = useMemo(() => {
    const base = parseLocalDate(addDate);
    if (!base) return null;
    const result = new Date(base);
    result.setDate(result.getDate() + daysToAdd);
    return { date: result, weekday: WEEKDAY_NAMES[lang][result.getDay()] };
  }, [addDate, daysToAdd, lang]);

  const betweenSummary = betweenResult
    ? `${t.diffText(betweenResult.years, betweenResult.months, betweenResult.days)} · ${t.totalDaysLabel}: ${betweenResult.totalDays} · ${t.weeksLabel}: ${betweenResult.weeks} · ${t.businessDaysLabel}: ${betweenResult.businessDays} · ${t.hoursLabel}: ${betweenResult.hours}`
    : "";

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field" style={{ gridColumn: "1 / -1" }}>
            <span>{t.modeLabel}</span>
            <select value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
              <option value="between">{t.modeBetween}</option>
              <option value="add">{t.modeAdd}</option>
            </select>
          </label>

          {mode === "between" ? (
            <>
              <label className="tool-field">
                <span>{t.startLabel}</span>
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
              </label>
              <label className="tool-field">
                <span>{t.endLabel}</span>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
              </label>
            </>
          ) : (
            <>
              <label className="tool-field">
                <span>{t.dateLabel}</span>
                <input type="date" value={addDate} onChange={(e) => setAddDate(e.target.value)} />
              </label>
              <label className="tool-field">
                <span>{t.daysToAddLabel}</span>
                <input type="number" value={daysToAdd} onChange={(e) => setDaysToAdd(Number(e.target.value) || 0)} />
                <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{t.daysToAddHint}</span>
              </label>
            </>
          )}
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {mode === "between" && betweenResult ? (
          <div className="tool-combined-results">
            <section>
              <div className="flex justify-between items-center mb-2">
                <h3 className="m-0 text-xl font-bold text-gray-800">
                  {t.diffText(betweenResult.years, betweenResult.months, betweenResult.days)}
                </h3>
                <CopyButton text={betweenSummary} label={t.copy} copiedLabel={t.copied} />
              </div>
              <div
                style={{
                  padding: "16px",
                  borderRadius: "12px",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <div>
                  <strong style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{t.totalDaysLabel}: </strong>
                  <span>{betweenResult.totalDays}</span>
                </div>
                <div>
                  <strong style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{t.weeksLabel}: </strong>
                  <span>{betweenResult.weeks}</span>
                </div>
                <div>
                  <strong style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{t.businessDaysLabel}: </strong>
                  <span>{betweenResult.businessDays}</span>
                  <div style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{t.businessDaysHint}</div>
                </div>
                <div>
                  <strong style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{t.hoursLabel}: </strong>
                  <span>{betweenResult.hours.toLocaleString(lang)}</span>
                </div>
              </div>
            </section>
          </div>
        ) : mode === "add" && addResult ? (
          <div className="tool-combined-results">
            <section>
              <div className="flex justify-between items-center mb-2">
                <h3 className="m-0 text-xl font-bold text-gray-800">{formatIso(addResult.date)}</h3>
                <CopyButton text={formatIso(addResult.date)} label={t.copy} copiedLabel={t.copied} />
              </div>
              <p style={{ margin: 0, fontSize: "14px", color: "var(--text-secondary)" }}>
                {t.resultingDateLabel}: {addResult.weekday}
              </p>
            </section>
          </div>
        ) : (
          <div className="tool-empty">
            <strong>{t.emptyTitle}</strong>
            <p>{mode === "between" ? t.emptyTextBetween : t.emptyTextAdd}</p>
          </div>
        )}
      </div>
    </div>
  );
}
