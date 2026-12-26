import type { Metadata } from "next";
import Link from "next/link";
import { getLocalizedRoute, normalizeLang, type RouteKey, type SupportedLang } from "@/lib/routes";
import { buildSeoMetadata } from "@/lib/seo";
import ToolIconBadge, { type ToolIconColor } from "@/components/ToolIconBadge";
import { TOOL_ICON_MAP } from "@/lib/tool-icon-map";
import { getToolPageContent, type ToolKey } from "@/lib/tools-content";

const POPULAR_TOOL_DESCRIPTIONS: Record<string, Record<SupportedLang, string>> = {
  soundsLibrary: {
    es: "Escucha, descarga y usa efectos de sonido, memes de audio y música para tus videos de TikTok, Reels y Shorts.",
    en: "Listen to, download and use sound effects, meme audio and music for your TikTok, Reels and Shorts videos.",
    pt: "Ouça, baixe e use efeitos sonoros, áudios de memes e música para seus vídeos do TikTok, Reels e Shorts.",
  },
  memesLibrary: {
    es: "Explora y descarga plantillas de memes en video optimizadas para web, listas para TikTok, Reels y Shorts.",
    en: "Browse and download web-optimized meme video templates, ready for TikTok, Reels and Shorts.",
    pt: "Explore e baixe modelos de memes em vídeo otimizados para web, prontos para TikTok, Reels e Shorts.",
  },
  stickersLibrary: {
    es: "Descarga stickers en video gratis, listos para enviar por WhatsApp o usar en tus ediciones.",
    en: "Download free video stickers, ready to send on WhatsApp or use in your edits.",
    pt: "Baixe figurinhas em vídeo grátis, prontas para enviar pelo WhatsApp ou usar nas suas edições.",
  },
  soundStickerGenerator: {
    es: "Sube una imagen, elige un sonido y genera un video corto listo para enviar como sticker.",
    en: "Upload an image, pick a sound and generate a short video ready to send as a sticker.",
    pt: "Envie uma imagem, escolha um som e gere um vídeo curto pronto para enviar como figurinha.",
  },
};

const TAG_LABELS: Record<ToolIconColor, Record<SupportedLang, string>> = {
  tiktok: { es: "TikTok", en: "TikTok", pt: "TikTok" },
  youtube: { es: "YouTube", en: "YouTube", pt: "YouTube" },
  instagram: { es: "Instagram", en: "Instagram", pt: "Instagram" },
  facebook: { es: "Facebook", en: "Facebook", pt: "Facebook" },
  shortVideo: { es: "Videos cortos", en: "Short videos", pt: "Vídeos curtos" },
  social: { es: "General", en: "General", pt: "Geral" },
  students: { es: "Estudiantes", en: "Students", pt: "Estudantes" },
  resources: { es: "Recursos", en: "Resources", pt: "Recursos" },
};

type PageProps = {
  params: Promise<{
    lang: string;
  }>;
};

