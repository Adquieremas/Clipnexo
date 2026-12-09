export type SupportedLang = "es" | "en" | "pt";

export type RouteKey =
  | "home"
  | "tiktokBio"
  | "tiktokIdeas"
  | "tiktokHooks"
  | "tiktokCaptions"
  | "tiktokHashtags"
  | "shortVideoTitleHashtag"
  | "about"
  | "blog"
  | "contact"
  | "privacy"
  | "terms"
  | "dmca"
  | "tools"
  | "soundsLibrary"
  | "emojiLibrary"
  | "memesLibrary"
  | "stickersLibrary"
  | "soundStickerGenerator"
  | "recommendedProducts"
  | "socialMediaTextGenerator"
  | "youtubeTagGenerator"
  | "youtubeTagExtractor"
  | "youtubeHashtagGenerator"
  | "youtubeHashtagExtractor"
  | "youtubeTitleGenerator"
  | "youtubeTitleExtractor"
  | "youtubeTitleLengthChecker"
  | "youtubeDescriptionGenerator"
  | "youtubeDescriptionExtractor"
  | "youtubeTitleCapitalization"
  | "youtubeEmbedCodeGenerator"
  | "youtubeTimestampLinkGenerator"
  | "youtubeSubscribeLinkGenerator"
  | "youtubeThumbnailDownloader"
  | "youtubeMoneyCalculator"
  | "youtubeViewRatioCalculator"
  | "instagramCaptionGenerator"
  | "instagramHashtagGenerator"
  | "instagramBioGenerator"
  | "instagramReelsIdeas"
  | "instagramReelsHooks"
  | "facebookPostGenerator"
  | "facebookAdGenerator"
  | "marketplaceTextGenerator"
  | "shortVideoScriptGenerator"
  | "socialMediaCharacterCounter"
  | "tiktokTools"
  | "youtubeTools"
  | "instagramTools"
  | "facebookTools"
  | "shortVideoTools"
  | "socialMediaTools"
  | "studentsTools"
  | "wordCounter"
  | "caseConverter"
  | "outlineGenerator"
  | "assignmentTitleGenerator"
  | "introductionGenerator"
  | "conclusionGenerator"
  | "textSummarizer"
  | "textParaphraser"
  | "apaCitationGenerator"
  | "textCorrector"
  | "pdfToText"
  | "textToPdf"
  | "pomodoroTimer"
  | "gradeAverageCalculator"
  | "studyScheduleGenerator"
  | "usernameGenerator"
  | "contentCalendarGenerator"
  | "socialImageResizer"
  | "imageCompressor"
  | "colorPaletteGenerator"
  | "exifRemover"
  | "profilePictureMaker"
  | "emailUrlExtractor"
  | "engagementRateCalculator"
  | "slugGenerator"
  | "aspectRatioCalculator"
  | "brandNameGenerator"
  | "sponsoredRateCalculator"
  | "sponsoredDisclosureGenerator"
  | "hashtagFormatter"
  | "fancyTextGenerator"
  | "hashtagMentionExtractor"
  | "urlCleaner"
  | "utmLinkBuilder"
  | "threadSplitter"
  | "lineBreakFormatter"
  | "textCleaner"
  | "findReplace"
  | "loremIpsumGenerator"
  | "passwordGenerator"
  | "randomPicker"
  | "randomNumberGenerator"
  | "ageCalculator"
  | "dateDifferenceCalculator"
  | "percentageCalculator"
  | "unitConverter"
  | "bmiCalculator"
  | "diceRoller"
  | "randomColorGenerator"
  | "tipCalculator"
  | "loanCalculator"
  | "discountCalculator"
  | "calorieCalculator"
  | "randomNameGenerator"
  | "freelanceRateCalculator"
  | "cpmCalculator"
  | "cpcCalculator"
  | "ctrCalculator"
  | "roasCalculator"
  | "conversionRateCalculator"
  | "qrCodeGenerator"
  | "compoundInterestCalculator"
  | "scientificCalculator"
  | "statisticsCalculator"
  | "salaryCalculator"
  | "readingTimeCalculator"
  | "textAnalyzer"
  | "duplicateWordFinder"
  | "repeatedPhraseFinder"
  | "textDiffChecker"
  | "removeDuplicateLines"
  | "sortLines"
  | "stripHtmlTags"
  | "textRedactor"
  | "fancyTextToPlain"
  | "profitMarginCalculator"
  | "markupCalculator"
  | "breakEvenCalculator"
  | "roiCalculator"
  | "commissionCalculator"
  | "salesTaxCalculator"
  | "simpleInterestCalculator"
  | "barcodeGenerator"
  | "captionFormatter"
  | "extractPhoneNumbers"
  | "removeEmptyLines"
  | "removeExtraSpaces"
  | "shuffleLines"
  | "smartQuotesConverter"
  | "extractNumbers"
  | "invoiceGenerator"
  | "priceQuoteGenerator"
  | "savingsGoalCalculator"
  | "fractionCalculator"
  | "quadraticEquationSolver"
  | "gcdLcmCalculator"
  | "countdownTimer"
  | "stopwatch"
  | "timeZoneConverter"
  | "ean13BarcodeGenerator"
  | "primeNumberChecker"
  | "logarithmCalculator"
  | "exponentRootCalculator"
  | "romanNumeralConverter"
  | "numberToWords"
  | "timeCalculator"
  | "expenseReportGenerator"
  | "revenueCalculator"
  | "colorConverter"
  | "dpiPrintSizeCalculator"
  | "receiptGenerator"
  | "timesheetInvoiceGenerator"
  | "creditNoteGenerator"
  | "moduloCalculator"
  | "cagrCalculator"
  | "inflationCalculator"
  | "purchaseOrderGenerator"
  | "randomTeamGenerator"
  | "sleepCycleCalculator"
  | "macroCalculator";

