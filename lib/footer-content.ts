import type { RouteKey } from "./routes";

type FooterLink = {
  label: string;
  routeKey: RouteKey;
};

type FooterColumn = {
  title: string;
  links: FooterLink[];
};

type FooterLangContent = {
  brandName: string;
  brandDescription: string;
  columns: FooterColumn[];
  bottomLine: string;
  tagline: string;
  ctaText: string;
  ctaButton: string;
};

export const footerContent: Record<string, FooterLangContent> = {
  es: {
    brandName: "Clipnexo",
    brandDescription:
      "Herramientas gratuitas para crear textos, generar hashtags y preparar contenido para redes sociales.",
    columns: [
      {
        title: "Herramientas principales",
        links: [
          { label: "Biblioteca de sonidos", routeKey: "soundsLibrary" },
          { label: "Emojis gratis", routeKey: "emojiLibrary" },
          { label: "Memes gratis", routeKey: "memesLibrary" },
          { label: "Stickers para WhatsApp", routeKey: "stickersLibrary" },
          { label: "Hashtags para TikTok", routeKey: "tiktokHashtags" },
          { label: "Captions para Instagram", routeKey: "instagramCaptionGenerator" },
          { label: "Títulos de YouTube", routeKey: "youtubeTitleGenerator" },
          { label: "Todas las herramientas", routeKey: "tools" },
        ],
      },
      {
        title: "Plataformas",
        links: [
          { label: "TikTok", routeKey: "tiktokTools" },
          { label: "YouTube", routeKey: "youtubeTools" },
          { label: "Instagram", routeKey: "instagramTools" },
          { label: "Facebook", routeKey: "facebookTools" },
          { label: "Videos cortos", routeKey: "shortVideoTools" },
          { label: "Estudiantes", routeKey: "studentsTools" },
        ],
      },
      {
        title: "Recursos",
        links: [
          { label: "Blog", routeKey: "blog" },
          { label: "Guías para creadores", routeKey: "blog" },
          { label: "Generador de hashtags", routeKey: "tiktokHashtags" },
          { label: "Contador de caracteres", routeKey: "socialMediaCharacterCounter" },
          { label: "Crear textos para redes sociales", routeKey: "socialMediaTextGenerator" },
          { label: "Recomendaciones para creadores", routeKey: "recommendedProducts" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "DMCA", routeKey: "dmca" },
          { label: "Política de privacidad", routeKey: "privacy" },
          { label: "Términos de servicio", routeKey: "terms" },
          { label: "Contacto", routeKey: "contact" },
          { label: "Acerca de", routeKey: "about" },
        ],
      },
    ],
    bottomLine: "© 2026 Clipnexo. Todos los derechos reservados.",
    tagline: "Hecho para creadores, marcas y equipos de contenido.",
    ctaText: "Explora todas las herramientas gratuitas de Clipnexo",
    ctaButton: "Ver herramientas",
  },
  en: {
    brandName: "Clipnexo",
    brandDescription:
      "Free tools to create texts, generate hashtags and prepare content for social media.",
    columns: [
      {
        title: "Main tools",
        links: [
          { label: "Sound library", routeKey: "soundsLibrary" },
          { label: "Free emojis", routeKey: "emojiLibrary" },
          { label: "Free memes", routeKey: "memesLibrary" },
          { label: "WhatsApp stickers", routeKey: "stickersLibrary" },
          { label: "TikTok hashtag generator", routeKey: "tiktokHashtags" },
          { label: "Instagram captions", routeKey: "instagramCaptionGenerator" },
          { label: "YouTube title generator", routeKey: "youtubeTitleGenerator" },
          { label: "All tools", routeKey: "tools" },
        ],
      },
      {
        title: "Platforms",
        links: [
          { label: "TikTok", routeKey: "tiktokTools" },
          { label: "YouTube", routeKey: "youtubeTools" },
          { label: "Instagram", routeKey: "instagramTools" },
          { label: "Facebook", routeKey: "facebookTools" },
          { label: "Short videos", routeKey: "shortVideoTools" },
          { label: "Students", routeKey: "studentsTools" },
        ],
      },
      {
        title: "Resources",
        links: [
          { label: "Blog", routeKey: "blog" },
          { label: "Creator guides", routeKey: "blog" },
          { label: "Hashtag generator", routeKey: "tiktokHashtags" },
          { label: "Character counter", routeKey: "socialMediaCharacterCounter" },
          { label: "Social media text generator", routeKey: "socialMediaTextGenerator" },
          { label: "Recommendations for creators", routeKey: "recommendedProducts" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "DMCA", routeKey: "dmca" },
          { label: "Privacy policy", routeKey: "privacy" },
          { label: "Terms of service", routeKey: "terms" },
          { label: "Contact", routeKey: "contact" },
          { label: "About", routeKey: "about" },
        ],
      },
    ],
    bottomLine: "© 2026 Clipnexo. All rights reserved.",
    tagline: "Built for creators, brands and content teams.",
    ctaText: "Explore all Clipnexo free tools",
    ctaButton: "View tools",
  },
  pt: {
    brandName: "Clipnexo",
    brandDescription:
      "Ferramentas gratuitas para criar textos, gerar hashtags e preparar conteúdo para redes sociais.",
    columns: [
      {
        title: "Ferramentas principais",
        links: [
          { label: "Biblioteca de sons", routeKey: "soundsLibrary" },
          { label: "Emojis grátis", routeKey: "emojiLibrary" },
          { label: "Memes grátis", routeKey: "memesLibrary" },
          { label: "Figurinhas para WhatsApp", routeKey: "stickersLibrary" },
          { label: "Gerador de hashtags para TikTok", routeKey: "tiktokHashtags" },
          { label: "Legendas para Instagram", routeKey: "instagramCaptionGenerator" },
          { label: "Gerador de títulos do YouTube", routeKey: "youtubeTitleGenerator" },
          { label: "Todas as ferramentas", routeKey: "tools" },
        ],
      },
      {
        title: "Plataformas",
        links: [
          { label: "TikTok", routeKey: "tiktokTools" },
          { label: "YouTube", routeKey: "youtubeTools" },
          { label: "Instagram", routeKey: "instagramTools" },
          { label: "Facebook", routeKey: "facebookTools" },
          { label: "Vídeos curtos", routeKey: "shortVideoTools" },
          { label: "Estudantes", routeKey: "studentsTools" },
        ],
      },
      {
        title: "Recursos",
        links: [
          { label: "Blog", routeKey: "blog" },
          { label: "Guias para criadores", routeKey: "blog" },
          { label: "Gerador de hashtags", routeKey: "tiktokHashtags" },
          { label: "Contador de caracteres", routeKey: "socialMediaCharacterCounter" },
          { label: "Gerador de textos para redes sociais", routeKey: "socialMediaTextGenerator" },
          { label: "Recomendações para criadores", routeKey: "recommendedProducts" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "DMCA", routeKey: "dmca" },
          { label: "Política de privacidade", routeKey: "privacy" },
          { label: "Termos de serviço", routeKey: "terms" },
          { label: "Contato", routeKey: "contact" },
          { label: "Sobre", routeKey: "about" },
        ],
      },
    ],
    bottomLine: "© 2026 Clipnexo. Todos os direitos reservados.",
    tagline: "Feito para criadores, marcas e equipes de conteúdo.",
    ctaText: "Explore todas as ferramentas gratuitas do Clipnexo",
    ctaButton: "Ver ferramentas",
  },
};