const pageContent = {
  es: {
    metaTitle: "Todas las herramientas de Clipnexo gratis",
    metaDescription: "Descubre nuestra colección completa de herramientas gratuitas para TikTok, YouTube y redes sociales. Optimiza tu contenido digital de forma fácil hoy mismo.",
    h1: "Herramientas gratuitas para creadores",
    lead: "Explora herramientas online para crear textos, generar hashtags, preparar captions y optimizar contenido para redes sociales.",
    popularTitle: "Herramientas populares",
    openTool: "Abrir herramienta",
    clusters: {
      tiktok: "Herramientas para TikTok",
      youtube: "Herramientas para YouTube",
      instagram: "Herramientas para Instagram",
      facebook: "Herramientas para Facebook",
      shortVideo: "Videos Cortos",
      social: "Redes Sociales",
      students: "Estudiantes",
    },
    tools: {
      tiktokBio: "Generador de bio para TikTok",
      tiktokIdeas: "Ideas para videos TikTok",
      tiktokHooks: "Ganchos virales TikTok",
      tiktokCaptions: "Generador de captions TikTok",
      tiktokHashtags: "Generador de hashtags TikTok",
      youtubeTagGenerator: "Generador de etiquetas YouTube",
      youtubeTagExtractor: "Extractor de etiquetas YouTube",
      youtubeHashtagGenerator: "Generador de hashtags YouTube",
      youtubeHashtagExtractor: "Extractor de hashtags YouTube",
      youtubeTitleGenerator: "Generador de títulos YouTube",
      youtubeTitleExtractor: "Extractor de títulos YouTube",
      youtubeTitleLengthChecker: "Longitud de título YouTube",
      youtubeDescriptionGenerator: "Generador de descripciones YouTube",
      youtubeDescriptionExtractor: "Extractor de descripción YouTube",
      youtubeTitleCapitalization: "Mayúsculas en títulos YouTube",
      youtubeEmbedCodeGenerator: "Código de inserción YouTube",
      youtubeTimestampLinkGenerator: "Enlaces de tiempo YouTube",
      youtubeSubscribeLinkGenerator: "Enlace de suscripción YouTube",
      youtubeThumbnailDownloader: "Descargar miniaturas YouTube",
      youtubeMoneyCalculator: "Calculadora de dinero YouTube",
      youtubeViewRatioCalculator: "Proporción de vistas YouTube",
      socialMediaTextGenerator: "Creador de textos generales",
      shortVideoTitleHashtag: "Títulos y hashtags para videos",
      instagramCaptionGenerator: "Generador de captions Instagram",
      instagramHashtagGenerator: "Generador de hashtags Instagram",
      instagramBioGenerator: "Generador de bio Instagram",
      instagramReelsIdeas: "Ideas para Reels",
      instagramReelsHooks: "Ganchos para Reels",
      facebookPostGenerator: "Generador de posts Facebook",
      facebookAdGenerator: "Generador de anuncios Facebook",
      facebookAdGeneratorShort: "Anuncios Facebook",
      marketplaceTextGenerator: "Textos para Marketplace",
      shortVideoScriptGenerator: "Guiones para videos cortos",
      socialMediaCharacterCounter: "Contador de caracteres",
      wordCounter: "Contador de palabras y caracteres",
      caseConverter: "Convertidor de mayúsculas y minúsculas",
      outlineGenerator: "Generador de índice para trabajos",
      assignmentTitleGenerator: "Generador de títulos para trabajos",
      introductionGenerator: "Generador de introducciones",
      conclusionGenerator: "Generador de conclusiones",
      textSummarizer: "Resumidor de texto",
      textParaphraser: "Parafraseador de texto",
      apaCitationGenerator: "Generador de citas APA",
      textCorrector: "Corrector de texto básico",
      pdfToText: "PDF a texto",
      textToPdf: "Texto a PDF",
      pomodoroTimer: "Temporizador Pomodoro",
      gradeAverageCalculator: "Calculadora de promedio de notas",
      studyScheduleGenerator: "Generador de horario de estudio",
      usernameGenerator: "Generador de nombres de usuario",
      contentCalendarGenerator: "Generador de calendario de contenido",
      socialImageResizer: "Redimensionador de imágenes para redes sociales",
      imageCompressor: "Comprimir imágenes online",
      colorPaletteGenerator: "Generador de paletas de colores",
      exifRemover: "Eliminar metadatos EXIF de fotos",
      profilePictureMaker: "Creador de foto de perfil",
      emailUrlExtractor: "Extractor de emails y URLs",
      engagementRateCalculator: "Calculadora de tasa de interacción",
      slugGenerator: "Generador de slugs",
      aspectRatioCalculator: "Calculadora de relación de aspecto",
      brandNameGenerator: "Generador de nombres de marca",
      sponsoredRateCalculator: "Calculadora de tarifas para contenido patrocinado",
      sponsoredDisclosureGenerator: "Generador de disclaimer de publicidad",
      hashtagFormatter: "Formateador de hashtags",
      fancyTextGenerator: "Generador de texto bonito",
      hashtagMentionExtractor: "Extractor de hashtags y menciones",
      urlCleaner: "Limpiador de URLs",
      utmLinkBuilder: "Generador de enlaces UTM",
      threadSplitter: "Divisor de hilos",
      lineBreakFormatter: "Formateador de saltos de línea",
      textCleaner: "Limpiador de texto",
      findReplace: "Buscar y reemplazar texto",
      loremIpsumGenerator: "Generador de Lorem Ipsum",
      passwordGenerator: "Generador de contraseñas",
      randomPicker: "Selector aleatorio para sorteos",
      randomNumberGenerator: "Generador de números aleatorios",
      ageCalculator: "Calculadora de edad",
      dateDifferenceCalculator: "Calculadora de diferencia de fechas",
      percentageCalculator: "Calculadora de porcentajes",
      unitConverter: "Conversor de unidades",
      bmiCalculator: "Calculadora de IMC",
      diceRoller: "Lanzador de dados y moneda",
      randomColorGenerator: "Generador de colores aleatorios",
      tipCalculator: "Calculadora de propinas",
      loanCalculator: "Calculadora de préstamos",
      discountCalculator: "Calculadora de descuentos",
      calorieCalculator: "Calculadora de calorías (TDEE)",
      randomNameGenerator: "Generador de nombres aleatorios",
      freelanceRateCalculator: "Calculadora de tarifa freelance",
      cpmCalculator: "Calculadora de CPM",
      cpcCalculator: "Calculadora de CPC",
      ctrCalculator: "Calculadora de CTR",
      roasCalculator: "Calculadora de ROAS",
      conversionRateCalculator: "Calculadora de tasa de conversión",
      qrCodeGenerator: "Generador de códigos QR",
      compoundInterestCalculator: "Calculadora de interés compuesto",
      scientificCalculator: "Calculadora científica",
      statisticsCalculator: "Calculadora de estadística",
      salaryCalculator: "Convertidor de salario por hora a anual",
      readingTimeCalculator: "Calculadora de tiempo de lectura",
      textAnalyzer: "Analizador de texto",
      duplicateWordFinder: "Buscador de palabras repetidas",
      repeatedPhraseFinder: "Buscador de frases repetidas",
      textDiffChecker: "Comparador de texto",
      removeDuplicateLines: "Eliminar líneas duplicadas",
      sortLines: "Ordenar líneas",
      stripHtmlTags: "Eliminar etiquetas HTML",
      textRedactor: "Redactor de texto",
      fancyTextToPlain: "Texto elegante a texto normal",
      profitMarginCalculator: "Calculadora de margen de beneficio",
      markupCalculator: "Calculadora de markup",
      breakEvenCalculator: "Calculadora de punto de equilibrio",
      roiCalculator: "Calculadora de ROI",
      commissionCalculator: "Calculadora de comisión",
      salesTaxCalculator: "Calculadora de IVA e impuestos",
      simpleInterestCalculator: "Calculadora de interés simple",
      barcodeGenerator: "Generador de códigos de barras",
      captionFormatter: "Formateador de captions",
      extractPhoneNumbers: "Extractor de números de teléfono",
      removeEmptyLines: "Eliminar líneas vacías",
      removeExtraSpaces: "Eliminar espacios extra",
      shuffleLines: "Mezclar líneas",
      smartQuotesConverter: "Comillas tipográficas a rectas",
      extractNumbers: "Extractor de números",
      invoiceGenerator: "Generador de facturas",
      priceQuoteGenerator: "Generador de cotizaciones",
      savingsGoalCalculator: "Calculadora de meta de ahorro",
      fractionCalculator: "Calculadora de fracciones",
      quadraticEquationSolver: "Resolvedor de ecuaciones cuadráticas",
      gcdLcmCalculator: "Calculadora de MCD y MCM",
      countdownTimer: "Temporizador de cuenta regresiva",
      stopwatch: "Cronómetro",
      timeZoneConverter: "Convertidor de zonas horarias",
      ean13BarcodeGenerator: "Generador de código de barras EAN-13",
      primeNumberChecker: "Comprobador de números primos",
      logarithmCalculator: "Calculadora de logaritmos",
      exponentRootCalculator: "Calculadora de potencias y raíces",
      romanNumeralConverter: "Convertidor de números romanos",
      numberToWords: "Número a letras",
      timeCalculator: "Calculadora de tiempo",
      expenseReportGenerator: "Generador de informe de gastos",
      revenueCalculator: "Calculadora de ingresos",
      colorConverter: "Convertidor de colores",
      dpiPrintSizeCalculator: "Calculadora de DPI y tamaño de impresión",
      receiptGenerator: "Generador de recibos",
      timesheetInvoiceGenerator: "Factura desde horas trabajadas",
      creditNoteGenerator: "Generador de notas de crédito",
      moduloCalculator: "Calculadora de módulo",
      cagrCalculator: "Calculadora CAGR",
      inflationCalculator: "Calculadora de inflación",
      purchaseOrderGenerator: "Generador de órdenes de compra",
      randomTeamGenerator: "Generador de equipos aleatorios",
      sleepCycleCalculator: "Calculadora de ciclos de sueño",
      macroCalculator: "Calculadora de macros",
      soundsLibrary: "Biblioteca de sonidos",
      memesLibrary: "Memes gratis",
      stickersLibrary: "Stickers para WhatsApp",
      soundStickerGenerator: "Generador de stickers con sonido",
    },
    faq: [
      { q: "¿Son gratuitas todas las herramientas?", a: "Sí, todas las herramientas de Clipnexo son completamente gratuitas, no requieren registro ni instalación." },
      { q: "¿En qué dispositivos puedo usarlas?", a: "Funcionan en cualquier navegador moderno, tanto en ordenadores como en tablets y móviles." },
      { q: "¿Necesito crear una cuenta?", a: "No, no necesitas registrarte ni iniciar sesión para usar ninguna herramienta." },
      { q: "¿Las herramientas funcionan para cualquier red social?", a: "Sí, están diseñadas para TikTok, YouTube, Instagram, Facebook, Reels, Shorts y más." },
    ],
    ctaTitle: "Empieza con una herramienta gratuita",
    ctaSubtitle: "Genera contenido y optimiza tus redes sociales al instante.",
    ctaButtons: {
      primary: { label: "Herramientas para TikTok", routeKey: "tiktokTools" },
      secondary: { label: "Ver herramientas populares", routeKey: "tools" },
    }
  },
  en: {
    metaTitle: "All Clipnexo Tools - Optimize Your Social Media",
    metaDescription: "Discover our complete collection of free tools for TikTok, YouTube, Instagram and Facebook. Optimize your content and social media presence fast right now.",
    h1: "Free tools for creators",
    lead: "Explore online tools to create texts, generate hashtags, prepare captions and optimize social media content.",
    popularTitle: "Popular tools",
    openTool: "Open tool",
    clusters: {
      tiktok: "TikTok Tools",
      youtube: "YouTube Tools",
      instagram: "Instagram Tools",
      facebook: "Facebook Tools",
      shortVideo: "Short Video Tools",
      social: "Social Media Tools",
      students: "Students",
    },
    tools: {
      tiktokBio: "TikTok Bio Generator",
      tiktokIdeas: "TikTok Video Ideas",
      tiktokHooks: "TikTok Viral Hooks",
      tiktokCaptions: "TikTok Caption Generator",
      tiktokHashtags: "TikTok Hashtag Generator",
      youtubeTagGenerator: "YouTube Tag Generator",
      youtubeTagExtractor: "YouTube Tag Extractor",
      youtubeHashtagGenerator: "YouTube Hashtag Generator",
      youtubeHashtagExtractor: "YouTube Hashtag Extractor",
      youtubeTitleGenerator: "YouTube Title Generator",
      youtubeTitleExtractor: "YouTube Title Extractor",
      youtubeTitleLengthChecker: "YouTube Title Length Checker",
      youtubeDescriptionGenerator: "YouTube Description Generator",
      youtubeDescriptionExtractor: "YouTube Description Extractor",
      youtubeTitleCapitalization: "YouTube Title Capitalization",
      youtubeEmbedCodeGenerator: "YouTube Embed Code Generator",
      youtubeTimestampLinkGenerator: "YouTube Timestamp Link Generator",
      youtubeSubscribeLinkGenerator: "YouTube Subscribe Link Generator",
      youtubeThumbnailDownloader: "YouTube Thumbnail Downloader",
      youtubeMoneyCalculator: "YouTube Money Calculator",
      youtubeViewRatioCalculator: "YouTube View Ratio Calculator",
      socialMediaTextGenerator: "General Text Creator",
      shortVideoTitleHashtag: "Video Titles & Hashtags",
      instagramCaptionGenerator: "Instagram Caption Generator",
      instagramHashtagGenerator: "Instagram Hashtag Generator",
      instagramBioGenerator: "Instagram Bio Generator",
      instagramReelsIdeas: "Reels Ideas",
      instagramReelsHooks: "Reels Hook Generator",
      facebookPostGenerator: "Facebook Post Generator",
      facebookAdGenerator: "Facebook Ad Generator",
      facebookAdGeneratorShort: "Facebook Ads",
      marketplaceTextGenerator: "Marketplace Text Generator",
      shortVideoScriptGenerator: "Short Video Script Generator",
      socialMediaCharacterCounter: "Social Media Character Counter",
      wordCounter: "Word and Character Counter",
      caseConverter: "Case Converter",
      outlineGenerator: "Outline Generator",
      assignmentTitleGenerator: "Assignment Title Generator",
      introductionGenerator: "Introduction Generator",
      conclusionGenerator: "Conclusion Generator",
      textSummarizer: "Text Summarizer",
      textParaphraser: "Text Paraphraser",
      apaCitationGenerator: "APA Citation Generator",
      textCorrector: "Text Corrector",
      pdfToText: "PDF to Text",
      textToPdf: "Text to PDF",
      pomodoroTimer: "Pomodoro Timer",
      gradeAverageCalculator: "Grade Average Calculator",
      studyScheduleGenerator: "Study Schedule Generator",
      usernameGenerator: "Username Generator",
      contentCalendarGenerator: "Content Calendar Generator",
      socialImageResizer: "Social Media Image Resizer",
      imageCompressor: "Compress Images Online",
      colorPaletteGenerator: "Color Palette Generator",
      exifRemover: "Remove EXIF Metadata from Photos",
      profilePictureMaker: "Profile Picture Maker",
      emailUrlExtractor: "Email and URL Extractor",
      engagementRateCalculator: "Engagement Rate Calculator",
      slugGenerator: "Slug Generator",
      aspectRatioCalculator: "Aspect Ratio Calculator",
      brandNameGenerator: "Brand Name Generator",
      sponsoredRateCalculator: "Sponsored Post Rate Calculator",
      sponsoredDisclosureGenerator: "Sponsored Disclosure Generator",
      hashtagFormatter: "Hashtag Formatter",
      fancyTextGenerator: "Fancy Text Generator",
      hashtagMentionExtractor: "Hashtag & Mention Extractor",
      urlCleaner: "URL Cleaner",
      utmLinkBuilder: "UTM Link Builder",
      threadSplitter: "Thread Splitter",
      lineBreakFormatter: "Line Break Formatter",
      textCleaner: "Text Cleaner",
      findReplace: "Find & Replace",
      loremIpsumGenerator: "Lorem Ipsum Generator",
      passwordGenerator: "Password Generator",
      randomPicker: "Random Picker for Giveaways",
      randomNumberGenerator: "Random Number Generator",
      ageCalculator: "Age Calculator",
      dateDifferenceCalculator: "Date Difference Calculator",
      percentageCalculator: "Percentage Calculator",
      unitConverter: "Unit Converter",
      bmiCalculator: "BMI Calculator",
      diceRoller: "Dice Roller & Coin Flip",
      randomColorGenerator: "Random Color Generator",
      tipCalculator: "Tip Calculator",
      loanCalculator: "Loan Calculator",
      discountCalculator: "Discount Calculator",
      calorieCalculator: "Calorie Calculator (TDEE)",
      randomNameGenerator: "Random Name Generator",
      freelanceRateCalculator: "Freelance Rate Calculator",
      cpmCalculator: "CPM Calculator",
      cpcCalculator: "CPC Calculator",
      ctrCalculator: "CTR Calculator",
      roasCalculator: "ROAS Calculator",
      conversionRateCalculator: "Conversion Rate Calculator",
      qrCodeGenerator: "QR Code Generator",
      compoundInterestCalculator: "Compound Interest Calculator",
      scientificCalculator: "Scientific Calculator",
      statisticsCalculator: "Statistics Calculator",
      salaryCalculator: "Hourly to Annual Salary Calculator",
      readingTimeCalculator: "Reading Time Calculator",
      textAnalyzer: "Text Analyzer",
      duplicateWordFinder: "Duplicate Word Finder",
      repeatedPhraseFinder: "Repeated Phrase Finder",
      textDiffChecker: "Text Diff Checker",
      removeDuplicateLines: "Remove Duplicate Lines",
      sortLines: "Sort Lines",
      stripHtmlTags: "Strip HTML Tags",
      textRedactor: "Text Redactor",
      fancyTextToPlain: "Fancy Text to Plain Text",
      profitMarginCalculator: "Profit Margin Calculator",
      markupCalculator: "Markup Calculator",
      breakEvenCalculator: "Break-Even Calculator",
      roiCalculator: "ROI Calculator",
      commissionCalculator: "Commission Calculator",
      salesTaxCalculator: "Sales Tax Calculator",
      simpleInterestCalculator: "Simple Interest Calculator",
      barcodeGenerator: "Barcode Generator",
      captionFormatter: "Caption Formatter",
      extractPhoneNumbers: "Phone Number Extractor",
      removeEmptyLines: "Remove Empty Lines",
      removeExtraSpaces: "Remove Extra Spaces",
      shuffleLines: "Shuffle Lines",
      smartQuotesConverter: "Smart Quotes to Straight",
      extractNumbers: "Extract Numbers",
      invoiceGenerator: "Invoice Generator",
      priceQuoteGenerator: "Price Quote Generator",
      savingsGoalCalculator: "Savings Goal Calculator",
      fractionCalculator: "Fraction Calculator",
      quadraticEquationSolver: "Quadratic Equation Solver",
      gcdLcmCalculator: "GCD & LCM Calculator",
      countdownTimer: "Countdown Timer",
      stopwatch: "Stopwatch",
      timeZoneConverter: "Time Zone Converter",
      ean13BarcodeGenerator: "EAN-13 Barcode Generator",
      primeNumberChecker: "Prime Number Checker",
      logarithmCalculator: "Logarithm Calculator",
      exponentRootCalculator: "Exponent & Root Calculator",
      romanNumeralConverter: "Roman Numeral Converter",
      numberToWords: "Number to Words",
      timeCalculator: "Time Calculator",
      expenseReportGenerator: "Expense Report Generator",
      revenueCalculator: "Revenue Calculator",
      colorConverter: "Color Converter",
      dpiPrintSizeCalculator: "DPI & Print Size Calculator",
      receiptGenerator: "Receipt Generator",
      timesheetInvoiceGenerator: "Timesheet to Invoice",
      creditNoteGenerator: "Credit Note Generator",
      moduloCalculator: "Modulo Calculator",
      cagrCalculator: "CAGR Calculator",
      inflationCalculator: "Inflation Calculator",
      purchaseOrderGenerator: "Purchase Order Generator",
      randomTeamGenerator: "Random Team Generator",
      sleepCycleCalculator: "Sleep Cycle Calculator",
      macroCalculator: "Macro Calculator",
      soundsLibrary: "Sound Library",
      memesLibrary: "Free Memes",
      stickersLibrary: "WhatsApp Stickers",
      soundStickerGenerator: "Sound Sticker Generator",
    },
    faq: [
      { q: "Are all tools free?", a: "Yes, all Clipnexo tools are completely free, no registration or installation required." },
      { q: "What devices can I use them on?", a: "They work on any modern browser, on computers, tablets and phones." },
      { q: "Do I need to create an account?", a: "No, you don't need to sign up or log in to use any tool." },
      { q: "Do the tools work for any social network?", a: "Yes, they are designed for TikTok, YouTube, Instagram, Facebook, Reels, Shorts and more." },
    ],
    ctaTitle: "Start with a free tool",
    ctaSubtitle: "Generate content and optimize your social media instantly.",
    ctaButtons: {
      primary: { label: "TikTok tools", routeKey: "tiktokTools" },
      secondary: { label: "View popular tools", routeKey: "tools" },
    }
  },
  pt: {
    metaTitle: "Todas as ferramentas do Clipnexo - Otimize suas",
    metaDescription: "Descubra nossa coleção completa de ferramentas gratuitas para TikTok, YouTube, Instagram e Facebook no Clipnexo. Otimize seu conteúdo digital hoje mesmo.",
    h1: "Ferramentas gratuitas para criadores",
    lead: "Explore ferramentas online para criar textos, gerar hashtags, preparar legendas e otimizar conteúdo para redes sociais.",
    popularTitle: "Ferramentas populares",
    openTool: "Abrir ferramenta",
    clusters: {
      tiktok: "Ferramentas para TikTok",
      youtube: "Ferramentas para YouTube",
      instagram: "Ferramentas para Instagram",
      facebook: "Ferramentas para Facebook",
      shortVideo: "Ferramentas para Vídeos Curtos",
      social: "Ferramentas para Redes Sociais",
      students: "Estudantes",
    },
    tools: {
      tiktokBio: "Gerador de bio para TikTok",
      tiktokIdeas: "Ideias para vídeos TikTok",
      tiktokHooks: "Ganchos virais TikTok",
      tiktokCaptions: "Gerador de legendas TikTok",
      tiktokHashtags: "Gerador de hashtags TikTok",
      youtubeTagGenerator: "Gerador de tags YouTube",
      youtubeTagExtractor: "Extrator de tags YouTube",
      youtubeHashtagGenerator: "Gerador de hashtags YouTube",
      youtubeHashtagExtractor: "Extrator de hashtags YouTube",
      youtubeTitleGenerator: "Gerador de títulos YouTube",
      youtubeTitleExtractor: "Extrator de títulos YouTube",
      youtubeTitleLengthChecker: "Tamanho do título YouTube",
      youtubeDescriptionGenerator: "Gerador de descrições YouTube",
      youtubeDescriptionExtractor: "Extrator de descrição YouTube",
      youtubeTitleCapitalization: "Maiúsculas em títulos YouTube",
      youtubeEmbedCodeGenerator: "Código de incorporação YouTube",
      youtubeTimestampLinkGenerator: "Links de tempo YouTube",
      youtubeSubscribeLinkGenerator: "Link de inscrição YouTube",
      youtubeThumbnailDownloader: "Baixar miniaturas YouTube",
      youtubeMoneyCalculator: "Calculadora de dinheiro YouTube",
      youtubeViewRatioCalculator: "Proporção de views YouTube",
      socialMediaTextGenerator: "Criador de textos gerais",
      shortVideoTitleHashtag: "Títulos e hashtags para vídeos",
      instagramCaptionGenerator: "Gerador de legendas Instagram",
      instagramHashtagGenerator: "Gerador de hashtags Instagram",
      instagramBioGenerator: "Gerador de bio Instagram",
      instagramReelsIdeas: "Ideias para Reels",
      instagramReelsHooks: "Ganchos para Reels",
      facebookPostGenerator: "Gerador de posts Facebook",
      facebookAdGenerator: "Gerador de anúncios Facebook",
      facebookAdGeneratorShort: "Anúncios Facebook",
      marketplaceTextGenerator: "Textos para Marketplace",
      shortVideoScriptGenerator: "Gerador de roteiros para vídeos curtos",
      socialMediaCharacterCounter: "Contador de caracteres",
      wordCounter: "Contador de palavras e caracteres",
      caseConverter: "Conversor de maiúsculas e minúsculas",
      outlineGenerator: "Gerador de índice para trabalhos",
      assignmentTitleGenerator: "Gerador de títulos para trabalhos",
      introductionGenerator: "Gerador de introduções",
      conclusionGenerator: "Gerador de conclusões",
      textSummarizer: "Resumidor de texto",
      textParaphraser: "Parafraseador de texto",
      apaCitationGenerator: "Gerador de citações APA",
      textCorrector: "Corretor de texto básico",
      pdfToText: "PDF para texto",
      textToPdf: "Texto para PDF",
      pomodoroTimer: "Temporizador Pomodoro",
      gradeAverageCalculator: "Calculadora de média de notas",
      studyScheduleGenerator: "Gerador de horário de estudo",
      usernameGenerator: "Gerador de nomes de usuário",
      contentCalendarGenerator: "Gerador de calendário de conteúdo",
      socialImageResizer: "Redimensionador de imagens para redes sociais",
      imageCompressor: "Comprimir imagens online",
      colorPaletteGenerator: "Gerador de paletas de cores",
      exifRemover: "Remover metadados EXIF de fotos",
      profilePictureMaker: "Criador de foto de perfil",
      emailUrlExtractor: "Extrator de emails e URLs",
      engagementRateCalculator: "Calculadora de taxa de engajamento",
      slugGenerator: "Gerador de slugs",
      aspectRatioCalculator: "Calculadora de proporção de aspecto",
      brandNameGenerator: "Gerador de nomes de marca",
      sponsoredRateCalculator: "Calculadora de tarifas para conteúdo patrocinado",
      sponsoredDisclosureGenerator: "Gerador de aviso de publicidade",
      hashtagFormatter: "Formatador de hashtags",
      fancyTextGenerator: "Gerador de texto bonito",
      hashtagMentionExtractor: "Extrator de hashtags e menções",
      urlCleaner: "Limpador de URLs",
      utmLinkBuilder: "Gerador de links UTM",
      threadSplitter: "Divisor de threads",
      lineBreakFormatter: "Formatador de quebras de linha",
      textCleaner: "Limpador de texto",
      findReplace: "Localizar e substituir",
      loremIpsumGenerator: "Gerador de Lorem Ipsum",
      passwordGenerator: "Gerador de senhas",
      randomPicker: "Seletor aleatório para sorteios",
      randomNumberGenerator: "Gerador de números aleatórios",
      ageCalculator: "Calculadora de idade",
      dateDifferenceCalculator: "Calculadora de diferença de datas",
      percentageCalculator: "Calculadora de porcentagem",
      unitConverter: "Conversor de unidades",
      bmiCalculator: "Calculadora de IMC",
      diceRoller: "Lançador de dados e moeda",
      randomColorGenerator: "Gerador de cores aleatórias",
      tipCalculator: "Calculadora de gorjeta",
      loanCalculator: "Calculadora de empréstimos",
      discountCalculator: "Calculadora de descontos",
      calorieCalculator: "Calculadora de calorias (TDEE)",
      randomNameGenerator: "Gerador de nomes aleatórios",
      freelanceRateCalculator: "Calculadora de tarifa freelancer",
      cpmCalculator: "Calculadora de CPM",
      cpcCalculator: "Calculadora de CPC",
      ctrCalculator: "Calculadora de CTR",
      roasCalculator: "Calculadora de ROAS",
      conversionRateCalculator: "Calculadora de taxa de conversão",
      qrCodeGenerator: "Gerador de códigos QR",
      compoundInterestCalculator: "Calculadora de juros compostos",
      scientificCalculator: "Calculadora científica",
      statisticsCalculator: "Calculadora de estatística",
      salaryCalculator: "Conversor de salário por hora a anual",
      readingTimeCalculator: "Calculadora de tempo de leitura",
      textAnalyzer: "Analisador de texto",
      duplicateWordFinder: "Buscador de palavras repetidas",
      repeatedPhraseFinder: "Buscador de frases repetidas",
      textDiffChecker: "Comparador de texto",
      removeDuplicateLines: "Remover linhas duplicadas",
      sortLines: "Ordenar linhas",
      stripHtmlTags: "Remover tags HTML",
      textRedactor: "Redator de texto",
      fancyTextToPlain: "Texto estiloso para texto normal",
      profitMarginCalculator: "Calculadora de margem de lucro",
      markupCalculator: "Calculadora de markup",
      breakEvenCalculator: "Calculadora de ponto de equilíbrio",
      roiCalculator: "Calculadora de ROI",
      commissionCalculator: "Calculadora de comissão",
      salesTaxCalculator: "Calculadora de IVA e impostos",
      simpleInterestCalculator: "Calculadora de juros simples",
      barcodeGenerator: "Gerador de código de barras",
      captionFormatter: "Formatador de legendas",
      extractPhoneNumbers: "Extrator de números de telefone",
      removeEmptyLines: "Remover linhas vazias",
      removeExtraSpaces: "Remover espaços extras",
      shuffleLines: "Misturar linhas",
      smartQuotesConverter: "Aspas tipográficas para retas",
      extractNumbers: "Extrator de números",
      invoiceGenerator: "Gerador de faturas",
      priceQuoteGenerator: "Gerador de orçamentos",
      savingsGoalCalculator: "Calculadora de meta de poupança",
      fractionCalculator: "Calculadora de frações",
      quadraticEquationSolver: "Resolvedor de equações de 2º grau",
      gcdLcmCalculator: "Calculadora de MDC e MMC",
      countdownTimer: "Temporizador de contagem regressiva",
      stopwatch: "Cronômetro",
      timeZoneConverter: "Conversor de fusos horários",
      ean13BarcodeGenerator: "Gerador de código de barras EAN-13",
      primeNumberChecker: "Verificador de números primos",
      logarithmCalculator: "Calculadora de logaritmos",
      exponentRootCalculator: "Calculadora de potências e raízes",
      romanNumeralConverter: "Conversor de números romanos",
      numberToWords: "Número por extenso",
      timeCalculator: "Calculadora de tempo",
      expenseReportGenerator: "Gerador de relatório de despesas",
      revenueCalculator: "Calculadora de receita",
      colorConverter: "Conversor de cores",
      dpiPrintSizeCalculator: "Calculadora de DPI e tamanho de impressão",
      receiptGenerator: "Gerador de recibos",
      timesheetInvoiceGenerator: "Fatura a partir de horas trabalhadas",
      creditNoteGenerator: "Gerador de notas de crédito",
      moduloCalculator: "Calculadora de módulo",
      cagrCalculator: "Calculadora CAGR",
      inflationCalculator: "Calculadora de inflação",
      purchaseOrderGenerator: "Gerador de ordens de compra",
      randomTeamGenerator: "Gerador de equipes aleatórias",
      sleepCycleCalculator: "Calculadora de ciclos de sono",
      macroCalculator: "Calculadora de macros",
      soundsLibrary: "Biblioteca de sons",
      memesLibrary: "Memes grátis",
      stickersLibrary: "Figurinhas para WhatsApp",
      soundStickerGenerator: "Gerador de figurinhas com som",
    },
    faq: [
      { q: "Todas as ferramentas são gratuitas?", a: "Sim, todas as ferramentas do Clipnexo são completamente gratuitas, sem necessidade de registro ou instalação." },
      { q: "Em quais dispositivos posso usá-las?", a: "Funcionam em qualquer navegador moderno, tanto em computadores quanto em tablets e celulares." },
      { q: "Preciso criar uma conta?", a: "Não, você não precisa se registrar nem fazer login para usar nenhuma ferramenta." },
      { q: "As ferramentas funcionam para qualquer rede social?", a: "Sim, são projetadas para TikTok, YouTube, Instagram, Facebook, Reels, Shorts e muito mais." },
    ],
    ctaTitle: "Comece com uma ferramenta gratuita",
    ctaSubtitle: "Gere conteúdo e otimize suas redes sociais instantaneamente.",
    ctaButtons: {
      primary: { label: "Ferramentas de TikTok", routeKey: "tiktokTools" },
      secondary: { label: "Ver ferramentas populares", routeKey: "tools" },
    }
  }
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const currentLang = normalizeLang(lang);
  const t = pageContent[currentLang];

  return buildSeoMetadata({
    title: t.metaTitle,
    description: t.metaDescription,
    routeKey: "tools",
    lang: currentLang,
  });
}

