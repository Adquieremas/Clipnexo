import type { RouteKey } from "./routes";

type NavLink = {
  label: string;
  routeKey: RouteKey;
};

type NavDropdown = {
  label: string;
  links: NavLink[];
};

type NavMegaColumn = {
  title: string;
  routeKey?: RouteKey;
  links: NavLink[];
};

type NavMegaMenu = {
  label: string;
  columns: NavMegaColumn[];
  footerLink: NavLink;
};

export type NavLangContent = {
  tools: NavMegaMenu;
  resources: NavDropdown;
  sounds: string;
  soundsAll: string;
  blog: string;
  cta: string;
  language: string;
  mobileClose: string;
  mobileLegalLinks: NavLink[];
  mobileHighlightedTools: NavLink[];
  mobileHighlightedResources: NavLink[];
  mobileCtaPrimary: NavLink;
};

export const navigation: Record<string, NavLangContent> = {
  es: {
    tools: {
      label: "Herramientas",
      columns: [
        {
          title: "TikTok",
          routeKey: "tiktokTools",
          links: [
            { label: "Generador de hashtags", routeKey: "tiktokHashtags" },
            { label: "Generador de captions", routeKey: "tiktokCaptions" },
            { label: "Ideas para TikTok", routeKey: "tiktokIdeas" },
            { label: "Ganchos virales", routeKey: "tiktokHooks" },
          ],
        },
        {
          title: "YouTube",
          routeKey: "youtubeTools",
          links: [
            { label: "Generador de títulos", routeKey: "youtubeTitleGenerator" },
            { label: "Generador de etiquetas", routeKey: "youtubeTagGenerator" },
            { label: "Generador de hashtags", routeKey: "youtubeHashtagGenerator" },
            { label: "Descargar miniaturas", routeKey: "youtubeThumbnailDownloader" },
          ],
        },
        {
          title: "Instagram",
          routeKey: "instagramTools",
          links: [
            { label: "Captions para Instagram", routeKey: "instagramCaptionGenerator" },
            { label: "Hashtags para Instagram", routeKey: "instagramHashtagGenerator" },
            { label: "Bio para Instagram", routeKey: "instagramBioGenerator" },
            { label: "Ideas para Reels", routeKey: "instagramReelsIdeas" },
          ],
        },
        {
          title: "Redes sociales",
          routeKey: "socialMediaTools",
          links: [
            { label: "Crear textos para redes", routeKey: "socialMediaTextGenerator" },
            { label: "Contador de caracteres", routeKey: "socialMediaCharacterCounter" },
            { label: "Guiones para videos cortos", routeKey: "shortVideoScriptGenerator" },
            { label: "Títulos y hashtags", routeKey: "shortVideoTitleHashtag" },
            { label: "Stickers con sonido para WhatsApp", routeKey: "soundStickerGenerator" },
            { label: "Redimensionar imágenes", routeKey: "socialImageResizer" },
            { label: "Comprimir imágenes", routeKey: "imageCompressor" },
            { label: "Generador de paleta de colores", routeKey: "colorPaletteGenerator" },
            { label: "Eliminar metadatos EXIF", routeKey: "exifRemover" },
            { label: "Creador de foto de perfil", routeKey: "profilePictureMaker" },
            { label: "Extractor de emails y URLs", routeKey: "emailUrlExtractor" },
            { label: "Calculadora de tasa de interacción", routeKey: "engagementRateCalculator" },
            { label: "Generador de slugs", routeKey: "slugGenerator" },
            { label: "Calculadora de relación de aspecto", routeKey: "aspectRatioCalculator" },
            { label: "Generador de nombres de marca", routeKey: "brandNameGenerator" },
            { label: "Calculadora de tarifas para contenido patrocinado", routeKey: "sponsoredRateCalculator" },
            { label: "Generador de disclaimer de publicidad", routeKey: "sponsoredDisclosureGenerator" },
            { label: "Formateador de hashtags", routeKey: "hashtagFormatter" },
            { label: "Generador de texto bonito", routeKey: "fancyTextGenerator" },
            { label: "Extractor de hashtags y menciones", routeKey: "hashtagMentionExtractor" },
            { label: "Limpiador de URLs", routeKey: "urlCleaner" },
            { label: "Generador de enlaces UTM", routeKey: "utmLinkBuilder" },
            { label: "Divisor de hilos", routeKey: "threadSplitter" },
            { label: "Formateador de saltos de línea", routeKey: "lineBreakFormatter" },
            { label: "Limpiador de texto", routeKey: "textCleaner" },
            { label: "Buscar y reemplazar texto", routeKey: "findReplace" },
            { label: "Generador de Lorem Ipsum", routeKey: "loremIpsumGenerator" },
            { label: "Generador de contraseñas", routeKey: "passwordGenerator" },
            { label: "Selector aleatorio para sorteos", routeKey: "randomPicker" },
            { label: "Generador de números aleatorios", routeKey: "randomNumberGenerator" },
            { label: "Calculadora de edad", routeKey: "ageCalculator" },
            { label: "Conversor de unidades", routeKey: "unitConverter" },
            { label: "Calculadora de IMC", routeKey: "bmiCalculator" },
            { label: "Lanzador de dados y moneda", routeKey: "diceRoller" },
            { label: "Generador de colores aleatorios", routeKey: "randomColorGenerator" },
            { label: "Calculadora de propinas", routeKey: "tipCalculator" },
            { label: "Calculadora de préstamos", routeKey: "loanCalculator" },
            { label: "Calculadora de descuentos", routeKey: "discountCalculator" },
            { label: "Calculadora de calorías (TDEE)", routeKey: "calorieCalculator" },
            { label: "Generador de nombres aleatorios", routeKey: "randomNameGenerator" },
            { label: "Calculadora de tarifa freelance", routeKey: "freelanceRateCalculator" },
            { label: "Calculadora de CPM", routeKey: "cpmCalculator" },
            { label: "Calculadora de CPC", routeKey: "cpcCalculator" },
            { label: "Calculadora de CTR", routeKey: "ctrCalculator" },
            { label: "Calculadora de ROAS", routeKey: "roasCalculator" },
            { label: "Calculadora de tasa de conversión", routeKey: "conversionRateCalculator" },
            { label: "Generador de códigos QR", routeKey: "qrCodeGenerator" },
            { label: "Calculadora de interés compuesto", routeKey: "compoundInterestCalculator" },
            { label: "Calculadora científica", routeKey: "scientificCalculator" },
            { label: "Calculadora de estadística", routeKey: "statisticsCalculator" },
            { label: "Convertidor de salario por hora a anual", routeKey: "salaryCalculator" },
          ],
        },
        {
          title: "Estudiantes",
          routeKey: "studentsTools",
          links: [
            { label: "Contador de palabras", routeKey: "wordCounter" },
            { label: "Convertir mayúsculas", routeKey: "caseConverter" },
            { label: "Generar índice", routeKey: "outlineGenerator" },
            { label: "Generar títulos", routeKey: "assignmentTitleGenerator" },
          ],
        },
      ],
      footerLink: { label: "Ver todas las herramientas", routeKey: "tools" },
    },
    resources: {
      label: "Recursos",
      links: [
        { label: "Memes gratis", routeKey: "memesLibrary" },
        { label: "Stickers para WhatsApp", routeKey: "stickersLibrary" },
        { label: "Emojis gratis", routeKey: "emojiLibrary" },
        { label: "Herramientas populares", routeKey: "tools" },
        { label: "Guías para creadores", routeKey: "blog" },
        { label: "Recomendaciones para creadores", routeKey: "recommendedProducts" },
      ],
    },
    sounds: "Sonidos",
    soundsAll: "Biblioteca de sonidos",
    blog: "Blog",
    cta: "Ver herramientas",
    language: "Idioma",
    mobileClose: "Cerrar",
    mobileLegalLinks: [
      { label: "DMCA", routeKey: "dmca" },
      { label: "Privacidad", routeKey: "privacy" },
      { label: "Contacto", routeKey: "contact" },
    ],
    mobileHighlightedTools: [
      { label: "Todas las herramientas", routeKey: "tools" },
      { label: "Generador de hashtags para TikTok", routeKey: "tiktokHashtags" },
      { label: "Captions para Instagram", routeKey: "instagramCaptionGenerator" },
      { label: "Títulos de YouTube", routeKey: "youtubeTitleGenerator" },
      { label: "Contador de caracteres", routeKey: "socialMediaCharacterCounter" },
    ],
    mobileHighlightedResources: [
      { label: "Memes gratis", routeKey: "memesLibrary" },
      { label: "Stickers para WhatsApp", routeKey: "stickersLibrary" },
      { label: "Emojis gratis", routeKey: "emojiLibrary" },
      { label: "Guías para creadores", routeKey: "blog" },
      { label: "Crear textos para redes sociales", routeKey: "socialMediaTextGenerator" },
      { label: "Recomendaciones para creadores", routeKey: "recommendedProducts" },
    ],
    mobileCtaPrimary: { label: "Explorar herramientas de TikTok", routeKey: "tiktokTools" },
  },
  en: {
    tools: {
      label: "Tools",
      columns: [
        {
          title: "TikTok",
          routeKey: "tiktokTools",
          links: [
            { label: "Hashtag generator", routeKey: "tiktokHashtags" },
            { label: "Caption generator", routeKey: "tiktokCaptions" },
            { label: "TikTok video ideas", routeKey: "tiktokIdeas" },
            { label: "Hook generator", routeKey: "tiktokHooks" },
          ],
        },
        {
          title: "YouTube",
          routeKey: "youtubeTools",
          links: [
            { label: "Title generator", routeKey: "youtubeTitleGenerator" },
            { label: "Tag generator", routeKey: "youtubeTagGenerator" },
            { label: "Hashtag generator", routeKey: "youtubeHashtagGenerator" },
            { label: "Thumbnail downloader", routeKey: "youtubeThumbnailDownloader" },
          ],
        },
        {
          title: "Instagram",
          routeKey: "instagramTools",
          links: [
            { label: "Caption generator", routeKey: "instagramCaptionGenerator" },
            { label: "Hashtag generator", routeKey: "instagramHashtagGenerator" },
            { label: "Bio generator", routeKey: "instagramBioGenerator" },
            { label: "Reels ideas", routeKey: "instagramReelsIdeas" },
          ],
        },
        {
          title: "Social media",
          routeKey: "socialMediaTools",
          links: [
            { label: "Social media text generator", routeKey: "socialMediaTextGenerator" },
            { label: "Character counter", routeKey: "socialMediaCharacterCounter" },
            { label: "Short video scripts", routeKey: "shortVideoScriptGenerator" },
            { label: "Title & hashtag generator", routeKey: "shortVideoTitleHashtag" },
            { label: "WhatsApp sound sticker generator", routeKey: "soundStickerGenerator" },
            { label: "Resize images", routeKey: "socialImageResizer" },
            { label: "Compress images", routeKey: "imageCompressor" },
            { label: "Color palette generator", routeKey: "colorPaletteGenerator" },
            { label: "Remove EXIF metadata", routeKey: "exifRemover" },
            { label: "Profile picture maker", routeKey: "profilePictureMaker" },
            { label: "Email and URL extractor", routeKey: "emailUrlExtractor" },
            { label: "Engagement rate calculator", routeKey: "engagementRateCalculator" },
            { label: "Slug generator", routeKey: "slugGenerator" },
            { label: "Aspect ratio calculator", routeKey: "aspectRatioCalculator" },
            { label: "Brand name generator", routeKey: "brandNameGenerator" },
            { label: "Sponsored post rate calculator", routeKey: "sponsoredRateCalculator" },
            { label: "Sponsored disclosure generator", routeKey: "sponsoredDisclosureGenerator" },
            { label: "Hashtag formatter", routeKey: "hashtagFormatter" },
            { label: "Fancy text generator", routeKey: "fancyTextGenerator" },
            { label: "Hashtag & mention extractor", routeKey: "hashtagMentionExtractor" },
            { label: "URL cleaner", routeKey: "urlCleaner" },
            { label: "UTM link builder", routeKey: "utmLinkBuilder" },
            { label: "Thread splitter", routeKey: "threadSplitter" },
            { label: "Line break formatter", routeKey: "lineBreakFormatter" },
            { label: "Text cleaner", routeKey: "textCleaner" },
            { label: "Find & replace", routeKey: "findReplace" },
            { label: "Lorem Ipsum generator", routeKey: "loremIpsumGenerator" },
            { label: "Password generator", routeKey: "passwordGenerator" },
            { label: "Random picker for giveaways", routeKey: "randomPicker" },
            { label: "Random number generator", routeKey: "randomNumberGenerator" },
            { label: "Age calculator", routeKey: "ageCalculator" },
            { label: "Unit converter", routeKey: "unitConverter" },
            { label: "BMI calculator", routeKey: "bmiCalculator" },
            { label: "Dice roller & coin flip", routeKey: "diceRoller" },
            { label: "Random color generator", routeKey: "randomColorGenerator" },
            { label: "Tip calculator", routeKey: "tipCalculator" },
            { label: "Loan calculator", routeKey: "loanCalculator" },
            { label: "Discount calculator", routeKey: "discountCalculator" },
            { label: "Calorie calculator (TDEE)", routeKey: "calorieCalculator" },
            { label: "Random name generator", routeKey: "randomNameGenerator" },
            { label: "Freelance rate calculator", routeKey: "freelanceRateCalculator" },
            { label: "CPM calculator", routeKey: "cpmCalculator" },
            { label: "CPC calculator", routeKey: "cpcCalculator" },
            { label: "CTR calculator", routeKey: "ctrCalculator" },
            { label: "ROAS calculator", routeKey: "roasCalculator" },
            { label: "Conversion rate calculator", routeKey: "conversionRateCalculator" },
            { label: "QR code generator", routeKey: "qrCodeGenerator" },
            { label: "Compound interest calculator", routeKey: "compoundInterestCalculator" },
            { label: "Scientific calculator", routeKey: "scientificCalculator" },
            { label: "Statistics calculator", routeKey: "statisticsCalculator" },
            { label: "Hourly to annual salary calculator", routeKey: "salaryCalculator" },
          ],
        },
        {
          title: "Students",
          routeKey: "studentsTools",
          links: [
            { label: "Word counter", routeKey: "wordCounter" },
            { label: "Case converter", routeKey: "caseConverter" },
            { label: "Outline generator", routeKey: "outlineGenerator" },
            { label: "Title generator", routeKey: "assignmentTitleGenerator" },
          ],
        },
      ],
      footerLink: { label: "View all tools", routeKey: "tools" },
    },
    resources: {
      label: "Resources",
      links: [
        { label: "Free memes", routeKey: "memesLibrary" },
        { label: "WhatsApp stickers", routeKey: "stickersLibrary" },
        { label: "Free emojis", routeKey: "emojiLibrary" },
        { label: "Popular tools", routeKey: "tools" },
        { label: "Creator guides", routeKey: "blog" },
        { label: "Recommendations for creators", routeKey: "recommendedProducts" },
      ],
    },
    sounds: "Sounds",
    soundsAll: "Sound library",
    blog: "Blog",
    cta: "View tools",
    language: "Language",
    mobileClose: "Close",
    mobileLegalLinks: [
      { label: "DMCA", routeKey: "dmca" },
      { label: "Privacy", routeKey: "privacy" },
      { label: "Contact", routeKey: "contact" },
    ],
    mobileHighlightedTools: [
      { label: "All tools", routeKey: "tools" },
      { label: "TikTok hashtag generator", routeKey: "tiktokHashtags" },
      { label: "Instagram captions", routeKey: "instagramCaptionGenerator" },
      { label: "YouTube titles", routeKey: "youtubeTitleGenerator" },
      { label: "Character counter", routeKey: "socialMediaCharacterCounter" },
    ],
    mobileHighlightedResources: [
      { label: "Free memes", routeKey: "memesLibrary" },
      { label: "WhatsApp stickers", routeKey: "stickersLibrary" },
      { label: "Free emojis", routeKey: "emojiLibrary" },
      { label: "Creator guides", routeKey: "blog" },
      { label: "Social media text generator", routeKey: "socialMediaTextGenerator" },
      { label: "Recommendations for creators", routeKey: "recommendedProducts" },
    ],
    mobileCtaPrimary: { label: "Explore TikTok tools", routeKey: "tiktokTools" },
  },
  pt: {
    tools: {
      label: "Ferramentas",
      columns: [
        {
          title: "TikTok",
          routeKey: "tiktokTools",
          links: [
            { label: "Gerador de hashtags", routeKey: "tiktokHashtags" },
            { label: "Gerador de legendas", routeKey: "tiktokCaptions" },
            { label: "Ideias para TikTok", routeKey: "tiktokIdeas" },
            { label: "Ganchos virais", routeKey: "tiktokHooks" },
          ],
        },
        {
          title: "YouTube",
          routeKey: "youtubeTools",
          links: [
            { label: "Gerador de títulos", routeKey: "youtubeTitleGenerator" },
            { label: "Gerador de tags", routeKey: "youtubeTagGenerator" },
            { label: "Gerador de hashtags", routeKey: "youtubeHashtagGenerator" },
            { label: "Baixar miniaturas", routeKey: "youtubeThumbnailDownloader" },
          ],
        },
        {
          title: "Instagram",
          routeKey: "instagramTools",
          links: [
            { label: "Gerador de legendas", routeKey: "instagramCaptionGenerator" },
            { label: "Gerador de hashtags", routeKey: "instagramHashtagGenerator" },
            { label: "Bio para Instagram", routeKey: "instagramBioGenerator" },
            { label: "Ideias para Reels", routeKey: "instagramReelsIdeas" },
          ],
        },
        {
          title: "Redes sociais",
          routeKey: "socialMediaTools",
          links: [
            { label: "Criar textos para redes", routeKey: "socialMediaTextGenerator" },
            { label: "Contador de caracteres", routeKey: "socialMediaCharacterCounter" },
            { label: "Roteiros para vídeos curtos", routeKey: "shortVideoScriptGenerator" },
            { label: "Títulos e hashtags", routeKey: "shortVideoTitleHashtag" },
            { label: "Gerador de figurinhas com som", routeKey: "soundStickerGenerator" },
            { label: "Redimensionar imagens", routeKey: "socialImageResizer" },
            { label: "Comprimir imagens", routeKey: "imageCompressor" },
            { label: "Gerador de paleta de cores", routeKey: "colorPaletteGenerator" },
            { label: "Remover metadados EXIF", routeKey: "exifRemover" },
            { label: "Criador de foto de perfil", routeKey: "profilePictureMaker" },
            { label: "Extrator de emails e URLs", routeKey: "emailUrlExtractor" },
            { label: "Calculadora de taxa de engajamento", routeKey: "engagementRateCalculator" },
            { label: "Gerador de slugs", routeKey: "slugGenerator" },
            { label: "Calculadora de proporção de aspecto", routeKey: "aspectRatioCalculator" },
            { label: "Gerador de nomes de marca", routeKey: "brandNameGenerator" },
            { label: "Calculadora de tarifas para conteúdo patrocinado", routeKey: "sponsoredRateCalculator" },
            { label: "Gerador de aviso de publicidade", routeKey: "sponsoredDisclosureGenerator" },
            { label: "Formatador de hashtags", routeKey: "hashtagFormatter" },
            { label: "Gerador de texto bonito", routeKey: "fancyTextGenerator" },
            { label: "Extrator de hashtags e menções", routeKey: "hashtagMentionExtractor" },
            { label: "Limpador de URLs", routeKey: "urlCleaner" },
            { label: "Gerador de links UTM", routeKey: "utmLinkBuilder" },
            { label: "Divisor de threads", routeKey: "threadSplitter" },
            { label: "Formatador de quebras de linha", routeKey: "lineBreakFormatter" },
            { label: "Limpador de texto", routeKey: "textCleaner" },
            { label: "Localizar e substituir", routeKey: "findReplace" },
            { label: "Gerador de Lorem Ipsum", routeKey: "loremIpsumGenerator" },
            { label: "Gerador de senhas", routeKey: "passwordGenerator" },
            { label: "Seletor aleatório para sorteios", routeKey: "randomPicker" },
            { label: "Gerador de números aleatórios", routeKey: "randomNumberGenerator" },
            { label: "Calculadora de idade", routeKey: "ageCalculator" },
            { label: "Conversor de unidades", routeKey: "unitConverter" },
            { label: "Calculadora de IMC", routeKey: "bmiCalculator" },
            { label: "Lançador de dados e moeda", routeKey: "diceRoller" },
            { label: "Gerador de cores aleatórias", routeKey: "randomColorGenerator" },
            { label: "Calculadora de gorjeta", routeKey: "tipCalculator" },
            { label: "Calculadora de empréstimos", routeKey: "loanCalculator" },
            { label: "Calculadora de descontos", routeKey: "discountCalculator" },
            { label: "Calculadora de calorias (TDEE)", routeKey: "calorieCalculator" },
            { label: "Gerador de nomes aleatórios", routeKey: "randomNameGenerator" },
            { label: "Calculadora de tarifa freelancer", routeKey: "freelanceRateCalculator" },
            { label: "Calculadora de CPM", routeKey: "cpmCalculator" },
            { label: "Calculadora de CPC", routeKey: "cpcCalculator" },
            { label: "Calculadora de CTR", routeKey: "ctrCalculator" },
            { label: "Calculadora de ROAS", routeKey: "roasCalculator" },
            { label: "Calculadora de taxa de conversão", routeKey: "conversionRateCalculator" },
            { label: "Gerador de códigos QR", routeKey: "qrCodeGenerator" },
            { label: "Calculadora de juros compostos", routeKey: "compoundInterestCalculator" },
            { label: "Calculadora científica", routeKey: "scientificCalculator" },
            { label: "Calculadora de estatística", routeKey: "statisticsCalculator" },
            { label: "Conversor de salário por hora a anual", routeKey: "salaryCalculator" },
          ],
        },
        {
          title: "Estudantes",
          routeKey: "studentsTools",
          links: [
            { label: "Contador de palavras", routeKey: "wordCounter" },
            { label: "Conversor de maiúsculas", routeKey: "caseConverter" },
            { label: "Gerar índice", routeKey: "outlineGenerator" },
            { label: "Gerar títulos", routeKey: "assignmentTitleGenerator" },
          ],
        },
      ],
      footerLink: { label: "Ver todas as ferramentas", routeKey: "tools" },
    },
    resources: {
      label: "Recursos",
      links: [
        { label: "Memes grátis", routeKey: "memesLibrary" },
        { label: "Figurinhas para WhatsApp", routeKey: "stickersLibrary" },
        { label: "Emojis grátis", routeKey: "emojiLibrary" },
        { label: "Ferramentas populares", routeKey: "tools" },
        { label: "Guias para criadores", routeKey: "blog" },
        { label: "Recomendações para criadores", routeKey: "recommendedProducts" },
      ],
    },
    sounds: "Sons",
    soundsAll: "Biblioteca de sons",
    blog: "Blog",
    cta: "Ver ferramentas",
    language: "Idioma",
    mobileClose: "Fechar",
    mobileLegalLinks: [
      { label: "DMCA", routeKey: "dmca" },
      { label: "Privacidade", routeKey: "privacy" },
      { label: "Contato", routeKey: "contact" },
    ],
    mobileHighlightedTools: [
      { label: "Todas as ferramentas", routeKey: "tools" },
      { label: "Gerador de hashtags para TikTok", routeKey: "tiktokHashtags" },
      { label: "Legendas para Instagram", routeKey: "instagramCaptionGenerator" },
      { label: "Títulos do YouTube", routeKey: "youtubeTitleGenerator" },
      { label: "Contador de caracteres", routeKey: "socialMediaCharacterCounter" },
    ],
    mobileHighlightedResources: [
      { label: "Memes grátis", routeKey: "memesLibrary" },
      { label: "Figurinhas para WhatsApp", routeKey: "stickersLibrary" },
      { label: "Emojis grátis", routeKey: "emojiLibrary" },
      { label: "Guias para criadores", routeKey: "blog" },
      { label: "Gerador de textos para redes sociais", routeKey: "socialMediaTextGenerator" },
      { label: "Recomendações para criadores", routeKey: "recommendedProducts" },
    ],
    mobileCtaPrimary: { label: "Explorar ferramentas de TikTok", routeKey: "tiktokTools" },
  },
};
