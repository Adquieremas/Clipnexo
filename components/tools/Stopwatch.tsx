"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

const COPY = {
  es: {
    start: "Iniciar",
    pause: "Pausar",
    reset: "Reiniciar",
    lap: "Vuelta",
    lapsTitle: "Tiempos parciales",
    lapLabel: "Vuelta",
  },
  en: {
    start: "Start",
    pause: "Pause",
    reset: "Reset",
    lap: "Lap",
    lapsTitle: "Lap times",
    lapLabel: "Lap",
  },
  pt: {
    start: "Iniciar",
    pause: "Pausar",
    reset: "Reiniciar",
    lap: "Volta",
    lapsTitle: "Tempos parciais",
    lapLabel: "Volta",
  },
} as const;

function formatElapsed(ms: number): string {
  const totalCentiseconds = Math.floor(ms / 10);
  const centiseconds = totalCentiseconds % 100;
  const totalSeconds = Math.floor(ms / 1000);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const hours = Math.floor(totalMinutes / 60);
  const pad = (n: number, len = 2) => String(n).padStart(len, "0");
  return hours > 0
    ? `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(centiseconds)}`
    : `${pad(minutes)}:${pad(seconds)}.${pad(centiseconds)}`;
}

export default function Stopwatch({ lang }: Props) {
  const t = COPY[lang];
  const [elapsed, setElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const startRef = useRef<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        if (startRef.current !== null) {
          setElapsed(Date.now() - startRef.current);
        }
      }, 50);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const handleStart = useCallback(() => {
    startRef.current = Date.now() - elapsed;
    setIsRunning(true);
  }, [elapsed]);

  const handlePause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const handleReset = useCallback(() => {
    setIsRunning(false);
    setElapsed(0);
    setLaps([]);
    startRef.current = null;
  }, []);

  const handleLap = useCallback(() => {
    setLaps((prev) => [elapsed, ...prev]);
  }, [elapsed]);

  return (
    <div className="tool-card">
      <div className="tool-combined-results">
        <section style={{ textAlign: "center" }}>
          <h3 className="m-0 mb-1 text-3xl font-bold text-gray-800" style={{ fontSize: "48px", fontFamily: "monospace" }}>
            {formatElapsed(elapsed)}
          </h3>
          <div className="tool-actions" style={{ justifyContent: "center", marginTop: "16px", flexWrap: "wrap" }}>
            {!isRunning ? (
              <button type="button" onClick={handleStart} className="tool-button-secondary">
                {t.start}
              </button>
            ) : (
              <button type="button" onClick={handlePause} className="tool-button-secondary">
                {t.pause}
              </button>
            )}
            <button type="button" onClick={handleLap} disabled={!isRunning} className="tool-button-secondary">
              {t.lap}
            </button>
            <button type="button" onClick={handleReset} className="tool-button-secondary">
              {t.reset}
            </button>
          </div>
        </section>
      </div>

      {laps.length > 0 && (
        <div style={{ marginTop: "16px" }}>
          <h3 style={{ fontSize: "14px", margin: "0 0 10px" }}>{t.lapsTitle}</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {laps.map((lap, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "8px 12px",
                  backgroundColor: "var(--surface)",
                  borderRadius: "8px",
                  border: "1px solid var(--border)",
                  fontFamily: "monospace",
                  fontSize: "14px",
                }}
              >
                <span>{t.lapLabel} {laps.length - idx}</span>
                <span>{formatElapsed(lap)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