const TRAILING_SLASH_REGEX = /\/$/;

export const supportedLangs: readonly SupportedLang[] = ["es", "en", "pt"];

export const localizedRoutes: Readonly<Record<RouteKey, Readonly<Record<SupportedLang, string>>>> = {
  home: {
    es: "/es",
    en: "/en",
    pt: "/pt",
  },
  tiktokBio: {
    es: "/es/generador-bio-tiktok",
    en: "/en/tiktok-bio-generator",
    pt: "/pt/gerador-bio-tiktok",
  },
  tiktokIdeas: {
    es: "/es/ideas-para-tiktok",
    en: "/en/tiktok-video-ideas",
    pt: "/pt/ideias-para-tiktok",
  },
  tiktokHooks: {
    es: "/es/ganchos-virales-tiktok",
    en: "/en/tiktok-hook-generator",
    pt: "/pt/ganchos-virais-tiktok",
  },
  tiktokCaptions: {
    es: "/es/generador-captions-tiktok",
    en: "/en/tiktok-caption-generator",
    pt: "/pt/gerador-legendas-tiktok",
  },
  tiktokHashtags: {
    es: "/es/generador-hashtags-tiktok",
    en: "/en/tiktok-hashtag-generator",
    pt: "/pt/gerador-hashtags-tiktok",
  },
  shortVideoTitleHashtag: {
    es: "/es/generador-titulos-hashtags-videos-cortos",
    en: "/en/short-video-title-hashtag-generator",
    pt: "/pt/gerador-titulos-hashtags-videos-curtos",
  },
  about: {
    es: "/es/acerca-de",
    en: "/en/acerca-de",
    pt: "/pt/acerca-de",
  },
  blog: {
    es: "/es/blog",
    en: "/en/blog",
    pt: "/pt/blog",
  },
  contact: {
    es: "/es/contacto",
    en: "/en/contacto",
    pt: "/pt/contacto",
  },
  privacy: {
    es: "/es/politica-de-privacidad",
    en: "/en/politica-de-privacidad",
    pt: "/pt/politica-de-privacidad",
  },
  terms: {
    es: "/es/terminos-de-servicio",
    en: "/en/terminos-de-servicio",
    pt: "/pt/terminos-de-servicio",
  },
  dmca: {
    es: "/es/dmca",
    en: "/en/dmca",
    pt: "/pt/dmca",
  },
  tools: {
    es: "/es/herramientas",
    en: "/en/tools",
    pt: "/pt/ferramentas",
  },
  soundsLibrary: {
    es: "/es/sonidos",
    en: "/en/sounds",
    pt: "/pt/sons",
  },
  emojiLibrary: {
    es: "/es/emojis-gratis",
    en: "/en/free-emojis",
    pt: "/pt/emojis-gratis",
  },
  memesLibrary: {
    es: "/es/memes-gratis",
    en: "/en/free-memes",
    pt: "/pt/memes-gratis",
  },
  stickersLibrary: {
    es: "/es/stickers-whatsapp",
    en: "/en/whatsapp-stickers",
    pt: "/pt/figurinhas-whatsapp",
  },
  soundStickerGenerator: {
    es: "/es/generador-stickers-sonido-whatsapp",
    en: "/en/sound-sticker-generator-whatsapp",
    pt: "/pt/gerador-figurinhas-som-whatsapp",
  },
  recommendedProducts: {
    es: "/es/recomendaciones",
    en: "/en/recommendations",
    pt: "/pt/recomendacoes",
  },
  socialMediaTextGenerator: {
    es: "/es/crear-textos-redes-sociales",
    en: "/en/social-media-text-generator",
    pt: "/pt/gerador-textos-redes-sociais",
  },
  youtubeTagGenerator: {
    es: "/es/generador-etiquetas-youtube",
    en: "/en/youtube-tag-generator",
    pt: "/pt/gerador-tags-youtube",
  },
  youtubeTagExtractor: {
    es: "/es/extractor-etiquetas-youtube",
    en: "/en/youtube-tag-extractor",
    pt: "/pt/extrator-tags-youtube",
  },
  youtubeHashtagGenerator: {
    es: "/es/generador-hashtags-youtube",
    en: "/en/youtube-hashtag-generator",
    pt: "/pt/gerador-hashtags-youtube",
  },
  youtubeHashtagExtractor: {
    es: "/es/extractor-hashtags-youtube",
    en: "/en/youtube-hashtag-extractor",
    pt: "/pt/extrator-hashtags-youtube",
  },
  youtubeTitleGenerator: {
    es: "/es/generador-titulos-youtube",
    en: "/en/youtube-title-generator",
    pt: "/pt/gerador-titulos-youtube",
  },
  youtubeTitleExtractor: {
    es: "/es/extractor-titulos-youtube",
    en: "/en/youtube-title-extractor",
    pt: "/pt/extrator-titulos-youtube",
  },
  youtubeTitleLengthChecker: {
    es: "/es/comprobar-longitud-titulo-youtube",
    en: "/en/youtube-title-length-checker",
    pt: "/pt/verificar-tamanho-titulo-youtube",
  },
  youtubeDescriptionGenerator: {
    es: "/es/generador-descripciones-youtube",
    en: "/en/youtube-description-generator",
    pt: "/pt/gerador-descricoes-youtube",
  },
  youtubeDescriptionExtractor: {
    es: "/es/extractor-descripcion-youtube",
    en: "/en/youtube-description-extractor",
    pt: "/pt/extrator-descricao-youtube",
  },
  youtubeTitleCapitalization: {
    es: "/es/mayusculas-titulos-youtube",
    en: "/en/youtube-title-capitalization",
    pt: "/pt/maiusculas-titulos-youtube",
  },
  youtubeEmbedCodeGenerator: {
    es: "/es/generador-codigo-insercion-youtube",
    en: "/en/youtube-embed-code-generator",
    pt: "/pt/gerador-codigo-incorporacao-youtube",
  },
  youtubeTimestampLinkGenerator: {
    es: "/es/generador-enlaces-tiempo-youtube",
    en: "/en/youtube-timestamp-link-generator",
    pt: "/pt/gerador-links-tempo-youtube",
  },
  youtubeSubscribeLinkGenerator: {
    es: "/es/generador-enlaces-suscripcion-youtube",
    en: "/en/youtube-subscribe-link-generator",
    pt: "/pt/gerador-links-inscricao-youtube",
  },
  youtubeThumbnailDownloader: {
    es: "/es/descargar-miniaturas-youtube",
    en: "/en/youtube-thumbnail-downloader",
    pt: "/pt/baixar-miniaturas-youtube",
  },
  youtubeMoneyCalculator: {
    es: "/es/calculadora-dinero-youtube",
    en: "/en/youtube-money-calculator",
    pt: "/pt/calculadora-dinheiro-youtube",
  },
  youtubeViewRatioCalculator: {
    es: "/es/calculadora-proporcion-vistas-youtube",
    en: "/en/youtube-view-ratio-calculator",
    pt: "/pt/calculadora-proporcao-views-youtube",
  },
  instagramCaptionGenerator: {
    es: "/es/generador-captions-instagram",
    en: "/en/instagram-caption-generator",
    pt: "/pt/gerador-legendas-instagram",
  },
  instagramHashtagGenerator: {
    es: "/es/generador-hashtags-instagram",
    en: "/en/instagram-hashtag-generator",
    pt: "/pt/gerador-hashtags-instagram",
  },
  instagramBioGenerator: {
    es: "/es/generador-bio-instagram",
    en: "/en/instagram-bio-generator",
    pt: "/pt/gerador-bio-instagram",
  },
  instagramReelsIdeas: {
    es: "/es/ideas-para-reels",
    en: "/en/instagram-reels-ideas",
    pt: "/pt/ideias-para-reels",
  },
  instagramReelsHooks: {
    es: "/es/ganchos-para-reels",
    en: "/en/instagram-reels-hook-generator",
    pt: "/pt/ganchos-para-reels",
  },
  facebookPostGenerator: {
    es: "/es/generador-posts-facebook",
    en: "/en/facebook-post-generator",
    pt: "/pt/gerador-posts-facebook",
  },
  facebookAdGenerator: {
    es: "/es/generador-anuncios-facebook",
    en: "/en/facebook-ad-generator",
    pt: "/pt/gerador-anuncios-facebook",
  },
  marketplaceTextGenerator: {
    es: "/es/generador-textos-marketplace",
    en: "/en/marketplace-text-generator",
    pt: "/pt/gerador-textos-marketplace",
  },
  shortVideoScriptGenerator: {
    es: "/es/generador-guiones-videos-cortos",
    en: "/en/short-video-script-generator",
    pt: "/pt/gerador-roteiros-videos-curtos",
  },
  socialMediaCharacterCounter: {
    es: "/es/contador-caracteres-redes-sociales",
    en: "/en/social-media-character-counter",
    pt: "/pt/contador-caracteres-redes-sociais",
  },
  tiktokTools: {
    es: "/es/herramientas/tiktok",
    en: "/en/tools/tiktok",
    pt: "/pt/ferramentas/tiktok",
  },
  youtubeTools: {
    es: "/es/herramientas/youtube",
    en: "/en/tools/youtube",
    pt: "/pt/ferramentas/youtube",
  },
  instagramTools: {
    es: "/es/herramientas/instagram",
    en: "/en/tools/instagram",
    pt: "/pt/ferramentas/instagram",
  },
  facebookTools: {
    es: "/es/herramientas/facebook",
    en: "/en/tools/facebook",
    pt: "/pt/ferramentas/facebook",
  },
  shortVideoTools: {
    es: "/es/herramientas/videos-cortos",
    en: "/en/tools/short-videos",
    pt: "/pt/ferramentas/videos-curtos",
  },
  socialMediaTools: {
    es: "/es/herramientas/redes-sociales",
    en: "/en/tools/social-media",
    pt: "/pt/ferramentas/redes-sociais",
  },
  studentsTools: {
    es: "/es/herramientas/estudiantes",
    en: "/en/tools/students",
    pt: "/pt/ferramentas/estudantes",
  },
  wordCounter: {
    es: "/es/contador-palabras-caracteres",
    en: "/en/word-character-counter",
    pt: "/pt/contador-palavras-caracteres",
  },
  caseConverter: {
    es: "/es/convertidor-mayusculas-minusculas",
    en: "/en/case-converter",
    pt: "/pt/conversor-maiusculas-minusculas",
  },
  outlineGenerator: {
    es: "/es/generador-indice-trabajos",
    en: "/en/outline-generator",
    pt: "/pt/gerador-indice-trabalhos",
  },
  assignmentTitleGenerator: {
    es: "/es/generador-titulos-trabajos",
    en: "/en/assignment-title-generator",
    pt: "/pt/gerador-titulos-trabalhos",
  },
  introductionGenerator: {
    es: "/es/generador-introducciones",
    en: "/en/introduction-generator",
    pt: "/pt/gerador-introducoes",
  },
  conclusionGenerator: {
    es: "/es/generador-conclusiones",
    en: "/en/conclusion-generator",
    pt: "/pt/gerador-conclusoes",
  },
  textSummarizer: {
    es: "/es/resumidor-texto",
    en: "/en/text-summarizer",
    pt: "/pt/resumidor-texto",
  },
  textParaphraser: {
    es: "/es/parafraseador-texto",
    en: "/en/text-paraphraser",
    pt: "/pt/parafraseador-texto",
  },
  apaCitationGenerator: {
    es: "/es/generador-citas-apa",
    en: "/en/apa-citation-generator",
    pt: "/pt/gerador-citacoes-apa",
  },
  textCorrector: {
    es: "/es/corrector-texto",
    en: "/en/text-corrector",
    pt: "/pt/corretor-texto",
  },
  pdfToText: {
    es: "/es/pdf-a-texto",
    en: "/en/pdf-to-text",
    pt: "/pt/pdf-para-texto",
  },
  textToPdf: {
    es: "/es/texto-a-pdf",
    en: "/en/text-to-pdf",
    pt: "/pt/texto-para-pdf",
  },
  pomodoroTimer: {
    es: "/es/temporizador-pomodoro",
    en: "/en/pomodoro-timer",
    pt: "/pt/temporizador-pomodoro",
  },
  gradeAverageCalculator: {
    es: "/es/calculadora-promedio-notas",
    en: "/en/grade-average-calculator",
    pt: "/pt/calculadora-media-notas",
  },
  studyScheduleGenerator: {
    es: "/es/generador-horario-estudio",
    en: "/en/study-schedule-generator",
    pt: "/pt/gerador-horario-estudo",
  },
  usernameGenerator: {
    es: "/es/generador-nombres-usuario",
    en: "/en/username-generator",
    pt: "/pt/gerador-nomes-usuario",
  },
  contentCalendarGenerator: {
    es: "/es/generador-calendario-contenido",
    en: "/en/content-calendar-generator",
    pt: "/pt/gerador-calendario-conteudo",
  },
  socialImageResizer: {
    es: "/es/redimensionar-imagenes-redes-sociales",
    en: "/en/social-media-image-resizer",
    pt: "/pt/redimensionar-imagens-redes-sociais",
  },
  imageCompressor: {
    es: "/es/comprimir-imagenes",
    en: "/en/image-compressor",
    pt: "/pt/comprimir-imagens",
  },
  colorPaletteGenerator: {
    es: "/es/generador-paleta-colores",
    en: "/en/color-palette-generator",
    pt: "/pt/gerador-paleta-cores",
  },
  exifRemover: {
    es: "/es/eliminar-metadatos-exif",
    en: "/en/exif-remover",
    pt: "/pt/remover-metadados-exif",
  },
  profilePictureMaker: {
    es: "/es/creador-foto-perfil",
    en: "/en/profile-picture-maker",
    pt: "/pt/criador-foto-perfil",
  },
  emailUrlExtractor: {
    es: "/es/extractor-emails-urls",
    en: "/en/email-url-extractor",
    pt: "/pt/extrator-emails-urls",
  },
  engagementRateCalculator: {
    es: "/es/calculadora-tasa-interaccion",
    en: "/en/engagement-rate-calculator",
    pt: "/pt/calculadora-taxa-engajamento",
  },
  slugGenerator: {
    es: "/es/generador-de-slugs",
    en: "/en/slug-generator",
    pt: "/pt/gerador-de-slugs",
  },
  aspectRatioCalculator: {
    es: "/es/calculadora-relacion-aspecto",
    en: "/en/aspect-ratio-calculator",
    pt: "/pt/calculadora-proporcao-aspecto",
  },
  brandNameGenerator: {
    es: "/es/generador-nombres-marca",
    en: "/en/brand-name-generator",
    pt: "/pt/gerador-nomes-marca",
  },
  sponsoredRateCalculator: {
    es: "/es/calculadora-tarifas-contenido-patrocinado",
    en: "/en/sponsored-post-rate-calculator",
    pt: "/pt/calculadora-tarifas-conteudo-patrocinado",
  },
  sponsoredDisclosureGenerator: {
    es: "/es/generador-disclaimer-publicidad",
    en: "/en/sponsored-disclosure-generator",
    pt: "/pt/gerador-aviso-publicidade",
  },
  hashtagFormatter: {
    es: "/es/formateador-hashtags",
    en: "/en/hashtag-formatter",
    pt: "/pt/formatador-hashtags",
  },
  fancyTextGenerator: {
    es: "/es/generador-texto-bonito",
    en: "/en/fancy-text-generator",
    pt: "/pt/gerador-texto-bonito",
  },
  hashtagMentionExtractor: {
    es: "/es/extractor-hashtags-menciones",
    en: "/en/hashtag-mention-extractor",
    pt: "/pt/extrator-hashtags-mencoes",
  },
  urlCleaner: {
    es: "/es/limpiador-de-urls",
    en: "/en/url-cleaner",
    pt: "/pt/limpador-de-urls",
  },
  utmLinkBuilder: {
    es: "/es/generador-enlaces-utm",
    en: "/en/utm-link-builder",
    pt: "/pt/gerador-links-utm",
  },
  threadSplitter: {
    es: "/es/divisor-de-hilos",
    en: "/en/thread-splitter",
    pt: "/pt/divisor-de-threads",
  },
  lineBreakFormatter: {
    es: "/es/formateador-saltos-linea",
    en: "/en/line-break-formatter",
    pt: "/pt/formatador-quebras-linha",
  },
  textCleaner: {
    es: "/es/limpiador-de-texto",
    en: "/en/text-cleaner",
    pt: "/pt/limpador-de-texto",
  },
  findReplace: {
    es: "/es/buscar-reemplazar-texto",
    en: "/en/find-and-replace",
    pt: "/pt/localizar-substituir-texto",
  },
  loremIpsumGenerator: {
    es: "/es/generador-lorem-ipsum",
    en: "/en/lorem-ipsum-generator",
    pt: "/pt/gerador-lorem-ipsum",
  },
  passwordGenerator: {
    es: "/es/generador-de-contrasenas",
    en: "/en/password-generator",
    pt: "/pt/gerador-de-senhas",
  },
  randomPicker: {
    es: "/es/selector-aleatorio",
    en: "/en/random-picker",
    pt: "/pt/seletor-aleatorio",
  },
  randomNumberGenerator: {
    es: "/es/generador-numeros-aleatorios",
    en: "/en/random-number-generator",
    pt: "/pt/gerador-numeros-aleatorios",
  },
  ageCalculator: {
    es: "/es/calculadora-edad",
    en: "/en/age-calculator",
    pt: "/pt/calculadora-idade",
  },
  dateDifferenceCalculator: {
    es: "/es/calculadora-diferencia-fechas",
    en: "/en/date-difference-calculator",
    pt: "/pt/calculadora-diferenca-datas",
  },
  percentageCalculator: {
    es: "/es/calculadora-porcentajes",
    en: "/en/percentage-calculator",
    pt: "/pt/calculadora-porcentagem",
  },
  unitConverter: {
    es: "/es/conversor-unidades",
    en: "/en/unit-converter",
    pt: "/pt/conversor-unidades",
  },
  bmiCalculator: {
    es: "/es/calculadora-imc",
    en: "/en/bmi-calculator",
    pt: "/pt/calculadora-imc",
  },
  diceRoller: {
    es: "/es/lanzador-dados",
    en: "/en/dice-roller",
    pt: "/pt/lancador-dados",
  },
  randomColorGenerator: {
    es: "/es/generador-colores-aleatorios",
    en: "/en/random-color-generator",
    pt: "/pt/gerador-cores-aleatorias",
  },
  tipCalculator: {
    es: "/es/calculadora-propina",
    en: "/en/tip-calculator",
    pt: "/pt/calculadora-gorjeta",
  },
  loanCalculator: {
    es: "/es/calculadora-prestamos",
    en: "/en/loan-calculator",
    pt: "/pt/calculadora-emprestimos",
  },
  discountCalculator: {
    es: "/es/calculadora-descuentos",
    en: "/en/discount-calculator",
    pt: "/pt/calculadora-descontos",
  },
  calorieCalculator: {
    es: "/es/calculadora-calorias",
    en: "/en/calorie-calculator",
    pt: "/pt/calculadora-calorias",
  },
  randomNameGenerator: {
    es: "/es/generador-nombres-aleatorios",
    en: "/en/random-name-generator",
    pt: "/pt/gerador-nomes-aleatorios",
  },
  freelanceRateCalculator: {
    es: "/es/calculadora-tarifa-freelance",
    en: "/en/freelance-rate-calculator",
    pt: "/pt/calculadora-tarifa-freelancer",
  },
  cpmCalculator: {
    es: "/es/calculadora-cpm",
    en: "/en/cpm-calculator",
    pt: "/pt/calculadora-cpm",
  },
  cpcCalculator: {
    es: "/es/calculadora-cpc",
    en: "/en/cpc-calculator",
    pt: "/pt/calculadora-cpc",
  },
  ctrCalculator: {
    es: "/es/calculadora-ctr",
    en: "/en/ctr-calculator",
    pt: "/pt/calculadora-ctr",
  },
  roasCalculator: {
    es: "/es/calculadora-roas",
    en: "/en/roas-calculator",
    pt: "/pt/calculadora-roas",
  },
  conversionRateCalculator: {
    es: "/es/calculadora-tasa-conversion",
    en: "/en/conversion-rate-calculator",
    pt: "/pt/calculadora-taxa-conversao",
  },
  qrCodeGenerator: {
    es: "/es/generador-codigos-qr",
    en: "/en/qr-code-generator",
    pt: "/pt/gerador-codigos-qr",
  },
  compoundInterestCalculator: {
    es: "/es/calculadora-interes-compuesto",
    en: "/en/compound-interest-calculator",
    pt: "/pt/calculadora-juros-compostos",
  },
  scientificCalculator: {
    es: "/es/calculadora-cientifica",
    en: "/en/scientific-calculator",
    pt: "/pt/calculadora-cientifica",
  },
  statisticsCalculator: {
    es: "/es/calculadora-estadistica",
    en: "/en/statistics-calculator",
    pt: "/pt/calculadora-estatistica",
  },
  salaryCalculator: {
    es: "/es/convertidor-salario-hora-anual",
    en: "/en/hourly-to-annual-salary-calculator",
    pt: "/pt/conversor-salario-hora-anual",
  },
  readingTimeCalculator: {
    es: "/es/calculadora-tiempo-lectura",
    en: "/en/reading-time-calculator",
    pt: "/pt/calculadora-tempo-leitura",
  },
  textAnalyzer: {
    es: "/es/analizador-de-texto",
    en: "/en/text-analyzer",
    pt: "/pt/analisador-de-texto",
  },
  duplicateWordFinder: {
    es: "/es/buscador-palabras-repetidas",
    en: "/en/duplicate-word-finder",
    pt: "/pt/buscador-palavras-repetidas",
  },
  repeatedPhraseFinder: {
    es: "/es/buscador-frases-repetidas",
    en: "/en/repeated-phrase-finder",
    pt: "/pt/buscador-de-frases-repetidas",
  },
  textDiffChecker: {
    es: "/es/comparador-de-texto",
    en: "/en/text-diff-checker",
    pt: "/pt/comparador-de-texto",
  },
  removeDuplicateLines: {
    es: "/es/eliminar-lineas-duplicadas",
    en: "/en/remove-duplicate-lines",
    pt: "/pt/remover-linhas-duplicadas",
  },
  sortLines: {
    es: "/es/ordenar-lineas",
    en: "/en/sort-lines",
    pt: "/pt/ordenar-linhas",
  },
  stripHtmlTags: {
    es: "/es/eliminar-etiquetas-html",
    en: "/en/strip-html-tags",
    pt: "/pt/remover-tags-html",
  },
  textRedactor: {
    es: "/es/redactor-de-texto",
    en: "/en/text-redactor",
    pt: "/pt/redator-de-texto",
  },
  fancyTextToPlain: {
    es: "/es/texto-elegante-a-normal",
    en: "/en/fancy-text-to-plain-text",
    pt: "/pt/texto-elegante-para-normal",
  },
  profitMarginCalculator: {
    es: "/es/calculadora-margen-beneficio",
    en: "/en/profit-margin-calculator",
    pt: "/pt/calculadora-margem-lucro",
  },
  markupCalculator: {
    es: "/es/calculadora-markup",
    en: "/en/markup-calculator",
    pt: "/pt/calculadora-markup",
  },
  breakEvenCalculator: {
    es: "/es/calculadora-punto-equilibrio",
    en: "/en/break-even-calculator",
    pt: "/pt/calculadora-ponto-equilibrio",
  },
  roiCalculator: {
    es: "/es/calculadora-roi",
    en: "/en/roi-calculator",
    pt: "/pt/calculadora-roi",
  },
  commissionCalculator: {
    es: "/es/calculadora-comision",
    en: "/en/commission-calculator",
    pt: "/pt/calculadora-comissao",
  },
  salesTaxCalculator: {
    es: "/es/calculadora-iva-impuestos",
    en: "/en/sales-tax-calculator",
    pt: "/pt/calculadora-iva-impostos",
  },
  simpleInterestCalculator: {
    es: "/es/calculadora-interes-simple",
    en: "/en/simple-interest-calculator",
    pt: "/pt/calculadora-juros-simples",
  },
  barcodeGenerator: {
    es: "/es/generador-codigos-barras",
    en: "/en/barcode-generator",
    pt: "/pt/gerador-codigo-barras",
  },
  captionFormatter: {
    es: "/es/formateador-de-captions",
    en: "/en/caption-formatter",
    pt: "/pt/formatador-de-legendas",
  },
  extractPhoneNumbers: {
    es: "/es/extractor-numeros-telefono",
    en: "/en/extract-phone-numbers",
    pt: "/pt/extrator-numeros-telefone",
  },
  removeEmptyLines: {
    es: "/es/eliminar-lineas-vacias",
    en: "/en/remove-empty-lines",
    pt: "/pt/remover-linhas-vazias",
  },
  removeExtraSpaces: {
    es: "/es/eliminar-espacios-extra",
    en: "/en/remove-extra-spaces",
    pt: "/pt/remover-espacos-extras",
  },
  shuffleLines: {
    es: "/es/mezclar-lineas",
    en: "/en/shuffle-lines",
    pt: "/pt/misturar-linhas",
  },
  smartQuotesConverter: {
    es: "/es/comillas-tipograficas-a-rectas",
    en: "/en/smart-quotes-to-straight",
    pt: "/pt/aspas-tipograficas-para-retas",
  },
  extractNumbers: {
    es: "/es/extractor-numeros",
    en: "/en/extract-numbers",
    pt: "/pt/extrator-numeros",
  },
  invoiceGenerator: {
    es: "/es/generador-facturas",
    en: "/en/invoice-generator",
    pt: "/pt/gerador-faturas",
  },
  priceQuoteGenerator: {
    es: "/es/generador-cotizaciones",
    en: "/en/price-quote-generator",
    pt: "/pt/gerador-orcamentos",
  },
  savingsGoalCalculator: {
    es: "/es/calculadora-meta-ahorro",
    en: "/en/savings-goal-calculator",
    pt: "/pt/calculadora-meta-poupanca",
  },
  fractionCalculator: {
    es: "/es/calculadora-fracciones",
    en: "/en/fraction-calculator",
    pt: "/pt/calculadora-fracoes",
  },
  quadraticEquationSolver: {
    es: "/es/resolvedor-ecuaciones-cuadraticas",
    en: "/en/quadratic-equation-solver",
    pt: "/pt/resolvedor-equacoes-segundo-grau",
  },
  gcdLcmCalculator: {
    es: "/es/calculadora-mcd-mcm",
    en: "/en/gcd-lcm-calculator",
    pt: "/pt/calculadora-mdc-mmc",
  },
  countdownTimer: {
    es: "/es/temporizador-cuenta-regresiva",
    en: "/en/countdown-timer",
    pt: "/pt/temporizador-contagem-regressiva",
  },
  stopwatch: {
    es: "/es/cronometro",
    en: "/en/stopwatch",
    pt: "/pt/cronometro",
  },
  timeZoneConverter: {
    es: "/es/convertidor-zonas-horarias",
    en: "/en/time-zone-converter",
    pt: "/pt/conversor-fusos-horarios",
  },
  ean13BarcodeGenerator: {
    es: "/es/generador-codigo-barras-ean13",
    en: "/en/ean-13-barcode-generator",
    pt: "/pt/gerador-codigo-barras-ean13",
  },
  primeNumberChecker: {
    es: "/es/comprobador-numeros-primos",
    en: "/en/prime-number-checker",
    pt: "/pt/verificador-numeros-primos",
  },
  logarithmCalculator: {
    es: "/es/calculadora-logaritmos",
    en: "/en/logarithm-calculator",
    pt: "/pt/calculadora-logaritmos",
  },
  exponentRootCalculator: {
    es: "/es/calculadora-potencias-raices",
    en: "/en/exponent-root-calculator",
    pt: "/pt/calculadora-potencias-raizes",
  },
  romanNumeralConverter: {
    es: "/es/convertidor-numeros-romanos",
    en: "/en/roman-numeral-converter",
    pt: "/pt/conversor-numeros-romanos",
  },
  numberToWords: {
    es: "/es/numero-a-letras",
    en: "/en/number-to-words",
    pt: "/pt/numero-por-extenso",
  },
  timeCalculator: {
    es: "/es/calculadora-de-tiempo",
    en: "/en/time-calculator",
    pt: "/pt/calculadora-de-tempo",
  },
  expenseReportGenerator: {
    es: "/es/generador-informe-gastos",
    en: "/en/expense-report-generator",
    pt: "/pt/gerador-relatorio-despesas",
  },
  revenueCalculator: {
    es: "/es/calculadora-de-ingresos",
    en: "/en/revenue-calculator",
    pt: "/pt/calculadora-de-receita",
  },
  colorConverter: {
    es: "/es/convertidor-de-colores",
    en: "/en/color-converter",
    pt: "/pt/conversor-de-cores",
  },
  dpiPrintSizeCalculator: {
    es: "/es/calculadora-dpi-tamano-impresion",
    en: "/en/dpi-print-size-calculator",
    pt: "/pt/calculadora-dpi-tamanho-impressao",
  },
  receiptGenerator: {
    es: "/es/generador-recibos",
    en: "/en/receipt-generator",
    pt: "/pt/gerador-recibos",
  },
  timesheetInvoiceGenerator: {
    es: "/es/factura-desde-horas-trabajadas",
    en: "/en/timesheet-to-invoice",
    pt: "/pt/fatura-a-partir-de-horas",
  },
  creditNoteGenerator: {
    es: "/es/generador-notas-credito",
    en: "/en/credit-note-generator",
    pt: "/pt/gerador-notas-credito",
  },
  moduloCalculator: {
    es: "/es/calculadora-de-modulo",
    en: "/en/modulo-calculator",
    pt: "/pt/calculadora-de-modulo",
  },
  cagrCalculator: {
    es: "/es/calculadora-cagr",
    en: "/en/cagr-calculator",
    pt: "/pt/calculadora-cagr",
  },
  inflationCalculator: {
    es: "/es/calculadora-de-inflacion",
    en: "/en/inflation-calculator",
    pt: "/pt/calculadora-de-inflacao",
  },
  purchaseOrderGenerator: {
    es: "/es/generador-ordenes-compra",
    en: "/en/purchase-order-generator",
    pt: "/pt/gerador-ordens-compra",
  },
  randomTeamGenerator: {
    es: "/es/generador-equipos-aleatorios",
    en: "/en/random-team-generator",
    pt: "/pt/gerador-equipes-aleatorias",
  },
  sleepCycleCalculator: {
    es: "/es/calculadora-ciclos-sueno",
    en: "/en/sleep-cycle-calculator",
    pt: "/pt/calculadora-ciclos-sono",
  },
  macroCalculator: {
    es: "/es/calculadora-de-macros",
    en: "/en/macro-calculator",
    pt: "/pt/calculadora-de-macros",
  },
};

