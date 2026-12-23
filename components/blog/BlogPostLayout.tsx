import type { ReactNode } from "react";
import Link from "next/link";
import { getLocalizedRoute, normalizeLang } from "@/lib/routes";
import { getAbsoluteUrl } from "@/lib/seo";
import {
  getBlogUrl,
  getBlogCategoryLabel,
  getAuthorUrl,
  type BlogPost,
  type BlogPostSection,
} from "@/lib/blog-content";
import BlogBreadcrumbs from "./BlogBreadcrumbs";
import CopyLinkButton from "./CopyLinkButton";
import TableOfContents from "./TableOfContents";

type Props = {
  post: BlogPost;
  lang: string;
  relatedPosts: BlogPost[];
  children?: ReactNode;
};

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const SHARE_UI: Record<string, { label: string }> = {
  es: { label: "Compartir este artículo" },
  en: { label: "Share this article" },
  pt: { label: "Compartilhar este artigo" },
};

function ShareButtons({ title, url, lang }: { title: string; url: string; lang: string }) {
  const currentLang = normalizeLang(lang);
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const networks = [
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      bg: "#1877F2",
      icon: (
        <path d="M13.5 21v-7.5h2.5l.5-3h-3V8.5c0-.87.24-1.46 1.49-1.46H16.5V4.36c-.26-.03-1.15-.11-2.19-.11-2.17 0-3.66 1.32-3.66 3.75V10.5H8v3h2.65V21z" />
      ),
    },
    {
      name: "X",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      bg: "#000000",
      icon: (
        <path d="M3 3l7.5 9.3L3.3 21H6l5.8-6.6L16.5 21H21l-7.9-9.8L20.4 3H18l-5.3 6-4.2-6z" />
      ),
    },
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      bg: "#0A66C2",
      icon: (
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56z" />
      ),
    },
    {
      name: "Pinterest",
      href: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}`,
      bg: "#E60023",
      icon: (
        <path d="M12 2a10 10 0 0 0-3.64 19.31c-.05-.78-.1-1.98.02-2.83.11-.76.7-4.86.7-4.86s-.18-.36-.18-.9c0-.84.49-1.47 1.09-1.47.52 0 .77.39.77.85 0 .52-.33 1.3-.5 2.02-.14.6.3 1.1.9 1.1 1.08 0 1.91-1.14 1.91-2.78 0-1.45-1.05-2.47-2.54-2.47-1.73 0-2.75 1.3-2.75 2.63 0 .52.2 1.08.45 1.39a.18.18 0 0 1 .04.17c-.05.2-.16.63-.18.72-.03.12-.1.15-.22.09-.84-.39-1.36-1.61-1.36-2.59 0-2.11 1.53-4.05 4.42-4.05 2.32 0 4.13 1.65 4.13 3.86 0 2.3-1.45 4.16-3.46 4.16-.68 0-1.31-.35-1.53-.77l-.42 1.59c-.15.58-.56 1.3-.84 1.74A10 10 0 1 0 12 2z" />
      ),
    },
    {
      name: "Threads",
      href: `https://www.threads.net/intent/post?text=${encodedTitle}%20${encodedUrl}`,
      bg: "#000000",
      icon: (
        <path d="M12.2 2C7 2 3.6 5.2 3.5 10.1v3.8C3.6 18.8 7 22 12.2 22c4.9 0 8.1-2.8 8.3-7l-2.4-.1c-.2 2.9-2.1 4.7-5.8 4.7-3.6 0-5.6-1.9-5.8-5v-.9c.2-3.1 2.2-5 5.7-5 1.9 0 3.3.6 4.2 1.6-.3.5-.5 1.1-.5 1.8 0 1.8 1.3 3 3.3 3 .5 0 1-.1 1.4-.2-.1 1-.6 1.8-1.5 2.4l1.6 1.5c1.3-1 2-2.5 2-4.5 0-3.6-2.7-6-6.3-6-1.1 0-2.1.2-3 .6C13.6 2.7 13 2 12.2 2zm2.1 8.1c0-.9.7-1.5 1.7-1.5s1.7.6 1.7 1.5-.7 1.5-1.7 1.5-1.7-.6-1.7-1.5z" />
      ),
    },
    {
      name: "WhatsApp",
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      bg: "#25D366",
      icon: (
        <path d="M12.04 2c-5.52 0-10 4.48-10 10 0 1.77.46 3.45 1.26 4.9L2 22l5.25-1.38a9.96 9.96 0 0 0 4.79 1.22h.01c5.52 0 10-4.48 10-10s-4.48-9.84-10.01-9.84Zm0 18.03h-.01c-1.5 0-2.96-.4-4.24-1.16l-.3-.18-3.12.82.83-3.04-.2-.31a8.02 8.02 0 0 1-1.23-4.28c0-4.42 3.6-8.02 8.03-8.02 2.14 0 4.15.84 5.67 2.35a7.96 7.96 0 0 1 2.34 5.68c0 4.42-3.6 8.14-8.03 8.14Zm4.4-6.02c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.93-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.46-.39-.4-.54-.41-.14-.01-.3-.01-.46-.01-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.43-.58 1.63-1.15.2-.57.2-1.05.14-1.15-.06-.1-.22-.16-.46-.28Z" />
      ),
    },
  ];

  return (
    <div className="blog-share">
      <span className="blog-share-label">{SHARE_UI[currentLang]?.label || SHARE_UI.es.label}</span>
      <div className="blog-share-buttons">
        {networks.map((n) => (
          <a key={n.name} href={n.href} target="_blank" rel="noopener noreferrer" aria-label={n.name} title={n.name} className="blog-share-button" style={{ background: n.bg }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
              {n.icon}
            </svg>
          </a>
        ))}
        <CopyLinkButton url={url} lang={currentLang} />
      </div>
    </div>
  );
}

