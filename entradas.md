# Guía interna: entradas de blog de marcas afiliadas

Checklist y estructura a seguir cada vez que se redacte una nueva entrada de blog sobre una marca/herramienta afiliada (PartnerStack o Impact.com). No es contenido público del sitio: es una guía de trabajo.

## 1. Alcance y selección de marca

- Solo marcas relacionadas con la temática de Clipnexo: herramientas para creadores de contenido, editores de video, apps para redes sociales (TikTok, YouTube, Instagram, etc.).
- Solo campañas con estado **Activo** en PartnerStack/Impact.com (nunca "Expired").
- El link de afiliado de la marca se obtiene directo del campo `TrackingLink` (Impact.com) o `link.url` (PartnerStack), sin generarlo manualmente.

## 2. Credenciales (nunca exponerlas)

- Las API keys viven en `.env.example`, cubierto por `.gitignore` (`.env*`). Nunca se imprimen en chat/logs ni se commitean.
- PartnerStack (cuenta de afiliado/partner): `Authorization: Bearer {API_KEY}` contra `https://api.partnerstack.com/api/v2/...`.
- Impact.com (Media Partner): Basic Auth `AccountSID:AuthToken` contra `https://api.impact.com/Mediapartners/{AccountSID}/...`.

## 3. Investigación obligatoria antes de redactar

- Nunca inventar funciones, precios o cifras. Antes de escribir, revisar en fuentes oficiales: homepage, página de precios, página de features/tools de la marca.
- Capturar datos concretos y verificables (nombres de funciones, cifras, límites de plan) para usarlos en secciones H2 adicionales, no solo para "rellenar" texto.
- Si una página no carga o no confirma un dato, no afirmarlo como hecho; omitirlo o matizarlo ("el precio exacto depende del país", etc.).

## 4. Longitud del cuerpo

- El cuerpo del artículo (suma de texto en bloques `p`/`h2`/`h3`, sin contar title/description/excerpt/FAQ) debe tener entre **1800 y 2300 PALABRAS** (no caracteres), en cada idioma (ES/EN/PT) por separado.
- Esto exige investigar a fondo cada marca (features completas, comparativas, casos de uso por tipo de usuario, tutoriales, integraciones, pros/contras) para tener suficiente contenido real con el que llenar ese tamaño. Nunca rellenar con texto vacío o repetitivo solo para alcanzar el conteo.
- Con ese tamaño, una sola entrada necesita bastantes más H2/H3 de los que bastaban antes (ver plantilla ampliada en la sección 5).

## 5. Estructura de contenido (orden típico de `sections`, para 1800-2300 palabras)

Con un cuerpo de este tamaño, cada H2 necesita 1-3 párrafos propios (no uno solo). Plantilla ampliada:

1. `p` — introducción/gancho (contexto del problema que resuelve, sin vender la marca todavía).
2. `h2` "¿Qué es [Marca]?" + 2 `p` — qué es, quién la hizo/desde cuándo si es relevante, en qué categoría compite.
3. `image` — captura hero de la marca (hosteada en R2).
4. `h2` "Funciones principales de [Marca]" + 2-3 `p` — desglose real de funciones (editor, IA, plantillas, colaboración, etc.), con nombres concretos de features investigadas. El último párrafo de este bloque es el "párrafo 3": justo después va el CTA.
5. `cta-blog` — único link externo permitido en toda la entrada: el link de afiliado de la marca.
6. `h2` "Funciones destacadas de [Marca]" (o 2 H2 separados si hay suficiente material) + 2-3 `p` — funciones diferenciales investigadas en fuentes oficiales (IA avanzada, integraciones, automatizaciones), cifras concretas.
7. `h2` "Cómo empezar con [Marca]" + `p` o `ol` — pasos generales de onboarding (crear cuenta, importar material, primer proyecto), sin inventar detalles de UI que no se verificaron.
8. `h2` "Precios de [Marca]" + 2 `p` — todos los planes con qué incluye cada uno, matices de facturación anual vs. mensual, qué pasa si se agota el plan gratuito.
9. `image` — captura de precios (si la marca los publica).
10. `h2` "Ventajas y desventajas de [Marca]" + `ul`/`ul` o 2 `p` — pros y contras honestos (E-E-A-T: no todo es perfecto).
11. `h2` "¿Para quién es [Marca]?" + `p` — y opcionalmente una frase sobre para quién NO es ideal.
12. `cta-tools` — enlazado interno a 2-3 herramientas o clusters propios de Clipnexo relacionados.
13. `h2` "Conclusión" + `p`.
14. `faqTitle` + `faq` — 4-6 preguntas frecuentes relevantes (más que antes, ayuda a GEO/featured snippets).

No todas las entradas necesitan los 14 puntos exactos: usar los que la investigación realmente respalde, pero el total debe sumar 1800-2300 palabras de contenido sustantivo.

## 6. Reglas de enlaces

- **Un solo enlace externo en toda la entrada**: el link de afiliado de la marca, con `rel="sponsored noopener noreferrer"` y `target="_blank"` (manejado automáticamente por el tipo `cta-blog`).
- Todo enlace adicional debe ser interno: a herramientas de Clipnexo (`cta-tools` con `routeKey`) o a otras entradas del blog (`relatedPostKeys`).

## 7. Metadatos SEO por idioma

