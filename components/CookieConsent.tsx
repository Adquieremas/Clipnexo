"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getLocalizedRoute, normalizeLang, type SupportedLang } from "@/lib/routes";

const STORAGE_KEY = "clipnexo-cookie-consent";

const COPY: Record<SupportedLang, { text: string; accept: string; decline: string; policy: string }> = {
  es: {
    text: "Usamos cookies propias y de terceros (como Google) para medir el uso del sitio y personalizar anuncios.",
    accept: "Aceptar",
    decline: "Rechazar",
    policy: "Política de privacidad",
  },
  en: {
    text: "We use our own and third-party cookies (including Google's) to measure site usage and personalize ads.",
    accept: "Accept",
    decline: "Decline",
    policy: "Privacy Policy",
  },
  pt: {
    text: "Usamos cookies próprios e de terceiros (como o Google) para medir o uso do site e personalizar anúncios.",
    accept: "Aceitar",
    decline: "Recusar",
    policy: "Política de privacidade",
  },
};

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function updateConsent(granted: boolean) {
  const state = granted ? "granted" : "denied";
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push([
    "consent",
    "update",
    {
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state,
      analytics_storage: state,
    },
  ]);
}

export default function CookieConsent({ lang }: { lang: string }) {
  const [visible, setVisible] = useState(false);
  const currentLang = normalizeLang(lang);
  const c = COPY[currentLang];

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored !== "granted" && stored !== "denied") {
      setVisible(true);
    }
  }, []);

  const handleChoice = (granted: boolean) => {
    window.localStorage.setItem(STORAGE_KEY, granted ? "granted" : "denied");
    updateConsent(granted);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-consent-banner" role="dialog" aria-live="polite">
      <p className="cookie-consent-text">
        {c.text}{" "}
        <Link href={getLocalizedRoute("privacy", currentLang)} className="cookie-consent-link">
          {c.policy}
        </Link>
      </p>
      <div className="cookie-consent-actions">
        <button type="button" className="cookie-consent-decline" onClick={() => handleChoice(false)}>
          {c.decline}
        </button>
        <button type="button" className="cookie-consent-accept" onClick={() => handleChoice(true)}>
          {c.accept}
        </button>
      </div>
    </div>
  );
}
