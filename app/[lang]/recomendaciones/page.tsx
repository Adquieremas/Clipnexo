import type { Metadata } from "next";
import Link from "next/link";
import RecommendedProducts from "@/components/RecommendedProducts";
import { buildSeoMetadata, getAbsoluteUrl } from "@/lib/seo";
import { fitSeoDescription } from "@/lib/media-seo";
import { getLocalizedRoute, normalizeLang, type SupportedLang } from "@/lib/routes";

type PageProps = { params: Promise<{ lang: string }> };

const CONTENT = {
  es: {
    metaTitle: "Recomendaciones para creadores | Clipnexo",
    metaDescription: "Productos y recursos que recomendamos a creadores de contenido: packs de diseño, efectos, plantillas y herramientas para tus videos y redes sociales.",
    h1: "Recomendaciones para creadores",
    lead: "Una selección de productos y recursos que usamos o consideramos útiles para creadores de contenido. Algunos enlaces son de afiliado: si compras a través de ellos, podemos recibir una comisión sin costo extra para ti.",
    whyTitle: "¿Por qué recomendamos estos productos?",
    whyText: "Clipnexo nació para ayudar a creadores de contenido con herramientas gratuitas. Esta sección reúne productos de terceros (cursos, packs de diseño, plantillas) que complementan lo que ofrecemos y que consideramos de valor real para tu trabajo diario.",
    faqTitle: "Preguntas frecuentes",
    faqs: [
      { q: "¿Qué es un enlace de afiliado?", a: "Es un enlace que, si compras el producto a través de él, nos da una pequeña comisión por la referencia. El precio que pagas es el mismo, no tiene costo extra para ti." },
      { q: "¿Clipnexo ha probado estos productos?", a: "Seleccionamos productos relevantes para creadores de contenido en base a su descripción y relevancia para nuestra audiencia. Te recomendamos revisar la página de cada producto antes de comprar." },
      { q: "¿Puedo sugerir un producto para esta página?", a: "Sí, puedes escribirnos desde la página de contacto con tu sugerencia." },
    ],
    breadcrumbHome: "Inicio",
    contactLabel: "Contacto",
  },
  en: {
    metaTitle: "Recommendations for creators | Clipnexo",
    metaDescription: "Products and resources we recommend to content creators: design packs, effects, templates and tools for your videos and social media.",
    h1: "Recommendations for creators",
    lead: "A selection of products and resources we use or find useful for content creators. Some links are affiliate links: if you buy through them, we may earn a commission at no extra cost to you.",
    whyTitle: "Why do we recommend these products?",
    whyText: "Clipnexo was built to help content creators with free tools. This section gathers third-party products (courses, design packs, templates) that complement what we offer and that we consider genuinely useful for your daily work.",
    faqTitle: "Frequently asked questions",
    faqs: [
      { q: "What is an affiliate link?", a: "It's a link that, if you buy the product through it, gives us a small commission for the referral. The price you pay stays the same, with no extra cost to you." },
      { q: "Has Clipnexo tested these products?", a: "We select products relevant to content creators based on their description and relevance to our audience. We recommend checking each product's own page before buying." },
      { q: "Can I suggest a product for this page?", a: "Yes, you can reach out through our contact page with your suggestion." },
    ],
    breadcrumbHome: "Home",
    contactLabel: "Contact",
  },
  pt: {
    metaTitle: "Recomendações para criadores | Clipnexo",
    metaDescription: "Produtos e recursos que recomendamos para criadores de conteúdo: pacotes de design, efeitos, modelos e ferramentas para seus vídeos e redes sociais.",
    h1: "Recomendações para criadores",
    lead: "Uma seleção de produtos e recursos que usamos ou consideramos úteis para criadores de conteúdo. Alguns links são de afiliado: se você comprar por eles, podemos receber uma comissão sem custo extra para você.",
    whyTitle: "Por que recomendamos esses produtos?",
    whyText: "O Clipnexo nasceu para ajudar criadores de conteúdo com ferramentas gratuitas. Esta seção reúne produtos de terceiros (cursos, pacotes de design, modelos) que complementam o que oferecemos e que consideramos de valor real para o seu trabalho diário.",
    faqTitle: "Perguntas frequentes",
    faqs: [
      { q: "O que é um link de afiliado?", a: "É um link que, se você comprar o produto por ele, nos dá uma pequena comissão pela indicação. O preço que você paga é o mesmo, sem custo extra para você." },
      { q: "O Clipnexo testou esses produtos?", a: "Selecionamos produtos relevantes para criadores de conteúdo com base em sua descrição e relevância para nosso público. Recomendamos conferir a página de cada produto antes de comprar." },
      { q: "Posso sugerir um produto para esta página?", a: "Sim, você pode entrar em contato pela nossa página de contato com sua sugestão." },
    ],
    breadcrumbHome: "Início",
    contactLabel: "Contato",
  },
} as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const currentLang = normalizeLang(lang);
  const c = CONTENT[currentLang];
  const metadata = buildSeoMetadata({
    title: c.metaTitle,
    description: fitSeoDescription(c.metaDescription, currentLang),
    routeKey: "recommendedProducts",
    lang: currentLang,
  });
  return { ...metadata, title: { absolute: c.metaTitle } };
}

export default async function RecommendedProductsPage({ params }: PageProps) {
  const { lang } = await params;
  const currentLang: SupportedLang = normalizeLang(lang);
  const c = CONTENT[currentLang];
  const canonical = getAbsoluteUrl(getLocalizedRoute("recommendedProducts", currentLang));
  const homeUrl = getAbsoluteUrl(getLocalizedRoute("home", currentLang));

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: c.breadcrumbHome, item: homeUrl },
      { "@type": "ListItem", position: 2, name: c.h1, item: canonical },
    ],
  };

  return (
    <main className="tool-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <section className="tool-hero">
        <div className="tool-hero-copy">
          <nav className="blog-breadcrumbs tool-breadcrumbs" aria-label="Breadcrumb">
            <Link href={getLocalizedRoute("home", currentLang)} className="blog-breadcrumb-link">
              {c.breadcrumbHome}
            </Link>
            <span className="blog-breadcrumb-sep">/</span>
            <span className="blog-breadcrumb-current">{c.h1}</span>
          </nav>
          <h1>{c.h1}</h1>
          <p>{c.lead}</p>
        </div>

        <RecommendedProducts lang={currentLang} />
      </section>

      <section className="tool-content">
        <section className="tool-section">
          <h2>{c.whyTitle}</h2>
          <p>{c.whyText}</p>
        </section>

        <section className="tool-section">
          <h2>{c.faqTitle}</h2>
          <div className="tool-faq-list">
            {c.faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
