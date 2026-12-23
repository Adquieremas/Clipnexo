import type { Metadata } from "next";
import Link from "next/link";
import { legalContent } from "@/lib/legal-content";
import { buildSeoMetadata } from "@/lib/seo";
import { getLocalizedRoute } from "@/lib/routes";
import { getAuthorUrl } from "@/lib/blog-content";

type Lang = "es" | "en" | "pt";

type AboutContent = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  lead: string;
  introTitle: string;
  intro: string;
  missionTitle: string;
  missionText: string;
  teamTitle: string;
  teamText: string[];
  teamLinkLabel: string;
  whyTitle: string;
  whyItems: string[];
  compatibilityTitle: string;
  compatibilityText: string;
  qualityTitle: string;
  qualityText: string;
  securityTitle: string;
  securityText: string;
  toolsTitle: string;
  toolsIntro: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  closingTitle: string;
  closingText: string;
};

type LegalContentWithAbout = typeof legalContent & {
  about?: Partial<Record<Lang, AboutContent>>;
};

type PageProps = {
  params: Promise<{
    lang: string;
  }>;
};

const fallbackAbout: Record<Lang, AboutContent> = {
  es: {
    metaTitle: "Acerca de Clipnexo y cómo funciona",
    metaDescription:
      "Conoce qué es Clipnexo, cómo funciona y por qué es una plataforma de herramientas gratuitas para creadores de contenido y editores de video.",
    title: "Acerca de Clipnexo",
    lead:
      "Clipnexo es una plataforma online de herramientas gratuitas para creadores de contenido: hashtags, captions, bios, guiones y títulos para TikTok, YouTube, Instagram y Facebook.",
    introTitle: "¿Qué es Clipnexo?",
    intro:
      "Clipnexo es una plataforma pensada para creadores de contenido y editores de video que necesitan generar hashtags, captions, bios, ideas, guiones y títulos sin registro ni instalación de software. Funciona desde el navegador y ofrece una experiencia simple para quienes buscan rapidez, compatibilidad y facilidad de uso. Además de los generadores de texto, el sitio incluye una biblioteca de sonidos, memes y stickers listos para descargar, herramientas pensadas para estudiantes y un blog con guías prácticas sobre TikTok, YouTube, Instagram y Facebook.",
    missionTitle: "Nuestra misión",
    missionText:
      "Nuestra misión es ofrecer herramientas confiables, rápidas y accesibles para preparar contenido en redes sociales sin complicaciones, manteniendo la privacidad del usuario y una experiencia estable en múltiples dispositivos.",
    teamTitle: "Quiénes somos",
    teamText: [
      "Clipnexo es un proyecto creado por Dilmer Huaman Loayza, especialista en marketing digital. Nació de una necesidad concreta: después de años usando herramientas sueltas y dispersas para generar hashtags, captions, guiones y otros recursos para redes sociales, decidimos reunir todo eso en un solo sitio, gratuito y sin registro.",
      "No somos una gran corporación de software: somos un proyecto enfocado en mantener cada herramienta simple, rápida y realmente útil, con contenido escrito a partir del uso real de cada plataforma, no de teoría genérica.",
    ],
    teamLinkLabel: "Conoce más sobre el autor",
    whyTitle: "¿Por qué usar Clipnexo?",
    whyItems: [
      "Genera hashtags, captions y bios para TikTok, Instagram y Facebook en segundos.",
      "Crea guiones y títulos para videos cortos de manera rápida y online.",
      "No requiere registro, instalación ni programas adicionales.",
      "Es compatible con Android, iPhone, tablet y PC.",
      "Está optimizado para ofrecer velocidad y facilidad de uso.",
    ],
    compatibilityTitle: "Compatible con celular, tablet y PC",
    compatibilityText:
      "Clipnexo se adapta a pantallas móviles y de escritorio, y funciona en navegadores modernos para que puedas usarlo en casa, en la oficina o mientras te desplazas.",
    qualityTitle: "Calidad y rendimiento",
    qualityText:
      "Clipnexo utiliza tecnología moderna para mantener una experiencia ágil y estable al generar hashtags, captions, guiones y títulos para tus redes sociales.",
    securityTitle: "Uso online sin instalar apps",
    securityText:
      "Clipnexo funciona directamente en tu navegador, sin necesidad de instalar aplicaciones pesadas, lo que simplifica el proceso y ayuda a proteger la privacidad del usuario.",
    toolsTitle: "Más herramientas de Clipnexo",
    toolsIntro:
      "Además de esta página informativa, puedes usar nuestras herramientas para TikTok, YouTube, Instagram, Facebook y estudiantes de forma rápida y sencilla.",
    faqTitle: "Preguntas frecuentes sobre Clipnexo",
    faqs: [
      {
        q: "¿Qué hace Clipnexo?",
        a: "Clipnexo permite generar hashtags, captions, bios, guiones y títulos para TikTok, YouTube, Instagram y Facebook desde el navegador.",
      },
      {
        q: "¿Necesito instalar una app para usar Clipnexo?",
        a: "No. Todo el proceso funciona online, directamente desde tu navegador, sin instalación ni registro.",
      },
      {
        q: "¿Clipnexo funciona en celular y computadora?",
        a: "Sí. Es compatible con teléfonos móviles, tablets, laptops y computadoras de escritorio.",
      },
      {
        q: "¿Clipnexo es gratis?",
        a: "Sí. Todas las herramientas de Clipnexo son gratuitas y no requieren registro.",
      },
      {
        q: "¿Quién creó Clipnexo?",
        a: "Clipnexo fue creado por Dilmer Huaman Loayza, especialista en marketing digital. Puedes conocer más sobre él en la sección de autor del blog.",
      },
    ],
    closingTitle: "Clipnexo: una plataforma práctica para creadores",
    closingText:
      "Si buscas una forma simple de preparar contenido para tus redes sociales, Clipnexo es una opción pensada para ofrecer rapidez, compatibilidad y facilidad de uso en una sola experiencia.",
  },
  en: {
    metaTitle: "About Clipnexo and How It Works",
    metaDescription:
      "Learn what Clipnexo is, how it works, and why it is a platform of free tools for content creators and video editors.",
    title: "About Clipnexo",
    lead:
      "Clipnexo is an online platform of free tools for content creators: hashtags, captions, bios, scripts and titles for TikTok, YouTube, Instagram and Facebook.",
    introTitle: "What is Clipnexo?",
    intro:
      "Clipnexo is a platform built for content creators and video editors who want to generate hashtags, captions, bios, ideas, scripts and titles without registration or software installation. It works directly in the browser and offers a simple experience focused on speed, compatibility, and ease of use. Besides the text generators, the site includes a library of sounds, memes and stickers ready to download, tools built for students, and a blog with practical guides on TikTok, YouTube, Instagram and Facebook.",
    missionTitle: "Our mission",
    missionText:
      "Our mission is to provide reliable, fast, and accessible tools for preparing social media content without complications, while preserving user privacy and a stable experience across multiple devices.",
    teamTitle: "Who we are",
    teamText: [
      "Clipnexo is a project created by Dilmer Huaman Loayza, a digital marketing specialist. It started from a concrete need: after years of using scattered, separate tools to generate hashtags, captions, scripts and other social media resources, we decided to bring all of that together in one free site with no sign-up required.",
      "We're not a large software corporation: we're a project focused on keeping every tool simple, fast and genuinely useful, with content written from real, hands-on use of each platform rather than generic theory.",
    ],
    teamLinkLabel: "Learn more about the author",
    whyTitle: "Why use Clipnexo?",
    whyItems: [
      "Generate hashtags, captions and bios for TikTok, Instagram and Facebook in seconds.",
      "Create scripts and titles for short videos quickly and online.",
      "No registration, installation, or extra software required.",
      "Compatible with Android, iPhone, tablet, and PC.",
      "Optimized for speed and ease of use.",
    ],
    compatibilityTitle: "Compatible with mobile, tablet, and PC",
    compatibilityText:
      "Clipnexo adapts to mobile and desktop screens and works in modern browsers so you can use it at home, at work, or on the go.",
    qualityTitle: "Quality and performance",
    qualityText:
      "Clipnexo uses modern technology to keep the experience fast and stable when generating hashtags, captions, scripts and titles for your social media.",
    securityTitle: "Online use without installing apps",
    securityText:
      "Clipnexo works directly in your browser without requiring heavy apps, which simplifies the process and helps protect user privacy.",
    toolsTitle: "More Clipnexo tools",
    toolsIntro:
      "Besides this information page, you can use our tools for TikTok, YouTube, Instagram, Facebook and students quickly and easily.",
    faqTitle: "Frequently asked questions about Clipnexo",
    faqs: [
      {
        q: "What does Clipnexo do?",
        a: "Clipnexo lets you generate hashtags, captions, bios, scripts and titles for TikTok, YouTube, Instagram and Facebook directly from the browser.",
      },
      {
        q: "Do I need to install an app to use Clipnexo?",
        a: "No. The whole process works online in your browser, with no installation or registration required.",
      },
      {
        q: "Does Clipnexo work on phone and computer?",
        a: "Yes. It is compatible with mobile phones, tablets, laptops, and desktop computers.",
      },
      {
        q: "Is Clipnexo free?",
        a: "Yes. All Clipnexo tools are free and require no sign-up.",
      },
      {
        q: "Who created Clipnexo?",
        a: "Clipnexo was created by Dilmer Huaman Loayza, a digital marketing specialist. You can learn more about him in the blog's author section.",
      },
    ],
    closingTitle: "Clipnexo: a practical platform for creators",
    closingText:
      "If you need a simple way to prepare content for your social media, Clipnexo is designed to offer speed, compatibility, and ease of use in one experience.",
  },
  pt: {
    metaTitle: "Sobre o Clipnexo e como funciona",
    metaDescription:
      "Saiba o que é o Clipnexo, como funciona e por que é uma plataforma de ferramentas gratuitas para criadores de conteúdo e editores de vídeo.",
    title: "Sobre o Clipnexo",
    lead:
      "Clipnexo é uma plataforma online de ferramentas gratuitas para criadores de conteúdo: hashtags, legendas, bios, roteiros e títulos para TikTok, YouTube, Instagram e Facebook.",
    introTitle: "O que é o Clipnexo?",
    intro:
      "Clipnexo é uma plataforma criada para criadores de conteúdo e editores de vídeo que desejam gerar hashtags, legendas, bios, ideias, roteiros e títulos sem registro nem instalação de software. Funciona diretamente no navegador e oferece uma experiência simples com foco em velocidade, compatibilidade e facilidade de uso. Além dos geradores de texto, o site conta com uma biblioteca de sons, memes e figurinhas prontos para baixar, ferramentas pensadas para estudantes e um blog com guias práticos sobre TikTok, YouTube, Instagram e Facebook.",
    missionTitle: "Nossa missão",
    missionText:
      "Nossa missão é oferecer ferramentas confiáveis, rápidas e acessíveis para preparar conteúdo nas redes sociais sem complicações, mantendo a privacidade do usuário e uma experiência estável em vários dispositivos.",
    teamTitle: "Quem somos",
    teamText: [
      "A Clipnexo é um projeto criado por Dilmer Huaman Loayza, especialista em marketing digital. Nasceu de uma necessidade concreta: depois de anos usando ferramentas soltas e dispersas para gerar hashtags, legendas, roteiros e outros recursos para redes sociais, decidimos reunir tudo isso em um só site, gratuito e sem cadastro.",
      "Não somos uma grande corporação de software: somos um projeto focado em manter cada ferramenta simples, rápida e realmente útil, com conteúdo escrito a partir do uso real de cada plataforma, não de teoria genérica.",
    ],
    teamLinkLabel: "Conheça mais sobre o autor",
    whyTitle: "Por que usar o Clipnexo?",
    whyItems: [
      "Gere hashtags, legendas e bios para TikTok, Instagram e Facebook em segundos.",
      "Crie roteiros e títulos para vídeos curtos de forma rápida e online.",
      "Não exige registro, instalação ou programas extras.",
      "Compatível com Android, iPhone, tablet e PC.",
      "Otimizado para velocidade e facilidade de uso.",
    ],
    compatibilityTitle: "Compatível com celular, tablet e PC",
    compatibilityText:
      "O Clipnexo se adapta a telas móveis e desktop e funciona em navegadores modernos para que você possa usá-lo em casa, no trabalho ou em movimento.",
    qualityTitle: "Qualidade e desempenho",
    qualityText:
      "O Clipnexo usa tecnologia moderna para manter a experiência rápida e estável ao gerar hashtags, legendas, roteiros e títulos para suas redes sociais.",
    securityTitle: "Uso online sem instalar aplicativos",
    securityText:
      "O Clipnexo funciona diretamente no navegador, sem necessidade de instalar aplicativos pesados, o que simplifica o processo e ajuda a proteger a privacidade do usuário.",
    toolsTitle: "Mais ferramentas do Clipnexo",
    toolsIntro:
      "Além desta página informativa, você pode usar nossas ferramentas para TikTok, YouTube, Instagram, Facebook e estudantes de forma rápida e simples.",
    faqTitle: "Perguntas frequentes sobre o Clipnexo",
    faqs: [
      {
        q: "O que o Clipnexo faz?",
        a: "O Clipnexo permite gerar hashtags, legendas, bios, roteiros e títulos para TikTok, YouTube, Instagram e Facebook diretamente no navegador.",
      },
      {
        q: "Preciso instalar um aplicativo para usar o Clipnexo?",
        a: "Não. Todo o processo funciona online no navegador, sem instalação nem registro.",
      },
      {
        q: "O Clipnexo funciona no celular e no computador?",
        a: "Sim. É compatível com celulares, tablets, notebooks e computadores de mesa.",
      },
      {
        q: "O Clipnexo é grátis?",
        a: "Sim. Todas as ferramentas do Clipnexo são gratuitas e não exigem cadastro.",
      },
      {
        q: "Quem criou o Clipnexo?",
        a: "O Clipnexo foi criado por Dilmer Huaman Loayza, especialista em marketing digital. Você pode conhecer mais sobre ele na seção de autor do blog.",
      },
    ],
    closingTitle: "Clipnexo: uma plataforma prática para criadores",
    closingText:
      "Se você procura uma maneira simples de preparar conteúdo para suas redes sociais, o Clipnexo foi pensado para oferecer velocidade, compatibilidade e facilidade de uso em uma única experiência.",
  },
};

