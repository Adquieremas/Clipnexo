import type { Metadata } from "next";
import { legalContent } from "@/lib/legal-content";
import { buildSeoMetadata } from "@/lib/seo";
import ContactForm from "@/components/ContactForm";

type ContactContent = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string;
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

type Lang = "es" | "en" | "pt";

type PageProps = {
  params: Promise<{
    lang: string;
  }>;
};

function normalizeLang(lang: string): Lang {
  return ["es", "en", "pt"].includes(lang) ? (lang as Lang) : "es";
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const currentLang = normalizeLang(lang);
  const t = legalContent.contact[currentLang] as ContactContent;

  return buildSeoMetadata({
    title: t.metaTitle,
    description: t.metaDescription,
    robots: {
      index: false,
      follow: true,
    },
    routeKey: "contact",
    lang: currentLang,
  });
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  const currentLang = normalizeLang(lang);
  const t = legalContent.contact[currentLang] as ContactContent;

  return (
    <main
      style={{
        maxWidth: "640px",
        margin: "48px auto",
        padding: "20px",
        lineHeight: "1.6",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
        <h1
          style={{
            fontSize: "32px",
            fontWeight: "bold",
            color: "var(--text-primary)",
            margin: 0,
          }}
        >
          {t.title}
        </h1>

        <p style={{ marginTop: "12px", color: "var(--text-secondary)", fontSize: "16px" }}>{t.intro}</p>
      </div>

      <div className="tool-card">
        <ContactForm
          lang={currentLang}
          siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ""}
          content={{
            formNameLabel: t.formNameLabel,
            formNamePlaceholder: t.formNamePlaceholder,
            formEmailLabel: t.formEmailLabel,
            formEmailPlaceholder: t.formEmailPlaceholder,
            formSubjectLabel: t.formSubjectLabel,
            formSubjectOptionCollaboration: t.formSubjectOptionCollaboration,
            formSubjectOptionProposal: t.formSubjectOptionProposal,
            formSubjectOptionSponsorship: t.formSubjectOptionSponsorship,
            formSubjectOptionOther: t.formSubjectOptionOther,
            formMessageLabel: t.formMessageLabel,
            formMessagePlaceholder: t.formMessagePlaceholder,
            formSubmitButton: t.formSubmitButton,
            formSendingButton: t.formSendingButton,
            formSuccessMessage: t.formSuccessMessage,
            formErrorMessage: t.formErrorMessage,
            formValidationError: t.formValidationError,
            formTurnstileError: t.formTurnstileError,
          }}
        />
      </div>
    </main>
  );
}
