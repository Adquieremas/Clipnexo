import type { SupportedLang } from "./routes";

export const RECOMMENDED_PRODUCTS_CDN_BASE = "https://media.clipnexo.com";

export type RecommendedProduct = {
  id: string;
  url: string;
  name: string;
  imageKey: string;
  description: Record<SupportedLang, string>;
  badge: Record<SupportedLang, string>;
};

export function getRecommendedProductImageUrl(product: RecommendedProduct): string {
  return `${RECOMMENDED_PRODUCTS_CDN_BASE}/${product.imageKey}`;
}

// Curated affiliate/partner products relevant to content creators. Links use
// rel="sponsored noopener" and are disclosed as affiliate links in the UI.
export const RECOMMENDED_PRODUCTS: RecommendedProduct[] = [
  {
    id: "mega-pack-creador-de-contenido",
    url: "https://go.hotmart.com/O82869476Q?dp=1",
    name: "Mega Pack Creador de Contenido",
    imageKey: "recommended-products/mega-pack-creador-de-contenido-v2.webp",
    description: {
      es: "Pack de recursos digitales: efectos de sonido, emojis, memes, iconos, motion backgrounds, videos y más para tus ediciones.",
      en: "Digital resource bundle: sound effects, emojis, memes, icons, motion backgrounds, videos and more for your edits.",
      pt: "Pacote de recursos digitais: efeitos sonoros, emojis, memes, ícones, motion backgrounds, vídeos e mais para suas edições.",
    },
    badge: {
      es: "Recomendado",
      en: "Recommended",
      pt: "Recomendado",
    },
  },
  {
    id: "mega-pack-2000-libros-audiolibros",
    url: "https://go.hotmart.com/X92913484H",
    name: "Mega Pack 2000 Libros y Audiolibros",
    imageKey: "recommended-products/mega-pack-2000-libros-audiolibros.webp",
    description: {
      es: "Colección de libros y audiolibros sobre ventas, marketing, superación y crecimiento personal, útil para mejorar tu marca personal como creador.",
      en: "Collection of books and audiobooks on sales, marketing, self-improvement and personal growth, useful for building your personal brand as a creator.",
      pt: "Coleção de livros e audiolivros sobre vendas, marketing, superação e crescimento pessoal, útil para fortalecer sua marca pessoal como criador.",
    },
    badge: {
      es: "Recomendado",
      en: "Recommended",
      pt: "Recomendado",
    },
  },
  {
    id: "subtitulos-dinamicos-davinci-resolve",
    url: "https://go.hotmart.com/U107730904Y",
    name: "Subtítulos Dinámicos - Plugin DaVinci Resolve",
    imageKey: "recommended-products/subtitulos-dinamicos-davinci-resolve.webp",
    description: {
      es: "Plugin para DaVinci Resolve que transcribe tu video y genera subtítulos dinámicos automáticos, con un pack de más de 180 efectos de sonido incluido.",
      en: "A DaVinci Resolve plugin that transcribes your video and auto-generates dynamic subtitles, including a pack of 180+ sound effects.",
      pt: "Plugin para DaVinci Resolve que transcreve seu vídeo e gera legendas dinâmicas automáticas, com um pacote de mais de 180 efeitos sonoros incluído.",
    },
    badge: {
      es: "Recomendado",
      en: "Recommended",
      pt: "Recomendado",
    },
  },
];
