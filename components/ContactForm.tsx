"use client";

import { useState, useRef, useEffect, useCallback, type CSSProperties, type FormEvent } from "react";
import type { SupportedLang } from "@/lib/routes";

type ContactFormContent = {
  formNameLabel: string;
  formNamePlaceholder: string;
  formEmailLabel: string;
  formEmailPlaceholder: string;
  formSubjectLabel: string;
  formSubjectOptionCollaboration: string;
  formSubjectOptionProposal: string;
  formSubjectOptionSponsorship: string;
  formSubjectOptionOther: string;
  formMessageLabel: string;
  formMessagePlaceholder: string;
  formSubmitButton: string;
  formSendingButton: string;
  formSuccessMessage: string;
  formErrorMessage: string;
  formValidationError: string;
  formTurnstileError: string;
};

type Props = {
  lang: SupportedLang;
  content: ContactFormContent;
  siteKey: string;
};

type TurnstileRenderOptions = {
  sitekey: string;
  theme?: "light" | "dark" | "auto";
  callback: (token: string) => void;
  "expired-callback"?: () => void;
  "error-callback"?: () => void;
};

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: TurnstileRenderOptions) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

type Status = "idle" | "sending" | "success" | "error";

const TURNSTILE_SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js";

export default function ContactForm({ lang, content: t, siteKey }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("collaboration");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");

  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  const renderWidget = useCallback(() => {
    if (!window.turnstile || !containerRef.current || widgetIdRef.current) return;
    widgetIdRef.current = window.turnstile.render(containerRef.current, {
      sitekey: siteKey,
      theme: "auto",
      callback: (token: string) => setTurnstileToken(token),
      "expired-callback": () => setTurnstileToken(""),
      "error-callback": () => setTurnstileToken(""),
    });
  }, [siteKey]);

  useEffect(() => {
    if (window.turnstile) {
      renderWidget();
      return;
    }
    const existingScript = document.querySelector(`script[src="${TURNSTILE_SCRIPT_SRC}"]`);
    if (existingScript) {
      existingScript.addEventListener("load", renderWidget, { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = TURNSTILE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.addEventListener("load", renderWidget, { once: true });
    document.body.appendChild(script);
  }, [renderWidget]);

  function resetTurnstile() {
    setTurnstileToken("");
    if (window.turnstile && widgetIdRef.current) {
      window.turnstile.reset(widgetIdRef.current);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorText(t.formValidationError);
      return;
    }
    if (!turnstileToken) {
      setStatus("error");
      setErrorText(t.formTurnstileError);
      return;
    }

    setStatus("sending");
    setErrorText("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, turnstileToken, lang }),
      });
      const data = (await res.json().catch(() => null)) as { success?: boolean } | null;

      if (!res.ok || !data?.success) {
        throw new Error("send_failed");
      }

      setStatus("success");
      setName("");
      setEmail("");
      setSubject("collaboration");
      setMessage("");
      resetTurnstile();
    } catch {
      setStatus("error");
      setErrorText(t.formErrorMessage);
      resetTurnstile();
    }
  }

  const inputStyle: CSSProperties = {
    width: "100%",
    padding: "12px 14px",
    fontSize: "15px",
    borderRadius: "10px",
    border: "1px solid var(--border)",
    backgroundColor: "var(--surface)",
    color: "var(--text-primary)",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "inherit",
  };

  const labelStyle: CSSProperties = {
    display: "block",
    fontSize: "14px",
    fontWeight: 600,
    color: "var(--text-primary)",
    marginBottom: "6px",
    textAlign: "left",
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "560px", margin: "0 auto", textAlign: "left" }}>
      <div style={{ marginBottom: "16px" }}>
        <label style={labelStyle} htmlFor="contact-name">
          {t.formNameLabel}
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          maxLength={120}
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t.formNamePlaceholder}
          style={inputStyle}
        />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label style={labelStyle} htmlFor="contact-email">
          {t.formEmailLabel}
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.formEmailPlaceholder}
          style={inputStyle}
        />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label style={labelStyle} htmlFor="contact-subject">
          {t.formSubjectLabel}
        </label>
        <select
          id="contact-subject"
          name="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          style={{ ...inputStyle, cursor: "pointer" }}
        >
          <option value="collaboration">{t.formSubjectOptionCollaboration}</option>
          <option value="proposal">{t.formSubjectOptionProposal}</option>
          <option value="sponsorship">{t.formSubjectOptionSponsorship}</option>
          <option value="other">{t.formSubjectOptionOther}</option>
        </select>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <label style={labelStyle} htmlFor="contact-message">
          {t.formMessageLabel}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          maxLength={5000}
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t.formMessagePlaceholder}
          style={{ ...inputStyle, resize: "vertical", lineHeight: "1.6" }}
        />
      </div>

      <div ref={containerRef} style={{ marginBottom: "20px", display: "flex", justifyContent: "center" }} />

      {status === "error" && (
        <div
          role="alert"
          style={{
            marginBottom: "16px",
            padding: "10px 16px",
            borderRadius: "8px",
            backgroundColor: "#3f1212",
            color: "#ec8383",
            fontSize: "14px",
          }}
        >
          {errorText}
        </div>
      )}
      {status === "success" && (
        <div
          role="status"
          style={{
            marginBottom: "16px",
            padding: "10px 16px",
            borderRadius: "8px",
            backgroundColor: "#123f20",
            color: "#87e8ac",
            fontSize: "14px",
          }}
        >
          {t.formSuccessMessage}
        </div>
      )}

      <button type="submit" className="tool-button" disabled={status === "sending"} style={{ width: "100%" }}>
        {status === "sending" ? t.formSendingButton : t.formSubmitButton}
      </button>
    </form>
  );
}