- `title`/`h1`: menor a 60 caracteres.
- `description`: menor a 160 caracteres.
- `slugs` por idioma (es/en/pt), sin cambiar slugs existentes de otras entradas.
- `tags`, `category`, `readingTime`, `publishedAt`/`updatedAt`.

## 8. Imágenes

### Capturas de la marca (R2)
1. Tomar captura del sitio (hero) y de precios (si existen) en el navegador.
2. Recortar con `sips` si hace falta.
3. Comprimir a WebP con `cwebp -q 80` (bajar calidad si supera 50 KB), objetivo: **menos de 50 KB por imagen**.
4. Subir a R2 con `--remote` (ojo: sin esa flag, wrangler sube al bucket local simulado) y con `--cache-control` largo (son archivos inmutables por nombre, nunca se sobrescriben con el mismo nombre):
   ```
   npx wrangler r2 object put clipnexo/blog/marcas/{marca}/01-interfaz.webp --file ruta.webp --content-type image/webp --cache-control "public, max-age=31536000, immutable" --remote
   ```
5. Verificar que es pública y que trae el header de caché: `curl -I https://media.clipnexo.com/blog/marcas/{marca}/01-interfaz.webp` → HTTP 200 y `cache-control: public, max-age=31536000, immutable`.
6. Carpeta ordenada por marca: `blog/marcas/{marca}/01-....webp`, `02-....webp`, etc.

### Miniatura/portada (local, NO va a R2)
- Archivo SVG en `public/blog/{slug}.svg`, mismo estilo visual que las ya creadas (fondo oscuro con gradiente, viewBox `0 0 1200 630`).
- **No genérica ni "con cara de IA"**: usar un motivo gráfico distinto y creativo por marca (ej. marco de play para editores de video, tijeras para CapCut, texto-a-forma de onda para Descript), no solo círculos decorativos.
- Debe incluir texto grande (nombre de la marca) + subtítulo descriptivo.
- Debe incluir la marca **"CLIPNEXO"** como marca de agua visible (logo simplificado + texto "CLIPNEXO" + "clipnexo.com") en una esquina, para evitar que la imagen se reutilice sin atribución.

## 9. Verificación antes de reportar como lista

1. `npx tsc --noEmit` — debe salir limpio.
2. Revisar renderizado en el navegador (dev server) en ES y EN: header, imagen de portada, TOC, imágenes inline, CTA de afiliado (href y `rel` correctos), bloque de herramientas internas.
3. `pnpm build` completo — debe terminar con `✓ Compiled successfully`, sin errores.
4. Confirmar que la entrada aparece en `/sitemap-blog.xml` con sus 3 idiomas y hreflang.

## 10. Palabras clave de cola larga (long-tail)

- Antes de redactar, definir 1-2 keywords de cola larga por idioma que reflejen intención real de búsqueda (ej. "editor de video con IA para TikTok gratis", "cómo editar un podcast sin línea de tiempo"), no solo el nombre de la marca a secas.
- Usar esa keyword de forma natural en: `title`, `h1`, `description`, el primer párrafo y al menos un `h2`.
- Evitar keyword stuffing: debe leerse natural, pensado para una persona, no para el buscador.

## 11. SEO + GEO (que Google y los motores de IA puedan citarnos)

- **SEO clásico**: title <60 car., description <160 car., un solo H1, jerarquía H2/H3 clara, slugs descriptivos, enlazado interno, imágenes con `alt` descriptivo, sitemap/hreflang (ya automatizado).
- **GEO (Generative/AI Engine Optimization)**: escribir de forma que un motor de IA (Google AI Overviews, ChatGPT, Perplexity, etc.) pueda extraer y citar la respuesta fácilmente:
  - Responder la pregunta principal de forma directa y autocontenida en las primeras 2-3 líneas de cada sección (no enterrar la respuesta al final del párrafo).
  - Usar definiciones claras tipo "[Marca] es un/una [categoría] que [qué hace]" al inicio del "¿Qué es...?".
  - Mantener el bloque de FAQ (`faq`) con preguntas tal como las escribiría un usuario real y respuestas cortas y completas en sí mismas (sin depender del resto del artículo para tener sentido).
  - Preferir datos concretos y verificables (cifras, nombres de funciones, precios) sobre adjetivos vacíos — los motores de IA citan hechos, no opiniones genéricas.

## 12. E-E-A-T: el lector primero, la afiliación es un bonus

- El objetivo del artículo es que la persona lo lea y se informe de verdad sobre la herramienta; la conversión al link de afiliado es una consecuencia posible, no el objetivo del texto.
- Mostrar experiencia real: describir funciones y precios con precisión (de la investigación en fuentes oficiales), mencionar matices honestos (ej. "el precio varía según el país", límites de los planes), no solo vender.
- Mantener la autoría visible (ya existente: autor con bio, sitio web y LinkedIn) como señal de autoridad/confianza.
- No exagerar ni prometer resultados; describir qué hace la herramienta y para quién es, dejando que el lector decida.

## 13. Reglas críticas (no negociables)

- **Nunca** commitear ni hacer push sin que el usuario lo pida explícitamente. Todo el trabajo queda en local hasta validación.
- **Nunca** exponer valores de `.env.example` en chat, logs o código versionado.
- **Nunca** agregar enlaces externos que no sean el link de afiliado de la marca en su propia entrada.
- No romper rutas, sitemap, robots, canonical, hreflang, llms.txt existentes (ver `AGENTS.md`).