const INLINE_LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/g;

function renderInlineText(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  INLINE_LINK_PATTERN.lastIndex = 0;
  while ((match = INLINE_LINK_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const [, label, url] = match;
    if (url.startsWith("/")) {
      nodes.push(
        <Link key={`link-${key++}`} href={url} className="blog-inline-link">
          {label}
        </Link>
      );
    } else {
      nodes.push(
        <a key={`link-${key++}`} href={url} target="_blank" rel="noopener noreferrer" className="blog-inline-link">
          {label}
        </a>
      );
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function SectionRenderer({ section, lang }: { section: BlogPostSection; lang: string }) {
  switch (section.type) {
    case "h2":
      return <h2 id={slugifyHeading(section.text)}>{section.text}</h2>;
    case "h3":
      return <h3>{section.text}</h3>;
    case "p":
      return <p>{renderInlineText(section.text)}</p>;
    case "ul":
      return (
        <ul>
          {section.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {section.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="blog-table-wrapper">
          <table className="blog-table">
            <thead>
              <tr>
                {section.table.headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "cta-tools": {
      const currentLang = normalizeLang(lang);
      return (
        <div className="blog-cta-tools">
          <p>{section.text}</p>
          <div className="blog-cta-links">
            {section.links.map((link) => (
              <Link
                key={link.routeKey}
                href={getLocalizedRoute(link.routeKey, currentLang)}
                className="blog-cta-link"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      );
    }
    case "cta-blog":
      return (
        <div className="blog-cta-affiliate">
          <p>{section.text}</p>
          <a
            href={section.href}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="blog-cta-affiliate-link"
          >
            {section.label}
          </a>
        </div>
      );
    case "note":
      return (
        <div className="blog-note">
          <p>{section.text}</p>
        </div>
      );
    case "image":
      return (
        <figure className="blog-inline-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={section.src} alt={section.alt} loading="lazy" />
          {section.caption && <figcaption>{section.caption}</figcaption>}
        </figure>
      );
    default:
      return null;
  }
}

function RelatedToolsSection({ post, lang }: { post: BlogPost; lang: string }) {
  const currentLang = normalizeLang(lang);

  const sectionTitle: Record<string, string> = {
    es: "Herramientas relacionadas",
    en: "Related tools",
    pt: "Ferramentas relacionadas",
  };

  if (!post.relatedToolRouteKeys?.length) return null;

  const toolLabels: Record<string, Record<string, string>> = {
    tiktokTools: { es: "Herramientas de TikTok", en: "TikTok tools", pt: "Ferramentas de TikTok" },
    youtubeTools: { es: "Herramientas de YouTube", en: "YouTube tools", pt: "Ferramentas de YouTube" },
    instagramTools: { es: "Herramientas de Instagram", en: "Instagram tools", pt: "Ferramentas de Instagram" },
    socialMediaTools: { es: "Herramientas para redes sociales", en: "Social media tools", pt: "Ferramentas para redes sociais" },
    shortVideoTools: { es: "Herramientas para videos cortos", en: "Short video tools", pt: "Ferramentas para vídeos curtos" },
    studentsTools: { es: "Herramientas para estudiantes", en: "Student tools", pt: "Ferramentas para estudantes" },
    tools: { es: "Todas las herramientas", en: "All tools", pt: "Todas as ferramentas" },
    tiktokHashtags: { es: "Generador de hashtags", en: "Hashtag generator", pt: "Gerador de hashtags" },
    tiktokCaptions: { es: "Generador de captions", en: "Caption generator", pt: "Gerador de legendas" },
    tiktokHooks: { es: "Ganchos virales", en: "Hook generator", pt: "Ganchos virais" },
    tiktokIdeas: { es: "Ideas para TikTok", en: "TikTok ideas", pt: "Ideias para TikTok" },
    tiktokBio: { es: "Bio para TikTok", en: "TikTok bio", pt: "Bio para TikTok" },
    youtubeTitleGenerator: { es: "Títulos para YouTube", en: "YouTube titles", pt: "Títulos para YouTube" },
    youtubeTagGenerator: { es: "Etiquetas para YouTube", en: "YouTube tags", pt: "Tags para YouTube" },
    youtubeHashtagGenerator: { es: "Hashtags para YouTube", en: "YouTube hashtags", pt: "Hashtags para YouTube" },
    youtubeDescriptionGenerator: { es: "Descripciones para YouTube", en: "YouTube descriptions", pt: "Descrições para YouTube" },
    youtubeThumbnailDownloader: { es: "Miniaturas YouTube", en: "YouTube thumbnails", pt: "Miniaturas YouTube" },
    instagramCaptionGenerator: { es: "Captions Instagram", en: "Instagram captions", pt: "Legendas Instagram" },
    instagramHashtagGenerator: { es: "Hashtags Instagram", en: "Instagram hashtags", pt: "Hashtags Instagram" },
    shortVideoScriptGenerator: { es: "Guiones videos cortos", en: "Short video scripts", pt: "Roteiros vídeos curtos" },
    socialMediaCharacterCounter: { es: "Contador caracteres", en: "Character counter", pt: "Contador caracteres" },
    socialMediaTextGenerator: { es: "Crear textos para redes sociales", en: "Social media text generator", pt: "Gerador de textos para redes sociais" },
    soundsLibrary: { es: "Biblioteca de sonidos", en: "Sound library", pt: "Biblioteca de sons" },
    memesLibrary: { es: "Memes gratis", en: "Free memes", pt: "Memes grátis" },
    emojiLibrary: { es: "Emojis gratis", en: "Free emojis", pt: "Emojis grátis" },
    shortVideoTitleHashtag: { es: "Títulos y hashtags para videos cortos", en: "Titles and hashtags for short videos", pt: "Títulos e hashtags para vídeos curtos" },
    wordCounter: { es: "Contador de palabras", en: "Word counter", pt: "Contador de palavras" },
    caseConverter: { es: "Convertir mayúsculas", en: "Case converter", pt: "Conversor de maiúsculas" },
    outlineGenerator: { es: "Generador de índice", en: "Outline generator", pt: "Gerador de índice" },
    assignmentTitleGenerator: { es: "Generador de títulos", en: "Title generator", pt: "Gerador de títulos" },
    introductionGenerator: { es: "Generador de introducciones", en: "Introduction generator", pt: "Gerador de introduções" },
    conclusionGenerator: { es: "Generador de conclusiones", en: "Conclusion generator", pt: "Gerador de conclusões" },
  };

  return (
    <section className="blog-section blog-section-related-tools">
      <h2>{sectionTitle[currentLang] || sectionTitle.es}</h2>
      <div className="blog-tools-grid">
        {post.relatedToolRouteKeys.map((routeKey) => (
          <Link
            key={routeKey}
            href={getLocalizedRoute(routeKey, currentLang)}
            className="blog-tool-card"
          >
            {toolLabels[routeKey]?.[currentLang] || routeKey}
          </Link>
        ))}
      </div>
    </section>
  );
}

function RelatedPostsSection({ posts, lang }: { posts: BlogPost[]; lang: string }) {
  if (!posts.length) return null;

  const sectionTitle: Record<string, string> = {
    es: "Artículos relacionados",
    en: "Related articles",
    pt: "Artigos relacionados",
  };

  const currentLang = normalizeLang(lang);

  return (
    <section className="blog-section blog-section-related">
      <h2>{sectionTitle[currentLang] || sectionTitle.es}</h2>
      <div className="blog-related-grid">
        {posts.map((related) => (
          <Link
            key={related.slugKey}
            href={getBlogUrl(related, lang)}
            className="blog-related-card"
          >
            <span className="blog-related-category">
              {getBlogCategoryLabel(related.category, lang)}
            </span>
            <span className="blog-related-title">
              {related.content[normalizeLang(lang) as "es" | "en" | "pt"].title}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function FAQSection({ faq, faqTitle }: { faq: { q: string; a: string }[]; faqTitle: string }) {
  if (!faq?.length) return null;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section className="blog-section blog-section-faq">
      <h2>{faqTitle}</h2>
      <div className="blog-faq-list">
        {faq.map((item) => (
          <details key={item.q} className="blog-faq-item">
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </section>
  );
}

export default function BlogPostLayout({ post, lang, relatedPosts }: Props) {
  const currentLang = normalizeLang(lang) as "es" | "en" | "pt";
  const data = post.content[currentLang];
  const blogUrl = getBlogUrl(post, currentLang);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: data.h1,
    description: data.description,
    url: getAbsoluteUrl(blogUrl),
    image: getAbsoluteUrl(post.coverImage),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.author.name,
      image: getAbsoluteUrl(post.author.image),
      url: post.author.url,
      sameAs: [post.author.url, post.author.linkedin],
    },
    publisher: {
      "@type": "Organization",
      name: "Clipnexo",
      url: "https://clipnexo.com",
    },
  };

  return (
    <main className="blog-post-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <BlogBreadcrumbs
        crumbs={[
          { label: "Clipnexo", href: `/${currentLang}` },
          { label: "Blog", href: `/${currentLang}/blog` },
          { label: data.title },
        ]}
      />

      <article className="blog-post-article">
        <header className="blog-post-header">
          <h1>{data.h1}</h1>
          <p className="blog-post-description">{data.description}</p>
          <div className="blog-post-byline">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.author.image} alt={post.author.name} className="blog-post-author-avatar" />
            <div>
              <p className="blog-post-author">
                {currentLang === "es" ? "Por" : currentLang === "en" ? "By" : "Por"}{" "}
                <Link href={getAuthorUrl(post.author.authorSlug, currentLang)} className="blog-post-author-link">
                  {post.author.name}
                </Link>
                <a
                  href={post.author.url}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label={currentLang === "es" ? "Sitio web" : currentLang === "en" ? "Website" : "Site"}
                  title={currentLang === "es" ? "Sitio web" : currentLang === "en" ? "Website" : "Site"}
                  className="blog-post-author-linkedin"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                  </svg>
                </a>
                <a
                  href={post.author.linkedin}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="blog-post-author-linkedin"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56z" />
                  </svg>
                </a>
              </p>
              <div className="blog-post-meta">
                <span>{post.readingTime} {currentLang === "es" ? "min de lectura" : currentLang === "en" ? "min read" : "min de leitura"}</span>
                <span>{currentLang === "es" ? "Actualizado" : currentLang === "en" ? "Updated" : "Atualizado"}: {post.updatedAt.slice(0, 10)}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="blog-post-cover">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.coverImage} alt={post.coverImageAlt[currentLang]} width={1200} height={630} />
        </div>

        <TableOfContents sections={data.sections} lang={currentLang} readingTime={post.readingTime} />

        <div className="blog-post-body">
          {data.sections.map((section, i) => (
            <div key={i} className="blog-post-section">
              <SectionRenderer section={section} lang={currentLang} />
            </div>
          ))}
        </div>

        <section className="blog-section blog-section-faq">
          <FAQSection faq={data.faq} faqTitle={data.faqTitle} />
        </section>

        <ShareButtons title={data.title} url={getAbsoluteUrl(blogUrl)} lang={currentLang} />

        <RelatedToolsSection post={post} lang={currentLang} />
        <RelatedPostsSection posts={relatedPosts} lang={currentLang} />
      </article>
    </main>
  );
}
