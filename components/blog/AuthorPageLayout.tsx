import Link from "next/link";
import { getLocalizedRoute, normalizeLang, type SupportedLang } from "@/lib/routes";
import type { AuthorProfile, BlogPost } from "@/lib/blog-content";
import BlogBreadcrumbs from "./BlogBreadcrumbs";
import BlogCard from "./BlogCard";

type Props = {
  author: AuthorProfile;
  lang: string;
  posts: BlogPost[];
};

const UI = {
  es: {
    blog: "Blog",
    articlesOne: "artículo publicado",
    articlesMany: "artículos publicados",
    website: "Sitio web",
    linkedin: "LinkedIn",
    contactPrefix: "¿Tienes una sugerencia o quieres contactarme? Escríbeme desde la",
    contactLink: "página de contacto",
    latestArticles: "Últimos artículos de",
  },
  en: {
    blog: "Blog",
    articlesOne: "article published",
    articlesMany: "articles published",
    website: "Website",
    linkedin: "LinkedIn",
    contactPrefix: "Have a suggestion or want to get in touch? Reach out through the",
    contactLink: "contact page",
    latestArticles: "Latest articles by",
  },
  pt: {
    blog: "Blog",
    articlesOne: "artigo publicado",
    articlesMany: "artigos publicados",
    website: "Site",
    linkedin: "LinkedIn",
    contactPrefix: "Tem uma sugestão ou quer falar comigo? Escreva pela",
    contactLink: "página de contato",
    latestArticles: "Últimos artigos de",
  },
} satisfies Record<SupportedLang, Record<string, string>>;

export default function AuthorPageLayout({ author, lang, posts }: Props) {
  const currentLang = normalizeLang(lang) as SupportedLang;
  const t = UI[currentLang];

  return (
    <main className="blog-post-page">
      <BlogBreadcrumbs
        crumbs={[
          { label: "Clipnexo", href: `/${currentLang}` },
          { label: t.blog, href: `/${currentLang}/blog` },
          { label: author.name },
        ]}
      />

      <section className="author-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={author.image} alt={author.name} className="author-hero-avatar" />
        <div>
          <h1 className="author-hero-name">{author.name}</h1>
          <p className="author-hero-role">{author.role[currentLang]}</p>
          <p className="author-hero-count">
            {posts.length} {posts.length === 1 ? t.articlesOne : t.articlesMany}
          </p>
          <div className="author-hero-links">
            <a href={author.url} target="_blank" rel="noopener noreferrer me" className="author-hero-link">
              {t.website}
            </a>
            <a href={author.linkedin} target="_blank" rel="noopener noreferrer me" className="author-hero-link">
              {t.linkedin}
            </a>
          </div>
        </div>
      </section>

      <section className="author-bio">
        {author.bio[currentLang].map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
        <p>
          {t.contactPrefix}{" "}
          <Link href={getLocalizedRoute("contact", currentLang)}>{t.contactLink}</Link>.
        </p>
      </section>

      {posts.length > 0 && (
        <section className="blog-section">
          <h2 className="blog-section-title">
            {t.latestArticles} {author.name}
          </h2>
          <div className="blog-grid">
            {posts.map((post) => (
              <BlogCard key={post.slugKey} post={post} lang={currentLang} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
