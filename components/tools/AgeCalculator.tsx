"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const MONTH_NAMES: Record<SupportedLang, string[]> = {
  es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  pt: ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"],
};

const WEEKDAY_NAMES: Record<SupportedLang, string[]> = {
  es: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  pt: ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"],
};

const COPY = {
  es: {
    dobLabel: "Fecha de nacimiento",
    ageOnLabel: "Edad en (opcional)",
    ageOnHint: "AAAA-MM-DD, vacío para hoy",
    ageLabel: "Edad",
    age: (y: number, m: number, d: number) => `${y} años, ${m} meses, ${d} días`,
    totalLabel: "Total",
    totalText: (days: number, weeks: number, months: number) => `${days.toLocaleString("es")} días · ${weeks.toLocaleString("es")} semanas · ${months.toLocaleString("es")} meses`,
    nextBirthdayLabel: "Próximo cumpleaños",
    inDays: (n: number) => (n === 0 ? "hoy" : n === 1 ? "en 1 día" : `en ${n} días`),
    turns: (age: number) => `cumple ${age}`,
    bornOnLabel: "Nació un",
    copy: "Copiar",
    copied: "Copiado",
    emptyTitle: "Introduce una fecha de nacimiento",
    emptyText: "Calcula la edad exacta en años, meses y días, el total de días, semanas y meses, y cuánto falta para el próximo cumpleaños.",
    futureError: "La fecha de referencia es anterior a la fecha de nacimiento.",
    dateFormat: (d: number, m: string, y: number, lang: SupportedLang) =>
      lang === "en" ? `${m} ${d}, ${y}` : `${d} de ${m} de ${y}`,
    previewLabel: "Vista previa",
  },
  en: {
    dobLabel: "Date of birth",
    ageOnLabel: "Age on (optional)",
    ageOnHint: "YYYY-MM-DD, leave empty for today",
    ageLabel: "Age",
    age: (y: number, m: number, d: number) => `${y} years, ${m} months, ${d} days`,
    totalLabel: "Total",
    totalText: (days: number, weeks: number, months: number) => `${days.toLocaleString("en")} days · ${weeks.toLocaleString("en")} weeks · ${months.toLocaleString("en")} months`,
    nextBirthdayLabel: "Next birthday",
    inDays: (n: number) => (n === 0 ? "today" : n === 1 ? "in 1 day" : `in ${n} days`),
    turns: (age: number) => `turns ${age}`,
    bornOnLabel: "Born on a",
    copy: "Copy",
    copied: "Copied",
    emptyTitle: "Enter a date of birth",
    emptyText: "Calculate the exact age in years, months and days, the total number of days, weeks and months, and how long until the next birthday.",
    futureError: "The reference date is before the date of birth.",
    dateFormat: (d: number, m: string, y: number, _lang: SupportedLang) => `${m} ${d}, ${y}`,
    previewLabel: "Preview",
  },
  pt: {
    dobLabel: "Data de nascimento",
    ageOnLabel: "Idade em (opcional)",
    ageOnHint: "AAAA-MM-DD, vazio para hoje",
    ageLabel: "Idade",
    age: (y: number, m: number, d: number) => `${y} anos, ${m} meses, ${d} dias`,
    totalLabel: "Total",
    totalText: (days: number, weeks: number, months: number) => `${days.toLocaleString("pt")} dias · ${weeks.toLocaleString("pt")} semanas · ${months.toLocaleString("pt")} meses`,
    nextBirthdayLabel: "Próximo aniversário",
    inDays: (n: number) => (n === 0 ? "hoje" : n === 1 ? "em 1 dia" : `em ${n} dias`),
    turns: (age: number) => `completa ${age}`,
    bornOnLabel: "Nasceu em uma",
    copy: "Copiar",
    copied: "Copiado",
    emptyTitle: "Informe uma data de nascimento",
    emptyText: "Calcule a idade exata em anos, meses e dias, o total de dias, semanas e meses, e quanto falta para o próximo aniversário.",
    futureError: "A data de referência é anterior à data de nascimento.",
    dateFormat: (d: number, m: string, y: number, _lang: SupportedLang) => `${d} de ${m} de ${y}`,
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

export default function AgeCalculator({ lang }: Props) {
  const t = COPY[lang];
  const [dob, setDob] = useState("");
  const [ageOn, setAgeOn] = useState("");

  const result = useMemo(() => {
    const dobDate = parseLocalDate(dob);
    if (!dobDate) return null;
    const refDate = ageOn ? parseLocalDate(ageOn) : new Date(new Date().setHours(0, 0, 0, 0));
    if (!refDate) return null;
    if (refDate < dobDate) return { error: true as const };

    const { years, months, days } = calendarDiff(dobDate, refDate);
    const totalDays = Math.round((refDate.getTime() - dobDate.getTime()) / 86400000);
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;

    let nextBirthdayYear = refDate.getFullYear();
    let nextBirthday = new Date(nextBirthdayYear, dobDate.getMonth(), dobDate.getDate());
    if (nextBirthday < refDate) {
      nextBirthdayYear += 1;
      nextBirthday = new Date(nextBirthdayYear, dobDate.getMonth(), dobDate.getDate());
    }
    const daysUntilBirthday = Math.round((nextBirthday.getTime() - refDate.getTime()) / 86400000);
    const turningAge = nextBirthdayYear - dobDate.getFullYear();

    const weekdayIndex = dobDate.getDay();

    return {
      error: false as const,
      years,
      months,
      days,
      totalDays,
      totalWeeks,
      totalMonths,
      daysUntilBirthday,
      nextBirthday,
      turningAge,
      weekdayIndex,
    };
  }, [dob, ageOn]);

  const nextBirthdayText = result && !result.error
    ? t.dateFormat(result.nextBirthday.getDate(), MONTH_NAMES[lang][result.nextBirthday.getMonth()], result.nextBirthday.getFullYear(), lang)
    : "";

  const summaryText = result && !result.error
    ? `${t.age(result.years, result.months, result.days)} — ${t.totalText(result.totalDays, result.totalWeeks, result.totalMonths)}`
    : "";

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.dobLabel}</span>
            <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
          </label>
          <label className="tool-field">
            <span>{t.ageOnLabel}</span>
            <input type="date" value={ageOn} onChange={(e) => setAgeOn(e.target.value)} placeholder={t.ageOnHint} />
            <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{t.ageOnHint}</span>
          </label>
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        {result && result.error ? (
          <div className="tool-empty">
            <strong>{t.futureError}</strong>
          </div>
        ) : result ? (
          <div className="tool-combined-results">
            <section>
              <div className="flex justify-between items-center mb-2">
                <h3 className="m-0 text-xl font-bold text-gray-800">{t.age(result.years, result.months, result.days)}</h3>
                <CopyButton text={summaryText} label={t.copy} copiedLabel={t.copied} />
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
                  <strong style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{t.totalLabel}: </strong>
                  <span>{t.totalText(result.totalDays, result.totalWeeks, result.totalMonths)}</span>
                </div>
                <div>
                  <strong style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{t.nextBirthdayLabel}: </strong>
                  <span>
                    {t.inDays(result.daysUntilBirthday)} — {nextBirthdayText} ({t.turns(result.turningAge)})
                  </span>
                </div>
                <div>
                  <strong style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{t.bornOnLabel}: </strong>
                  <span>{WEEKDAY_NAMES[lang][result.weekdayIndex]}</span>
                </div>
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