function normalizeLang(lang: string): Lang {
  return ["es", "en", "pt"].includes(lang) ? (lang as Lang) : "es";
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const currentLang = normalizeLang(lang);
  const t = (legalContent as LegalContentWithAbout).about?.[currentLang] ?? fallbackAbout[currentLang];

  return buildSeoMetadata({
    title: t.metaTitle,
    description: t.metaDescription,
    routeKey: "about",
    lang: currentLang,
  });
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  const currentLang = normalizeLang(lang);
  const t = (legalContent as LegalContentWithAbout).about?.[currentLang] ?? fallbackAbout[currentLang];

  const toolLinks: Record<Lang, { labelTiktok: string; labelTools: string; hrefTiktok: string; hrefTools: string }> = {
    es: {
      labelTiktok: "Herramientas para TikTok",
      labelTools: "Todas las herramientas",
      hrefTiktok: getLocalizedRoute("tiktokTools", "es"),
      hrefTools: getLocalizedRoute("tools", "es"),
    },
    en: {
      labelTiktok: "TikTok tools",
      labelTools: "All tools",
      hrefTiktok: getLocalizedRoute("tiktokTools", "en"),
      hrefTools: getLocalizedRoute("tools", "en"),
    },
    pt: {
      labelTiktok: "Ferramentas de TikTok",
      labelTools: "Todas as ferramentas",
      hrefTiktok: getLocalizedRoute("tiktokTools", "pt"),
      hrefTools: getLocalizedRoute("tools", "pt"),
    },
  };

  const links = toolLinks[currentLang];
  const authorHref = getAuthorUrl("dilmer-huaman-loayza", currentLang);

  return (
    <main
      style={{
        maxWidth: "900px",
        margin: "32px auto 60px",
        padding: "20px",
        lineHeight: "1.7",
        color: "var(--text-primary)",
      }}
    >
      <section style={{ textAlign: "center", marginBottom: "42px" }}>
        <h1
          style={{
            fontSize: "clamp(28px, 4vw, 42px)",
            fontWeight: 800,
            color: "var(--text-primary)",
            lineHeight: "1.1",
            margin: "0 0 14px",
          }}
        >
          {t.title}
        </h1>

        <p
          style={{
            color: "var(--text-primary)",
            margin: "0 auto",
            fontSize: "17px",
            maxWidth: "780px",
            lineHeight: "1.7",
          }}
        >
          {t.lead}
        </p>
      </section>

      <section style={{ maxWidth: "780px", margin: "0 auto" }}>
        <section style={{ marginBottom: "28px" }}>
          <h2
            style={{
              fontSize: "clamp(22px, 3vw, 30px)",
              lineHeight: 1.2,
              fontWeight: 800,
              margin: "0 0 10px",
              color: "var(--text-primary)",
            }}
          >
            {t.introTitle}
          </h2>
          <p style={{ fontSize: "16px", lineHeight: 1.75, color: "var(--text-primary)", margin: 0 }}>
            {t.intro}
          </p>
        </section>

        <section style={{ marginBottom: "28px" }}>
          <h2
            style={{
              fontSize: "clamp(22px, 3vw, 30px)",
              lineHeight: 1.2,
              fontWeight: 800,
              margin: "0 0 10px",
              color: "var(--text-primary)",
            }}
          >
            {t.missionTitle}
          </h2>
          <p style={{ fontSize: "16px", lineHeight: 1.75, color: "var(--text-primary)", margin: 0 }}>
            {t.missionText}
          </p>
        </section>

        <section className="tool-card" style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", marginBottom: "12px" }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ color: "var(--accent)", flexShrink: 0, marginTop: "2px" }}>
              <circle cx="12" cy="8" r="3.4" stroke="currentColor" strokeWidth="1.6" />
              <path d="M5 20c0-3.6 3.1-6.2 7-6.2s7 2.6 7 6.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <h2
              style={{
                fontSize: "clamp(22px, 3vw, 30px)",
                lineHeight: 1.2,
                fontWeight: 800,
                margin: 0,
                color: "var(--text-primary)",
              }}
            >
              {t.teamTitle}
            </h2>
          </div>
          {t.teamText.map((paragraph, i) => (
            <p
              key={i}
              style={{
                fontSize: "16px",
                lineHeight: 1.75,
                color: "var(--text-primary)",
                margin: "0 0 14px",
              }}
            >
              {paragraph}
            </p>
          ))}
          <Link href={authorHref} className="tool-button-secondary" style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}>
            {t.teamLinkLabel}
          </Link>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2
            style={{
              fontSize: "clamp(22px, 3vw, 30px)",
              lineHeight: 1.2,
              fontWeight: 800,
              margin: "0 0 16px",
              color: "var(--text-primary)",
            }}
          >
            {t.whyTitle}
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "12px",
            }}
          >
            {t.whyItems.map((item) => (
              <div
                key={item}
                className="tool-card"
                style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "16px" }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  style={{ flexShrink: 0, marginTop: "2px", color: "var(--accent)" }}
                >
                  <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M6 10.3l2.6 2.6L14 7.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span style={{ fontSize: "15px", lineHeight: 1.6, color: "var(--text-primary)" }}>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
            }}
          >
            <div className="tool-card">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ color: "var(--accent)", marginBottom: "10px" }}>
                <rect x="6" y="2.5" width="9" height="15" rx="1.6" stroke="currentColor" strokeWidth="1.6" />
                <path d="M9 15.5h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <rect x="16.5" y="8" width="5.5" height="9" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              <h3 style={{ fontSize: "18px", fontWeight: 700, margin: "0 0 8px", color: "var(--text-primary)" }}>
                {t.compatibilityTitle}
              </h3>
              <p style={{ fontSize: "15px", lineHeight: 1.7, color: "var(--text-primary)", margin: 0 }}>
                {t.compatibilityText}
              </p>
            </div>

            <div className="tool-card">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ color: "var(--accent)", marginBottom: "10px" }}>
                <path d="M13 3L4 14h6l-1 7 9-11h-6l1-7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
              <h3 style={{ fontSize: "18px", fontWeight: 700, margin: "0 0 8px", color: "var(--text-primary)" }}>
                {t.qualityTitle}
              </h3>
              <p style={{ fontSize: "15px", lineHeight: 1.7, color: "var(--text-primary)", margin: 0 }}>
                {t.qualityText}
              </p>
            </div>

            <div className="tool-card">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ color: "var(--accent)", marginBottom: "10px" }}>
                <path d="M12 3l7 3v5c0 4.6-3 8.3-7 10-4-1.7-7-5.4-7-10V6l7-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
              <h3 style={{ fontSize: "18px", fontWeight: 700, margin: "0 0 8px", color: "var(--text-primary)" }}>
                {t.securityTitle}
              </h3>
              <p style={{ fontSize: "15px", lineHeight: 1.7, color: "var(--text-primary)", margin: 0 }}>
                {t.securityText}
              </p>
            </div>
          </div>
        </section>

        <section style={{ marginBottom: "28px" }}>
          <h2
            style={{
              fontSize: "clamp(22px, 3vw, 30px)",
              lineHeight: 1.2,
              fontWeight: 800,
              margin: "0 0 14px",
              color: "var(--text-primary)",
            }}
          >
            {t.faqTitle}
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {t.faqs.map((item, i) => (
              <div key={`${item.q}-${i}`} className="tool-card" style={{ padding: "18px 20px" }}>
                <h3
                  style={{
                    fontSize: "17px",
                    lineHeight: 1.35,
                    fontWeight: 700,
                    margin: "0 0 6px",
                    color: "var(--text-primary)",
                  }}
                >
                  {item.q}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: 1.7, color: "var(--text-primary)", margin: 0 }}>
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="tool-card" style={{ marginBottom: "28px", textAlign: "center" }}>
          <h2
            style={{
              fontSize: "clamp(22px, 3vw, 30px)",
              lineHeight: 1.2,
              fontWeight: 800,
              margin: "0 0 10px",
              color: "var(--text-primary)",
            }}
          >
            {t.toolsTitle}
          </h2>
          <p style={{ fontSize: "16px", lineHeight: 1.7, color: "var(--text-primary)", margin: "0 auto 18px", maxWidth: "560px" }}>
            {t.toolsIntro}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
            <Link href={links.hrefTools} className="tool-button" style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}>
              {links.labelTools}
            </Link>
            <Link href={links.hrefTiktok} className="tool-button-secondary" style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}>
              {links.labelTiktok}
            </Link>
          </div>
        </section>

        <section style={{ marginBottom: "8px" }}>
          <h2
            style={{
              fontSize: "clamp(22px, 3vw, 30px)",
              lineHeight: 1.2,
              fontWeight: 800,
              margin: "0 0 10px",
              color: "var(--text-primary)",
            }}
          >
            {t.closingTitle}
          </h2>
          <p style={{ fontSize: "16px", lineHeight: 1.75, color: "var(--text-primary)", margin: 0 }}>
            {t.closingText}
          </p>
        </section>
      </section>
    </main>
  );
}
