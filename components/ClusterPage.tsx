import Link from "next/link";
import { getLocalizedRoute, normalizeLang, type RouteKey, type SupportedLang } from "@/lib/routes";
import { getClusterContent, getClusterRouteKey, getClusterToolKeys, type ClusterKey } from "@/lib/cluster-content";
import ToolIconBadge from "@/components/ToolIconBadge";
import { TOOL_ICON_MAP } from "@/lib/tool-icon-map";

type Props = {
  clusterKey: ClusterKey;
  lang: string;
};

const toolLabelMap: Record<string, Record<SupportedLang, string>> = {
  tiktokBio: { es: "Generador de bio para TikTok", en: "TikTok bio generator", pt: "Gerador de bio para TikTok" },
  tiktokIdeas: { es: "Ideas para TikTok", en: "TikTok video ideas", pt: "Ideias para TikTok" },
  tiktokHooks: { es: "Ganchos virales para TikTok", en: "TikTok hook generator", pt: "Ganchos virais para TikTok" },
  tiktokCaptions: { es: "Generador de captions para TikTok", en: "TikTok caption generator", pt: "Gerador de legendas para TikTok" },
  tiktokHashtags: { es: "Generador de hashtags para TikTok", en: "TikTok hashtag generator", pt: "Gerador de hashtags para TikTok" },
  shortVideoTitleHashtag: { es: "Títulos y hashtags para videos cortos", en: "Short video title and hashtag generator", pt: "Títulos e hashtags para vídeos curtos" },
  youtubeTagGenerator: { es: "Generador de etiquetas de YouTube", en: "YouTube tag generator", pt: "Gerador de tags para YouTube" },
  youtubeTagExtractor: { es: "Extractor de etiquetas de YouTube", en: "YouTube tag extractor", pt: "Extrator de tags para YouTube" },
  youtubeHashtagGenerator: { es: "Generador de hashtags de YouTube", en: "YouTube hashtag generator", pt: "Gerador de hashtags para YouTube" },
  youtubeHashtagExtractor: { es: "Extractor de hashtags de YouTube", en: "YouTube hashtag extractor", pt: "Extrator de hashtags do YouTube" },
  youtubeTitleGenerator: { es: "Generador de títulos de YouTube", en: "YouTube title generator", pt: "Gerador de títulos para YouTube" },
  youtubeTitleExtractor: { es: "Extractor de títulos de YouTube", en: "YouTube title extractor", pt: "Extrator de títulos do YouTube" },
  youtubeTitleLengthChecker: { es: "Comprobar longitud de título YouTube", en: "YouTube title length checker", pt: "Verificar tamanho do título YouTube" },
  youtubeDescriptionGenerator: { es: "Generador de descripciones de YouTube", en: "YouTube description generator", pt: "Gerador de descrições para YouTube" },
  youtubeDescriptionExtractor: { es: "Extractor de descripción de YouTube", en: "YouTube description extractor", pt: "Extrator de descrição do YouTube" },
  youtubeTitleCapitalization: { es: "Mayúsculas en títulos YouTube", en: "YouTube title capitalization", pt: "Maiúsculas em títulos YouTube" },
  youtubeEmbedCodeGenerator: { es: "Generador de código de inserción YouTube", en: "YouTube embed code generator", pt: "Gerador de código de incorporação YouTube" },
  youtubeTimestampLinkGenerator: { es: "Generador de enlaces de tiempo YouTube", en: "YouTube timestamp link generator", pt: "Gerador de links de tempo YouTube" },
  youtubeSubscribeLinkGenerator: { es: "Generador de enlaces de suscripción YouTube", en: "YouTube subscribe link generator", pt: "Gerador de links de inscrição YouTube" },
  youtubeThumbnailDownloader: { es: "Descargar miniaturas de YouTube", en: "YouTube thumbnail downloader", pt: "Baixar miniaturas do YouTube" },
  youtubeMoneyCalculator: { es: "Calculadora de dinero de YouTube", en: "YouTube money calculator", pt: "Calculadora de dinheiro do YouTube" },
  youtubeViewRatioCalculator: { es: "Calculadora de proporción de vistas YouTube", en: "YouTube view ratio calculator", pt: "Calculadora de proporção de views YouTube" },
  instagramCaptionGenerator: { es: "Generador de captions para Instagram", en: "Instagram caption generator", pt: "Gerador de legendas para Instagram" },
  instagramHashtagGenerator: { es: "Generador de hashtags para Instagram", en: "Instagram hashtag generator", pt: "Gerador de hashtags para Instagram" },
  instagramBioGenerator: { es: "Generador de bio para Instagram", en: "Instagram bio generator", pt: "Gerador de bio para Instagram" },
  instagramReelsIdeas: { es: "Ideas para Reels", en: "Instagram Reels ideas", pt: "Ideias para Reels" },
  instagramReelsHooks: { es: "Ganchos para Reels", en: "Instagram Reels hook generator", pt: "Ganchos para Reels" },
  facebookPostGenerator: { es: "Generador de posts para Facebook", en: "Facebook post generator", pt: "Gerador de posts para Facebook" },
  facebookAdGenerator: { es: "Generador de anuncios para Facebook", en: "Facebook ad generator", pt: "Gerador de anúncios para Facebook" },
  marketplaceTextGenerator: { es: "Generador de textos para Marketplace", en: "Marketplace text generator", pt: "Gerador de textos para Marketplace" },
  shortVideoScriptGenerator: { es: "Generador de guiones para videos cortos", en: "Short video script generator", pt: "Gerador de roteiros para vídeos curtos" },
  socialMediaTextGenerator: { es: "Crear textos para redes sociales", en: "Social media text generator", pt: "Criar textos para redes sociais" },
  socialMediaCharacterCounter: { es: "Contador de caracteres", en: "Social media character counter", pt: "Contador de caracteres" },
  wordCounter: { es: "Contador de palabras y caracteres", en: "Word and character counter", pt: "Contador de palavras e caracteres" },
  caseConverter: { es: "Convertidor de mayúsculas y minúsculas", en: "Case converter", pt: "Conversor de maiúsculas e minúsculas" },
  outlineGenerator: { es: "Generador de índice para trabajos", en: "Outline generator", pt: "Gerador de índice para trabalhos" },
  assignmentTitleGenerator: { es: "Generador de títulos para trabajos", en: "Assignment title generator", pt: "Gerador de títulos para trabalhos" },
  introductionGenerator: { es: "Generador de introducciones", en: "Introduction generator", pt: "Gerador de introduções" },
  conclusionGenerator: { es: "Generador de conclusiones", en: "Conclusion generator", pt: "Gerador de conclusões" },
  textSummarizer: { es: "Resumidor de texto", en: "Text summarizer", pt: "Resumidor de texto" },
  textParaphraser: { es: "Parafraseador de texto", en: "Text paraphraser", pt: "Parafraseador de texto" },
  apaCitationGenerator: { es: "Generador de citas APA", en: "APA citation generator", pt: "Gerador de citações APA" },
  textCorrector: { es: "Corrector de texto básico", en: "Basic text corrector", pt: "Corretor de texto básico" },
  pdfToText: { es: "PDF a texto", en: "PDF to text", pt: "PDF para texto" },
  textToPdf: { es: "Texto a PDF", en: "Text to PDF", pt: "Texto para PDF" },
  pomodoroTimer: { es: "Temporizador Pomodoro", en: "Pomodoro timer", pt: "Temporizador Pomodoro" },
  gradeAverageCalculator: { es: "Calculadora de promedio", en: "Grade average calculator", pt: "Calculadora de média" },
  studyScheduleGenerator: { es: "Generador de horario de estudio", en: "Study schedule generator", pt: "Gerador de horário de estudo" },
  usernameGenerator: { es: "Generador de nombres de usuario", en: "Username generator", pt: "Gerador de nomes de usuário" },
  contentCalendarGenerator: { es: "Generador de calendario de contenido", en: "Content calendar generator", pt: "Gerador de calendário de conteúdo" },
  socialImageResizer: { es: "Redimensionador de imágenes para redes sociales", en: "Social media image resizer", pt: "Redimensionador de imagens para redes sociais" },
  imageCompressor: { es: "Comprimir imágenes online", en: "Compress images online", pt: "Comprimir imagens online" },
  colorPaletteGenerator: { es: "Generador de paletas de colores", en: "Color palette generator", pt: "Gerador de paletas de cores" },
  exifRemover: { es: "Eliminar metadatos EXIF de fotos", en: "Remove EXIF metadata from photos", pt: "Remover metadados EXIF de fotos" },
  profilePictureMaker: { es: "Creador de foto de perfil", en: "Profile picture maker", pt: "Criador de foto de perfil" },
  emailUrlExtractor: { es: "Extractor de emails y URLs", en: "Email and URL extractor", pt: "Extrator de emails e URLs" },
  engagementRateCalculator: { es: "Calculadora de tasa de interacción", en: "Engagement rate calculator", pt: "Calculadora de taxa de engajamento" },
  slugGenerator: { es: "Generador de slugs", en: "Slug generator", pt: "Gerador de slugs" },
  aspectRatioCalculator: { es: "Calculadora de relación de aspecto", en: "Aspect ratio calculator", pt: "Calculadora de proporção de aspecto" },
  brandNameGenerator: { es: "Generador de nombres de marca", en: "Brand name generator", pt: "Gerador de nomes de marca" },
  sponsoredRateCalculator: { es: "Calculadora de tarifas para contenido patrocinado", en: "Sponsored post rate calculator", pt: "Calculadora de tarifas para conteúdo patrocinado" },
  sponsoredDisclosureGenerator: { es: "Generador de disclaimer de publicidad", en: "Sponsored disclosure generator", pt: "Gerador de aviso de publicidade" },
  hashtagFormatter: { es: "Formateador de hashtags", en: "Hashtag formatter", pt: "Formatador de hashtags" },
  fancyTextGenerator: { es: "Generador de texto bonito", en: "Fancy text generator", pt: "Gerador de texto bonito" },
  hashtagMentionExtractor: { es: "Extractor de hashtags y menciones", en: "Hashtag & mention extractor", pt: "Extrator de hashtags e menções" },
  urlCleaner: { es: "Limpiador de URLs", en: "URL cleaner", pt: "Limpador de URLs" },
  utmLinkBuilder: { es: "Generador de enlaces UTM", en: "UTM link builder", pt: "Gerador de links UTM" },
  threadSplitter: { es: "Divisor de hilos", en: "Thread splitter", pt: "Divisor de threads" },
  lineBreakFormatter: { es: "Formateador de saltos de línea", en: "Line break formatter", pt: "Formatador de quebras de linha" },
  textCleaner: { es: "Limpiador de texto", en: "Text cleaner", pt: "Limpador de texto" },
  findReplace: { es: "Buscar y reemplazar texto", en: "Find & replace", pt: "Localizar e substituir" },
  loremIpsumGenerator: { es: "Generador de Lorem Ipsum", en: "Lorem Ipsum generator", pt: "Gerador de Lorem Ipsum" },
  passwordGenerator: { es: "Generador de contraseñas", en: "Password generator", pt: "Gerador de senhas" },
  randomPicker: { es: "Selector aleatorio para sorteos", en: "Random picker for giveaways", pt: "Seletor aleatório para sorteios" },
  randomNumberGenerator: { es: "Generador de números aleatorios", en: "Random number generator", pt: "Gerador de números aleatórios" },
  ageCalculator: { es: "Calculadora de edad", en: "Age calculator", pt: "Calculadora de idade" },
  dateDifferenceCalculator: { es: "Calculadora de diferencia de fechas", en: "Date difference calculator", pt: "Calculadora de diferença de datas" },
  percentageCalculator: { es: "Calculadora de porcentajes", en: "Percentage calculator", pt: "Calculadora de porcentagem" },
  unitConverter: { es: "Conversor de unidades", en: "Unit converter", pt: "Conversor de unidades" },
  bmiCalculator: { es: "Calculadora de IMC", en: "BMI calculator", pt: "Calculadora de IMC" },
  diceRoller: { es: "Lanzador de dados y moneda", en: "Dice roller & coin flip", pt: "Lançador de dados e moeda" },
  randomColorGenerator: { es: "Generador de colores aleatorios", en: "Random color generator", pt: "Gerador de cores aleatórias" },
  tipCalculator: { es: "Calculadora de propinas", en: "Tip calculator", pt: "Calculadora de gorjeta" },
  loanCalculator: { es: "Calculadora de préstamos", en: "Loan calculator", pt: "Calculadora de empréstimos" },
  discountCalculator: { es: "Calculadora de descuentos", en: "Discount calculator", pt: "Calculadora de descontos" },
  calorieCalculator: { es: "Calculadora de calorías (TDEE)", en: "Calorie calculator (TDEE)", pt: "Calculadora de calorias (TDEE)" },
  randomNameGenerator: { es: "Generador de nombres aleatorios", en: "Random name generator", pt: "Gerador de nomes aleatórios" },
  freelanceRateCalculator: { es: "Calculadora de tarifa freelance", en: "Freelance rate calculator", pt: "Calculadora de tarifa freelancer" },
  cpmCalculator: { es: "Calculadora de CPM", en: "CPM calculator", pt: "Calculadora de CPM" },
  cpcCalculator: { es: "Calculadora de CPC", en: "CPC calculator", pt: "Calculadora de CPC" },
  ctrCalculator: { es: "Calculadora de CTR", en: "CTR calculator", pt: "Calculadora de CTR" },
  roasCalculator: { es: "Calculadora de ROAS", en: "ROAS calculator", pt: "Calculadora de ROAS" },
  conversionRateCalculator: { es: "Calculadora de tasa de conversión", en: "Conversion rate calculator", pt: "Calculadora de taxa de conversão" },
  qrCodeGenerator: { es: "Generador de códigos QR", en: "QR code generator", pt: "Gerador de códigos QR" },
  compoundInterestCalculator: { es: "Calculadora de interés compuesto", en: "Compound interest calculator", pt: "Calculadora de juros compostos" },
  scientificCalculator: { es: "Calculadora científica", en: "Scientific calculator", pt: "Calculadora científica" },
  statisticsCalculator: { es: "Calculadora de estadística", en: "Statistics calculator", pt: "Calculadora de estatística" },
  salaryCalculator: { es: "Convertidor de salario por hora a anual", en: "Hourly to annual salary calculator", pt: "Conversor de salário por hora a anual" },
  readingTimeCalculator: { es: "Calculadora de tiempo de lectura", en: "Reading time calculator", pt: "Calculadora de tempo de leitura" },
  textAnalyzer: { es: "Analizador de texto", en: "Text analyzer", pt: "Analisador de texto" },
  duplicateWordFinder: { es: "Buscador de palabras repetidas", en: "Duplicate word finder", pt: "Buscador de palavras repetidas" },
  repeatedPhraseFinder: { es: "Buscador de frases repetidas", en: "Repeated phrase finder", pt: "Buscador de frases repetidas" },
  textDiffChecker: { es: "Comparador de texto", en: "Text diff checker", pt: "Comparador de texto" },
  removeDuplicateLines: { es: "Eliminar líneas duplicadas", en: "Remove duplicate lines", pt: "Remover linhas duplicadas" },
  sortLines: { es: "Ordenar líneas", en: "Sort lines", pt: "Ordenar linhas" },
  stripHtmlTags: { es: "Eliminar etiquetas HTML", en: "Strip HTML tags", pt: "Remover tags HTML" },
  textRedactor: { es: "Redactor de texto", en: "Text redactor", pt: "Redator de texto" },
  fancyTextToPlain: { es: "Texto elegante a texto normal", en: "Fancy text to plain text", pt: "Texto estiloso para texto normal" },
  profitMarginCalculator: { es: "Calculadora de margen de beneficio", en: "Profit margin calculator", pt: "Calculadora de margem de lucro" },
  markupCalculator: { es: "Calculadora de markup", en: "Markup calculator", pt: "Calculadora de markup" },
  breakEvenCalculator: { es: "Calculadora de punto de equilibrio", en: "Break-even calculator", pt: "Calculadora de ponto de equilíbrio" },
  roiCalculator: { es: "Calculadora de ROI", en: "ROI calculator", pt: "Calculadora de ROI" },
  commissionCalculator: { es: "Calculadora de comisión", en: "Commission calculator", pt: "Calculadora de comissão" },
  salesTaxCalculator: { es: "Calculadora de IVA e impuestos", en: "Sales tax calculator", pt: "Calculadora de IVA e impostos" },
  simpleInterestCalculator: { es: "Calculadora de interés simple", en: "Simple interest calculator", pt: "Calculadora de juros simples" },
  barcodeGenerator: { es: "Generador de códigos de barras", en: "Barcode generator", pt: "Gerador de código de barras" },
  captionFormatter: { es: "Formateador de captions", en: "Caption formatter", pt: "Formatador de legendas" },
  extractPhoneNumbers: { es: "Extractor de números de teléfono", en: "Phone number extractor", pt: "Extrator de números de telefone" },
  removeEmptyLines: { es: "Eliminar líneas vacías", en: "Remove empty lines", pt: "Remover linhas vazias" },
  removeExtraSpaces: { es: "Eliminar espacios extra", en: "Remove extra spaces", pt: "Remover espaços extras" },
  shuffleLines: { es: "Mezclar líneas", en: "Shuffle lines", pt: "Misturar linhas" },
  smartQuotesConverter: { es: "Comillas tipográficas a rectas", en: "Smart quotes to straight", pt: "Aspas tipográficas para retas" },
  extractNumbers: { es: "Extractor de números", en: "Extract numbers", pt: "Extrator de números" },
  invoiceGenerator: { es: "Generador de facturas", en: "Invoice generator", pt: "Gerador de faturas" },
  priceQuoteGenerator: { es: "Generador de cotizaciones", en: "Price quote generator", pt: "Gerador de orçamentos" },
  savingsGoalCalculator: { es: "Calculadora de meta de ahorro", en: "Savings goal calculator", pt: "Calculadora de meta de poupança" },
  fractionCalculator: { es: "Calculadora de fracciones", en: "Fraction calculator", pt: "Calculadora de frações" },
  quadraticEquationSolver: { es: "Resolvedor de ecuaciones cuadráticas", en: "Quadratic equation solver", pt: "Resolvedor de equações de 2º grau" },
  gcdLcmCalculator: { es: "Calculadora de MCD y MCM", en: "GCD & LCM calculator", pt: "Calculadora de MDC e MMC" },
  countdownTimer: { es: "Temporizador de cuenta regresiva", en: "Countdown timer", pt: "Temporizador de contagem regressiva" },
  stopwatch: { es: "Cronómetro", en: "Stopwatch", pt: "Cronômetro" },
  timeZoneConverter: { es: "Convertidor de zonas horarias", en: "Time zone converter", pt: "Conversor de fusos horários" },
  ean13BarcodeGenerator: { es: "Generador de código de barras EAN-13", en: "EAN-13 barcode generator", pt: "Gerador de código de barras EAN-13" },
  primeNumberChecker: { es: "Comprobador de números primos", en: "Prime number checker", pt: "Verificador de números primos" },
  logarithmCalculator: { es: "Calculadora de logaritmos", en: "Logarithm calculator", pt: "Calculadora de logaritmos" },
  exponentRootCalculator: { es: "Calculadora de potencias y raíces", en: "Exponent & root calculator", pt: "Calculadora de potências e raízes" },
  romanNumeralConverter: { es: "Convertidor de números romanos", en: "Roman numeral converter", pt: "Conversor de números romanos" },
  numberToWords: { es: "Número a letras", en: "Number to words", pt: "Número por extenso" },
  timeCalculator: { es: "Calculadora de tiempo", en: "Time calculator", pt: "Calculadora de tempo" },
  expenseReportGenerator: { es: "Generador de informe de gastos", en: "Expense report generator", pt: "Gerador de relatório de despesas" },
  revenueCalculator: { es: "Calculadora de ingresos", en: "Revenue calculator", pt: "Calculadora de receita" },
  colorConverter: { es: "Convertidor de colores", en: "Color converter", pt: "Conversor de cores" },
  dpiPrintSizeCalculator: { es: "Calculadora de DPI y tamaño de impresión", en: "DPI & print size calculator", pt: "Calculadora de DPI e tamanho de impressão" },
  receiptGenerator: { es: "Generador de recibos", en: "Receipt generator", pt: "Gerador de recibos" },
  timesheetInvoiceGenerator: { es: "Factura desde horas trabajadas", en: "Timesheet to invoice", pt: "Fatura a partir de horas" },
  creditNoteGenerator: { es: "Generador de notas de crédito", en: "Credit note generator", pt: "Gerador de notas de crédito" },
  moduloCalculator: { es: "Calculadora de módulo", en: "Modulo calculator", pt: "Calculadora de módulo" },
  cagrCalculator: { es: "Calculadora CAGR", en: "CAGR calculator", pt: "Calculadora CAGR" },
  inflationCalculator: { es: "Calculadora de inflación", en: "Inflation calculator", pt: "Calculadora de inflação" },
  purchaseOrderGenerator: { es: "Generador de órdenes de compra", en: "Purchase order generator", pt: "Gerador de ordens de compra" },
  randomTeamGenerator: { es: "Generador de equipos aleatorios", en: "Random team generator", pt: "Gerador de equipes aleatórias" },
  sleepCycleCalculator: { es: "Calculadora de ciclos de sueño", en: "Sleep cycle calculator", pt: "Calculadora de ciclos de sono" },
  macroCalculator: { es: "Calculadora de macros", en: "Macro calculator", pt: "Calculadora de macros" },
};

