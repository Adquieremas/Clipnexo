import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { normalizeLang, type SupportedLang } from "@/lib/routes";
import { getAbsoluteUrl } from "@/lib/seo";
import {
  authors,
  getAuthorBySlug,
  getPostsByAuthorSlug,
  getAuthorUrl,
  getAbsoluteAuthorUrl,
  getAuthorAlternates,
} from "@/lib/blog-content";
import AuthorPageLayout from "@/components/blog/AuthorPageLayout";

type PageProps = {
  params: Promise<{ lang: string; authorSlug: string }>;
};

export async function generateStaticParams() {
  const langs: SupportedLang[] = ["es", "pt"];
  return Object.keys(authors).flatMap((authorSlug) => langs.map((lang) => ({ lang, authorSlug })));
}

const meta: Record<SupportedLang, (name: string, role: string) => { title: string; description: string }> = {
  es: (name, role) => ({
    title: `${name} - Autor en Clipnexo`,
    description: `Perfil y artículos de ${name}, ${role.toLowerCase()}.`,
  }),
  en: (name, role) => ({
    title: `${name} - Author at Clipnexo`,
    description: `Profile and articles by ${name}, ${role.toLowerCase()}.`,
  }),
  pt: (name, role) => ({
    title: `${name} - Autor na Clipnexo`,
    description: `Perfil e artigos de ${name}, ${role.toLowerCase()}.`,
  }),
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, authorSlug } = await params;
  const currentLang = normalizeLang(lang) as SupportedLang;
  const author = getAuthorBySlug(authorSlug);
  if (!author) return {};

  const { title, description } = meta[currentLang](author.name, author.role[currentLang]);
  const canonicalUrl = getAbsoluteAuthorUrl(authorSlug, currentLang);

  return {
    title,
    description,
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
    alternates: {
      canonical: canonicalUrl,
      languages: getAuthorAlternates(authorSlug),
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Clipnexo",
      locale: currentLang === "es" ? "es_ES" : currentLang === "pt" ? "pt_BR" : "en_US",
      type: "profile",
      images: [{ url: getAbsoluteUrl(author.image), width: 400, height: 400, alt: author.name }],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [getAbsoluteUrl(author.image)],
    },
  };
}

export default async function AuthorPage({ params }: PageProps) {
  const { lang, authorSlug } = await params;
  const currentLang = normalizeLang(lang) as SupportedLang;

  const author = getAuthorBySlug(authorSlug);
  if (!author) {
    notFound();
  }

  if (currentLang === "en") {
    permanentRedirect(getAuthorUrl(authorSlug, "en"));
  }

  const posts = getPostsByAuthorSlug(authorSlug);

  return <AuthorPageLayout author={author} lang={currentLang} posts={posts} />;
}