export default async function ToolsPage({ params }: PageProps) {
  const { lang } = await params;
  const currentLang = normalizeLang(lang);
  const t = pageContent[currentLang];

  const popularTools = [
    { key: "soundsLibrary", name: t.tools.soundsLibrary, description: POPULAR_TOOL_DESCRIPTIONS.soundsLibrary[currentLang] },
    { key: "memesLibrary", name: t.tools.memesLibrary, description: POPULAR_TOOL_DESCRIPTIONS.memesLibrary[currentLang] },
    { key: "stickersLibrary", name: t.tools.stickersLibrary, description: POPULAR_TOOL_DESCRIPTIONS.stickersLibrary[currentLang] },
    { key: "soundStickerGenerator", name: t.tools.soundStickerGenerator, description: POPULAR_TOOL_DESCRIPTIONS.soundStickerGenerator[currentLang] },
  ] as const;

  const clusters = [
    {
      title: t.clusters.tiktok,
      items: [
        { key: "tiktokBio", name: t.tools.tiktokBio },
        { key: "tiktokIdeas", name: t.tools.tiktokIdeas },
        { key: "tiktokHooks", name: t.tools.tiktokHooks },
        { key: "tiktokCaptions", name: t.tools.tiktokCaptions },
        { key: "tiktokHashtags", name: t.tools.tiktokHashtags },
      ] as const
    },
    {
      title: t.clusters.youtube,
      items: [
        { key: "youtubeTagGenerator", name: t.tools.youtubeTagGenerator },
        { key: "youtubeTagExtractor", name: t.tools.youtubeTagExtractor },
        { key: "youtubeHashtagGenerator", name: t.tools.youtubeHashtagGenerator },
        { key: "youtubeHashtagExtractor", name: t.tools.youtubeHashtagExtractor },
        { key: "youtubeTitleGenerator", name: t.tools.youtubeTitleGenerator },
        { key: "youtubeTitleExtractor", name: t.tools.youtubeTitleExtractor },
        { key: "youtubeTitleLengthChecker", name: t.tools.youtubeTitleLengthChecker },
        { key: "youtubeDescriptionGenerator", name: t.tools.youtubeDescriptionGenerator },
        { key: "youtubeDescriptionExtractor", name: t.tools.youtubeDescriptionExtractor },
        { key: "youtubeTitleCapitalization", name: t.tools.youtubeTitleCapitalization },
        { key: "youtubeEmbedCodeGenerator", name: t.tools.youtubeEmbedCodeGenerator },
        { key: "youtubeTimestampLinkGenerator", name: t.tools.youtubeTimestampLinkGenerator },
        { key: "youtubeSubscribeLinkGenerator", name: t.tools.youtubeSubscribeLinkGenerator },
        { key: "youtubeThumbnailDownloader", name: t.tools.youtubeThumbnailDownloader },
        { key: "youtubeMoneyCalculator", name: t.tools.youtubeMoneyCalculator },
        { key: "youtubeViewRatioCalculator", name: t.tools.youtubeViewRatioCalculator },
      ] as const
    },
    {
      title: t.clusters.instagram,
      items: [
        { key: "instagramCaptionGenerator", name: t.tools.instagramCaptionGenerator },
        { key: "instagramHashtagGenerator", name: t.tools.instagramHashtagGenerator },
        { key: "instagramBioGenerator", name: t.tools.instagramBioGenerator },
        { key: "instagramReelsIdeas", name: t.tools.instagramReelsIdeas },
        { key: "instagramReelsHooks", name: t.tools.instagramReelsHooks },
      ] as const
    },
    {
      title: t.clusters.facebook,
      items: [
        { key: "facebookPostGenerator", name: t.tools.facebookPostGenerator },
        { key: "facebookAdGenerator", name: t.tools.facebookAdGeneratorShort },
        { key: "marketplaceTextGenerator", name: t.tools.marketplaceTextGenerator },
      ] as const
    },
    {
      title: t.clusters.shortVideo,
      items: [
        { key: "shortVideoScriptGenerator", name: t.tools.shortVideoScriptGenerator },
        { key: "shortVideoTitleHashtag", name: t.tools.shortVideoTitleHashtag },
      ] as const
    },
    {
      title: t.clusters.social,
      items: [
        { key: "socialMediaTextGenerator", name: t.tools.socialMediaTextGenerator },
        { key: "socialMediaCharacterCounter", name: t.tools.socialMediaCharacterCounter },
        { key: "usernameGenerator", name: t.tools.usernameGenerator },
        { key: "contentCalendarGenerator", name: t.tools.contentCalendarGenerator },
        { key: "socialImageResizer", name: t.tools.socialImageResizer },
        { key: "imageCompressor", name: t.tools.imageCompressor },
        { key: "colorPaletteGenerator", name: t.tools.colorPaletteGenerator },
        { key: "exifRemover", name: t.tools.exifRemover },
        { key: "profilePictureMaker", name: t.tools.profilePictureMaker },
        { key: "emailUrlExtractor", name: t.tools.emailUrlExtractor },
        { key: "engagementRateCalculator", name: t.tools.engagementRateCalculator },
        { key: "slugGenerator", name: t.tools.slugGenerator },
        { key: "aspectRatioCalculator", name: t.tools.aspectRatioCalculator },
        { key: "brandNameGenerator", name: t.tools.brandNameGenerator },
        { key: "sponsoredRateCalculator", name: t.tools.sponsoredRateCalculator },
        { key: "sponsoredDisclosureGenerator", name: t.tools.sponsoredDisclosureGenerator },
        { key: "hashtagFormatter", name: t.tools.hashtagFormatter },
        { key: "fancyTextGenerator", name: t.tools.fancyTextGenerator },
        { key: "hashtagMentionExtractor", name: t.tools.hashtagMentionExtractor },
        { key: "urlCleaner", name: t.tools.urlCleaner },
        { key: "utmLinkBuilder", name: t.tools.utmLinkBuilder },
        { key: "threadSplitter", name: t.tools.threadSplitter },
        { key: "lineBreakFormatter", name: t.tools.lineBreakFormatter },
        { key: "textCleaner", name: t.tools.textCleaner },
        { key: "findReplace", name: t.tools.findReplace },
        { key: "loremIpsumGenerator", name: t.tools.loremIpsumGenerator },
        { key: "passwordGenerator", name: t.tools.passwordGenerator },
        { key: "randomPicker", name: t.tools.randomPicker },
        { key: "randomNumberGenerator", name: t.tools.randomNumberGenerator },
        { key: "ageCalculator", name: t.tools.ageCalculator },
        { key: "unitConverter", name: t.tools.unitConverter },
        { key: "bmiCalculator", name: t.tools.bmiCalculator },
        { key: "diceRoller", name: t.tools.diceRoller },
        { key: "randomColorGenerator", name: t.tools.randomColorGenerator },
        { key: "tipCalculator", name: t.tools.tipCalculator },
        { key: "loanCalculator", name: t.tools.loanCalculator },
        { key: "discountCalculator", name: t.tools.discountCalculator },
        { key: "calorieCalculator", name: t.tools.calorieCalculator },
        { key: "randomNameGenerator", name: t.tools.randomNameGenerator },
        { key: "freelanceRateCalculator", name: t.tools.freelanceRateCalculator },
        { key: "cpmCalculator", name: t.tools.cpmCalculator },
        { key: "cpcCalculator", name: t.tools.cpcCalculator },
        { key: "ctrCalculator", name: t.tools.ctrCalculator },
        { key: "roasCalculator", name: t.tools.roasCalculator },
        { key: "conversionRateCalculator", name: t.tools.conversionRateCalculator },
        { key: "qrCodeGenerator", name: t.tools.qrCodeGenerator },
        { key: "compoundInterestCalculator", name: t.tools.compoundInterestCalculator },
        { key: "scientificCalculator", name: t.tools.scientificCalculator },
        { key: "statisticsCalculator", name: t.tools.statisticsCalculator },
        { key: "salaryCalculator", name: t.tools.salaryCalculator },
        { key: "readingTimeCalculator", name: t.tools.readingTimeCalculator },
        { key: "textAnalyzer", name: t.tools.textAnalyzer },
        { key: "duplicateWordFinder", name: t.tools.duplicateWordFinder },
        { key: "repeatedPhraseFinder", name: t.tools.repeatedPhraseFinder },
        { key: "textDiffChecker", name: t.tools.textDiffChecker },
        { key: "removeDuplicateLines", name: t.tools.removeDuplicateLines },
        { key: "sortLines", name: t.tools.sortLines },
        { key: "stripHtmlTags", name: t.tools.stripHtmlTags },
        { key: "textRedactor", name: t.tools.textRedactor },
        { key: "fancyTextToPlain", name: t.tools.fancyTextToPlain },
        { key: "profitMarginCalculator", name: t.tools.profitMarginCalculator },
        { key: "markupCalculator", name: t.tools.markupCalculator },
        { key: "breakEvenCalculator", name: t.tools.breakEvenCalculator },
        { key: "roiCalculator", name: t.tools.roiCalculator },
        { key: "commissionCalculator", name: t.tools.commissionCalculator },
        { key: "salesTaxCalculator", name: t.tools.salesTaxCalculator },
        { key: "simpleInterestCalculator", name: t.tools.simpleInterestCalculator },
        { key: "barcodeGenerator", name: t.tools.barcodeGenerator },
        { key: "captionFormatter", name: t.tools.captionFormatter },
        { key: "extractPhoneNumbers", name: t.tools.extractPhoneNumbers },
        { key: "removeEmptyLines", name: t.tools.removeEmptyLines },
        { key: "removeExtraSpaces", name: t.tools.removeExtraSpaces },
        { key: "shuffleLines", name: t.tools.shuffleLines },
        { key: "smartQuotesConverter", name: t.tools.smartQuotesConverter },
        { key: "extractNumbers", name: t.tools.extractNumbers },
        { key: "invoiceGenerator", name: t.tools.invoiceGenerator },
        { key: "priceQuoteGenerator", name: t.tools.priceQuoteGenerator },
        { key: "savingsGoalCalculator", name: t.tools.savingsGoalCalculator },
        { key: "countdownTimer", name: t.tools.countdownTimer },
        { key: "stopwatch", name: t.tools.stopwatch },
        { key: "timeZoneConverter", name: t.tools.timeZoneConverter },
        { key: "ean13BarcodeGenerator", name: t.tools.ean13BarcodeGenerator },
        { key: "numberToWords", name: t.tools.numberToWords },
        { key: "timeCalculator", name: t.tools.timeCalculator },
        { key: "expenseReportGenerator", name: t.tools.expenseReportGenerator },
        { key: "revenueCalculator", name: t.tools.revenueCalculator },
        { key: "colorConverter", name: t.tools.colorConverter },
        { key: "dpiPrintSizeCalculator", name: t.tools.dpiPrintSizeCalculator },
        { key: "receiptGenerator", name: t.tools.receiptGenerator },
        { key: "timesheetInvoiceGenerator", name: t.tools.timesheetInvoiceGenerator },
        { key: "creditNoteGenerator", name: t.tools.creditNoteGenerator },
        { key: "cagrCalculator", name: t.tools.cagrCalculator },
        { key: "inflationCalculator", name: t.tools.inflationCalculator },
        { key: "purchaseOrderGenerator", name: t.tools.purchaseOrderGenerator },
        { key: "randomTeamGenerator", name: t.tools.randomTeamGenerator },
        { key: "sleepCycleCalculator", name: t.tools.sleepCycleCalculator },
        { key: "macroCalculator", name: t.tools.macroCalculator },
      ] as const
    },
    {
      title: t.clusters.students,
      items: [
        { key: "wordCounter", name: t.tools.wordCounter },
        { key: "caseConverter", name: t.tools.caseConverter },
        { key: "outlineGenerator", name: t.tools.outlineGenerator },
        { key: "assignmentTitleGenerator", name: t.tools.assignmentTitleGenerator },
        { key: "introductionGenerator", name: t.tools.introductionGenerator },
        { key: "conclusionGenerator", name: t.tools.conclusionGenerator },
        { key: "textSummarizer", name: t.tools.textSummarizer },
        { key: "textParaphraser", name: t.tools.textParaphraser },
        { key: "apaCitationGenerator", name: t.tools.apaCitationGenerator },
        { key: "textCorrector", name: t.tools.textCorrector },
        { key: "pdfToText", name: t.tools.pdfToText },
        { key: "textToPdf", name: t.tools.textToPdf },
        { key: "pomodoroTimer", name: t.tools.pomodoroTimer },
        { key: "gradeAverageCalculator", name: t.tools.gradeAverageCalculator },
        { key: "studyScheduleGenerator", name: t.tools.studyScheduleGenerator },
        { key: "dateDifferenceCalculator", name: t.tools.dateDifferenceCalculator },
        { key: "percentageCalculator", name: t.tools.percentageCalculator },
        { key: "fractionCalculator", name: t.tools.fractionCalculator },
        { key: "quadraticEquationSolver", name: t.tools.quadraticEquationSolver },
        { key: "gcdLcmCalculator", name: t.tools.gcdLcmCalculator },
        { key: "primeNumberChecker", name: t.tools.primeNumberChecker },
        { key: "logarithmCalculator", name: t.tools.logarithmCalculator },
        { key: "exponentRootCalculator", name: t.tools.exponentRootCalculator },
        { key: "romanNumeralConverter", name: t.tools.romanNumeralConverter },
        { key: "moduloCalculator", name: t.tools.moduloCalculator },
      ] as const
    }
  ];

  return (
    <main
      style={{
        maxWidth: "1200px",
        margin: "40px auto",
        padding: "24px",
        lineHeight: "1.75",
        color: "var(--text-primary)",
      }}
    >
      <section style={{ textAlign: "center", marginBottom: "52px" }}>
        <h1
          style={{
            fontSize: "clamp(40px, 6vw, 64px)",
            fontWeight: 800,
            color: "var(--text-primary)",
            lineHeight: "1.05",
            margin: "0 0 16px",
          }}
        >
          {t.h1}
        </h1>

        <p
          style={{
            color: "var(--text-primary)",
            margin: "0 auto",
            fontSize: "20px",
            maxWidth: "860px",
            lineHeight: "1.85",
          }}
        >
          {t.lead}
        </p>
      </section>

      <section style={{ marginBottom: "52px" }}>
        <h2
          style={{
            fontSize: "28px",
            fontWeight: 700,
            marginBottom: "24px",
            borderBottom: "2px solid var(--border)",
            paddingBottom: "8px",
          }}
        >
          {t.popularTitle}
        </h2>
        <div className="tool-card-grid">
          {popularTools.map((item) => {
            const meta = TOOL_ICON_MAP[item.key as RouteKey];
            return (
              <Link key={item.key} href={getLocalizedRoute(item.key, currentLang)} className="tool-card-rich">
                <div className="tool-card-rich-top">
                  {meta && <ToolIconBadge icon={meta.icon} color={meta.color} size={56} />}
                  {meta && <span className="tool-card-rich-tag">{TAG_LABELS[meta.color][currentLang]}</span>}
                </div>
                <span className="tool-card-rich-title">{item.name}</span>
                <span className="tool-card-rich-desc">{item.description}</span>
                <span className="tool-card-rich-cta">
                  {t.openTool}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
        {clusters.map((cluster) => (
          <section key={cluster.title}>
            <h2
              style={{
                fontSize: "28px",
                fontWeight: 700,
                marginBottom: "24px",
                borderBottom: "2px solid var(--border)",
                paddingBottom: "8px"
              }}
            >
              {cluster.title}
            </h2>
            <div className="tool-card-grid">
              {cluster.items.map((item) => {
                const meta = TOOL_ICON_MAP[item.key as RouteKey];
                const description = getToolPageContent(item.key as ToolKey, currentLang).lead;
                return (
                  <Link key={item.key} href={getLocalizedRoute(item.key, currentLang)} className="tool-card-rich">
                    <div className="tool-card-rich-top">
                      {meta && <ToolIconBadge icon={meta.icon} color={meta.color} size={56} />}
                      {meta && <span className="tool-card-rich-tag">{TAG_LABELS[meta.color][currentLang]}</span>}
                    </div>
                    <span className="tool-card-rich-title">{item.name}</span>
                    <span className="tool-card-rich-desc">{description}</span>
                    <span className="tool-card-rich-cta">
                      {t.openTool}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <section style={{ margin: "48px 0" }}>
        <h2
          style={{
            fontSize: "24px",
            fontWeight: 700,
            marginBottom: "24px",
          }}
        >
          {currentLang === "es" ? "Preguntas frecuentes" : currentLang === "pt" ? "Perguntas frequentes" : "Frequently asked questions"}
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {t.faq.map((item, i) => (
            <details
              key={i}
              style={{
                background: "var(--surface)",
                padding: "16px 20px",
                borderRadius: "10px",
                border: "1px solid var(--border)",
              }}
            >
              <summary style={{ fontWeight: 600, cursor: "pointer", color: "var(--text-primary)", fontSize: "16px" }}>
                {item.q}
              </summary>
              <p style={{ marginTop: "12px", color: "var(--text-primary)", lineHeight: "1.7" }}>
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section
        style={{
          marginBottom: "32px",
          padding: "40px 32px",
          backgroundColor: "var(--surface)",
          borderRadius: "16px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "28px",
            fontWeight: 700,
            color: "var(--text-primary)",
            margin: "0 0 12px",
          }}
        >
          {t.ctaTitle}
        </h2>
        <p
          style={{
            color: "var(--text-primary)",
            fontSize: "17px",
            marginBottom: "24px",
            lineHeight: "1.6",
          }}
        >
          {t.ctaSubtitle}
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          <Link
            href={getLocalizedRoute(t.ctaButtons.primary.routeKey as RouteKey, currentLang)}
            style={{
              display: "inline-block",
              padding: "14px 28px",
              background: "var(--accent)",
              color: "var(--text-primary)",
              borderRadius: "12px",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "16px",
            }}
          >
            {t.ctaButtons.primary.label}
          </Link>
          <Link
            href={getLocalizedRoute(t.ctaButtons.secondary.routeKey as RouteKey, currentLang)}
            style={{
              display: "inline-block",
              padding: "14px 28px",
              background: "var(--surface)",
              color: "var(--text-primary)",
              borderRadius: "12px",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "16px",
              border: "1px solid var(--border)",
            }}
          >
            {t.ctaButtons.secondary.label}
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: t.faq.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }}
      />
    </main>
  );
}