const clusterFaqMap: Record<string, Record<SupportedLang, string>> = {
  tiktokTools: { es: "Preguntas frecuentes sobre herramientas TikTok", en: "FAQ about TikTok tools", pt: "Perguntas frequentes sobre ferramentas TikTok" },
  youtubeTools: { es: "Preguntas frecuentes sobre herramientas YouTube", en: "FAQ about YouTube tools", pt: "Perguntas frequentes sobre ferramentas YouTube" },
  instagramTools: { es: "Preguntas frecuentes sobre herramientas Instagram", en: "FAQ about Instagram tools", pt: "Perguntas frequentes sobre ferramentas Instagram" },
  facebookTools: { es: "Preguntas frecuentes sobre herramientas Facebook", en: "FAQ about Facebook tools", pt: "Perguntas frequentes sobre ferramentas Facebook" },
  shortVideoTools: { es: "Preguntas frecuentes sobre videos cortos", en: "FAQ about short videos", pt: "Perguntas frequentes sobre vídeos curtos" },
  socialMediaTools: { es: "Preguntas frecuentes sobre redes sociales", en: "FAQ about social media", pt: "Perguntas frequentes sobre redes sociais" },
  studentsTools: { es: "Preguntas frecuentes sobre herramientas para estudiantes", en: "FAQ about student tools", pt: "Perguntas frequentes sobre ferramentas para estudantes" },
};

