import type { SupportedLang } from "@/lib/routes";
import { RECOMMENDED_PRODUCTS, getRecommendedProductImageUrl } from "@/lib/recommended-products";

const COPY: Record<SupportedLang, { title: string; disclosure: string; cta: string }> = {
  es: {
    title: "Recomendados para creadores",
    disclosure: "Enlace de afiliado: si compras a través de él, podemos recibir una comisión sin costo extra para ti.",
    cta: "Ver producto",
  },
  en: {
    title: "Recommended for creators",
    disclosure: "Affiliate link: if you buy through it, we may earn a commission at no extra cost to you.",
    cta: "View product",
  },
  pt: {
    title: "Recomendados para criadores",
    disclosure: "Link de afiliado: se você comprar por ele, podemos receber uma comissão sem custo extra para você.",
    cta: "Ver produto",
  },
};

export default function RecommendedProducts({ lang }: { lang: SupportedLang }) {
  const c = COPY[lang];

  return (
    <section className="home-section recommended-products-section">
      <div className="home-section-header">
        <h2>{c.title}</h2>
      </div>
      <div className="recommended-products-grid">
        {RECOMMENDED_PRODUCTS.map((product) => (
          <a
            key={product.id}
            href={product.url}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="recommended-product-card"
          >
            <div className="recommended-product-cover">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getRecommendedProductImageUrl(product)}
                alt={product.name}
                loading="lazy"
                decoding="async"
                className="recommended-product-thumb"
              />
            </div>
            <div className="recommended-product-body">
              <span className="recommended-product-badge">{product.badge[lang]}</span>
              <h3>{product.name}</h3>
              <p>{product.description[lang]}</p>
              <span className="recommended-product-cta">
                {c.cta}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M3 7H11M11 7L8 4M11 7L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </a>
        ))}
      </div>
      <p className="recommended-products-disclosure">{c.disclosure}</p>
    </section>
  );
}
