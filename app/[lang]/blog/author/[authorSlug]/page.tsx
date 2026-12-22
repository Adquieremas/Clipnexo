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
  return Object.keys(authors).map((authorSlug) => ({ lang: "en", authorSlug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { authorSlug } = await params;
  const author = getAuthorBySlug(authorSlug);
  if (!author) return {};

  const title = `${author.name} - Author at Clipnexo`;
  const description = `Profile and articles by ${author.name}, ${author.role.en.toLowerCase()}.`;
  const canonicalUrl = getAbsoluteAuthorUrl(authorSlug, "en");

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
      locale: "en_US",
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

export default async function AuthorPageEn({ params }: PageProps) {
  const { lang, authorSlug } = await params;
  const currentLang = normalizeLang(lang) as SupportedLang;

  const author = getAuthorBySlug(authorSlug);
  if (!author) {
    notFound();
  }

  if (currentLang !== "en") {
    permanentRedirect(getAuthorUrl(authorSlug, currentLang));
  }

  const posts = getPostsByAuthorSlug(authorSlug);

  return <AuthorPageLayout author={author} lang="en" posts={posts} />;
}