export default function ClusterPage({ clusterKey, lang }: Props) {
  const currentLang = normalizeLang(lang);
  const content = getClusterContent(clusterKey, currentLang);
  const routeKey = getClusterRouteKey(clusterKey);
  const toolKeys = getClusterToolKeys(clusterKey);
  const faqTitle = clusterFaqMap[routeKey]?.[currentLang] || "FAQ";

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Clipnexo", item: `https://clipnexo.com/${currentLang}` },
      { "@type": "ListItem", position: 2, name: content.h1, item: `https://clipnexo.com${getLocalizedRoute(routeKey as RouteKey, currentLang)}` },
    ],
  };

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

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
          {content.h1}
        </h1>
        <p
          style={{
            color: "var(--text-primary)",
            margin: "0 auto",
            fontSize: "18px",
            maxWidth: "860px",
            lineHeight: "1.85",
          }}
        >
          {content.intro}
        </p>
      </section>

      <section style={{ marginBottom: "48px" }}>
        <h2
          style={{
            fontSize: "28px",
            fontWeight: 700,
            marginBottom: "24px",
            borderBottom: "2px solid var(--border)",
            paddingBottom: "8px",
          }}
        >
          {content.recommendedTitle}
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "16px",
          }}
        >
          {toolKeys.map((toolKey) => {
            const label =
              toolLabelMap[toolKey]?.[currentLang] ?? toolKey;
            const meta = TOOL_ICON_MAP[toolKey as RouteKey];
            return (
              <Link
                key={toolKey}
                href={getLocalizedRoute(toolKey as RouteKey, currentLang)}
                style={{
                  padding: "16px 20px",
                  backgroundColor: "var(--surface)",
                  borderRadius: "12px",
                  textDecoration: "none",
                  color: "var(--text-primary)",
                  fontWeight: 600,
                  fontSize: "16px",
                  transition: "transform 0.2s, box-shadow 0.2s, border-color 0.2s",
                  border: "1px solid var(--border)",
                }}
                className="tool-card-link"
              >
                {meta && <ToolIconBadge icon={meta.icon} color={meta.color} />}
                {label}
              </Link>
            );
          })}
        </div>
      </section>

      <section style={{ marginBottom: "48px" }}>
        <h2
          style={{
            fontSize: "24px",
            fontWeight: 700,
            marginBottom: "16px",
          }}
        >
          {content.howToTitle}
        </h2>
        <ol
          style={{
            paddingLeft: "20px",
            color: "var(--text-primary)",
            fontSize: "17px",
            lineHeight: "2",
          }}
        >
          {content.howToSteps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </section>

      <section
        style={{
          marginBottom: "48px",
          padding: "32px",
          backgroundColor: "#14143d",
          borderRadius: "16px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "18px",
            fontWeight: 600,
            color: "var(--text-primary)",
            marginBottom: "16px",
          }}
        >
          {currentLang === "es"
            ? "¿Buscas más herramientas?"
            : currentLang === "pt"
            ? "Procurando mais ferramentas?"
            : "Looking for more tools?"}
        </p>
        <Link
          href={getLocalizedRoute("tools", currentLang)}
          style={{
            display: "inline-block",
            padding: "14px 32px",
            background: "var(--accent)",
            color: "var(--text-primary)",
            borderRadius: "12px",
            textDecoration: "none",
            fontWeight: 700,
            fontSize: "16px",
          }}
        >
          {currentLang === "es"
            ? "Ver todas las herramientas"
            : currentLang === "pt"
            ? "Ver todas as ferramentas"
            : "View all tools"}
        </Link>
      </section>

      <section style={{ marginBottom: "32px" }}>
        <h2
          style={{
            fontSize: "24px",
            fontWeight: 700,
            marginBottom: "24px",
          }}
        >
          {faqTitle}
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {content.faq.map((item, i) => (
            <details
              key={i}
              style={{
                background: "var(--surface)",
                padding: "16px 20px",
                borderRadius: "10px",
                border: "1px solid var(--border)",
              }}
            >
              <summary
                style={{
                  fontWeight: 600,
                  cursor: "pointer",
                  color: "var(--text-primary)",
                  fontSize: "16px",
                }}
              >
                {item.q}
              </summary>
              <p style={{ marginTop: "12px", color: "var(--text-primary)", lineHeight: "1.7" }}>
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            .tool-card-link:hover {
              transform: translateY(-2px);
              box-shadow: 0 4px 12px rgba(0,0,0,0.25);
              border-color: var(--accent);
            }
          `,
        }}
      />
    </main>
  );
}