export const seoRoutes = localizedRoutes;

export const indexableRouteKeys: readonly RouteKey[] = [
  "home",
  "tiktokBio",
  "tiktokIdeas",
  "tiktokHooks",
  "tiktokCaptions",
  "tiktokHashtags",
  "shortVideoTitleHashtag",
  "tools",
  "soundsLibrary",
  "emojiLibrary",
  "memesLibrary",
  "stickersLibrary",
  "soundStickerGenerator",
  "recommendedProducts",
  "socialMediaTextGenerator",
  "youtubeTagGenerator",
  "youtubeTagExtractor",
  "youtubeHashtagGenerator",
  "youtubeHashtagExtractor",
  "youtubeTitleGenerator",
  "youtubeTitleExtractor",
  "youtubeTitleLengthChecker",
  "youtubeDescriptionGenerator",
  "youtubeDescriptionExtractor",
  "youtubeTitleCapitalization",
  "youtubeEmbedCodeGenerator",
  "youtubeTimestampLinkGenerator",
  "youtubeSubscribeLinkGenerator",
  "youtubeThumbnailDownloader",
  "youtubeMoneyCalculator",
  "youtubeViewRatioCalculator",
  "instagramCaptionGenerator",
  "instagramHashtagGenerator",
  "instagramBioGenerator",
  "instagramReelsIdeas",
  "instagramReelsHooks",
  "facebookPostGenerator",
  "facebookAdGenerator",
  "marketplaceTextGenerator",
  "shortVideoScriptGenerator",
  "socialMediaCharacterCounter",
  "tiktokTools",
  "youtubeTools",
  "instagramTools",
  "facebookTools",
  "shortVideoTools",
  "socialMediaTools",
  "studentsTools",
  "wordCounter",
  "caseConverter",
  "outlineGenerator",
  "assignmentTitleGenerator",
  "introductionGenerator",
  "conclusionGenerator",
  "textSummarizer",
  "textParaphraser",
  "apaCitationGenerator",
  "textCorrector",
  "pdfToText",
  "textToPdf",
  "pomodoroTimer",
  "gradeAverageCalculator",
  "studyScheduleGenerator",
  "usernameGenerator",
  "contentCalendarGenerator",
  "socialImageResizer",
  "imageCompressor",
  "colorPaletteGenerator",
  "exifRemover",
  "profilePictureMaker",
  "emailUrlExtractor",
  "engagementRateCalculator",
  "slugGenerator",
  "aspectRatioCalculator",
  "brandNameGenerator",
  "sponsoredRateCalculator",
  "sponsoredDisclosureGenerator",
  "hashtagFormatter",
  "fancyTextGenerator",
  "hashtagMentionExtractor",
  "urlCleaner",
  "utmLinkBuilder",
  "threadSplitter",
  "lineBreakFormatter",
  "textCleaner",
  "findReplace",
  "loremIpsumGenerator",
  "passwordGenerator",
  "randomPicker",
  "randomNumberGenerator",
  "ageCalculator",
  "dateDifferenceCalculator",
  "percentageCalculator",
  "unitConverter",
  "bmiCalculator",
  "diceRoller",
  "randomColorGenerator",
  "tipCalculator",
  "loanCalculator",
  "discountCalculator",
  "calorieCalculator",
  "randomNameGenerator",
  "freelanceRateCalculator",
  "cpmCalculator",
  "cpcCalculator",
  "ctrCalculator",
  "roasCalculator",
  "conversionRateCalculator",
  "qrCodeGenerator",
  "compoundInterestCalculator",
  "scientificCalculator",
  "statisticsCalculator",
  "salaryCalculator",
  "readingTimeCalculator",
  "textAnalyzer",
  "duplicateWordFinder",
  "repeatedPhraseFinder",
  "textDiffChecker",
  "removeDuplicateLines",
  "sortLines",
  "stripHtmlTags",
  "textRedactor",
  "fancyTextToPlain",
  "profitMarginCalculator",
  "markupCalculator",
  "breakEvenCalculator",
  "roiCalculator",
  "commissionCalculator",
  "salesTaxCalculator",
  "simpleInterestCalculator",
  "barcodeGenerator",
  "captionFormatter",
  "extractPhoneNumbers",
  "removeEmptyLines",
  "removeExtraSpaces",
  "shuffleLines",
  "smartQuotesConverter",
  "extractNumbers",
  "invoiceGenerator",
  "priceQuoteGenerator",
  "savingsGoalCalculator",
  "fractionCalculator",
  "quadraticEquationSolver",
  "gcdLcmCalculator",
  "countdownTimer",
  "stopwatch",
  "timeZoneConverter",
  "ean13BarcodeGenerator",
  "primeNumberChecker",
  "logarithmCalculator",
  "exponentRootCalculator",
  "romanNumeralConverter",
  "numberToWords",
  "timeCalculator",
  "expenseReportGenerator",
  "revenueCalculator",
  "colorConverter",
  "dpiPrintSizeCalculator",
  "receiptGenerator",
  "timesheetInvoiceGenerator",
  "creditNoteGenerator",
  "moduloCalculator",
  "cagrCalculator",
  "inflationCalculator",
  "purchaseOrderGenerator",
  "randomTeamGenerator",
  "sleepCycleCalculator",
  "macroCalculator",
  "about",
  "blog",
];

function normalizePath(pathname: string): string {
  const normalized = pathname.trim().toLowerCase().replace(TRAILING_SLASH_REGEX, "");
  return normalized || "/";
}

export function normalizeLang(lang: string): SupportedLang {
  const normalized = lang.trim().toLowerCase();

  if (normalized === "en" || normalized === "pt") {
    return normalized;
  }

  return "es";
}

export function getLocalizedRoute(routeKey: RouteKey, lang: string): string {
  const currentLang = normalizeLang(lang);
  return localizedRoutes[routeKey][currentLang];
}

export function getAlternateRoutes(routeKey: RouteKey): Record<SupportedLang, string> {
  return localizedRoutes[routeKey];
}

export function getRouteKeyFromPath(pathname: string): RouteKey | null {
  const normalizedPath = normalizePath(pathname);

  for (const routeKey of Object.keys(localizedRoutes) as RouteKey[]) {
    const routesByLang = localizedRoutes[routeKey];

    for (const lang of Object.keys(routesByLang) as SupportedLang[]) {
      const candidate = normalizePath(routesByLang[lang]);

      if (candidate === normalizedPath) {
        return routeKey;
      }
    }
  }

  return null;
}
