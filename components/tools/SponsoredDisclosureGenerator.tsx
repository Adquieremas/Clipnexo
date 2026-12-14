"use client";

import { useMemo, useState } from "react";
import CopyButton from "./CopyButton";
import type { SupportedLang } from "@/lib/routes";

type Props = {
  lang: SupportedLang;
};

type RelationType = "paid" | "gifted" | "affiliate";

const strings = {
  es: {
    typeLabel: "Tipo de relación con la marca",
    typePaid: "Me pagaron por el contenido",
    typeGifted: "Recibí el producto de regalo",
    typeAffiliate: "Uso enlaces de afiliado",
    brandLabel: "Nombre de la marca (opcional)",
    brandPlaceholder: "Ejemplo: Nombre de la marca",
    shortTagLabel: "Etiqueta corta",
    fullTextLabel: "Texto completo de divulgación",
    copy: "Copiar",
    copied: "Copiado",
    previewLabel: "Vista previa",
  },
  en: {
    typeLabel: "Type of relationship with the brand",
    typePaid: "I was paid for the content",
    typeGifted: "I received the product as a gift",
    typeAffiliate: "I use affiliate links",
    brandLabel: "Brand name (optional)",
    brandPlaceholder: "Example: Brand name",
    shortTagLabel: "Short tag",
    fullTextLabel: "Full disclosure text",
    copy: "Copy",
    copied: "Copied",
    previewLabel: "Preview",
  },
  pt: {
    typeLabel: "Tipo de relação com a marca",
    typePaid: "Fui pago(a) pelo conteúdo",
    typeGifted: "Recebi o produto de brinde",
    typeAffiliate: "Uso links de afiliado",
    brandLabel: "Nome da marca (opcional)",
    brandPlaceholder: "Exemplo: Nome da marca",
    shortTagLabel: "Etiqueta curta",
    fullTextLabel: "Texto completo de divulgação",
    copy: "Copiar",
    copied: "Copiado",
    previewLabel: "Visualização",
  },
} as const;

function buildContent(type: RelationType, brand: string, lang: SupportedLang): { shortTag: string; fullText: string } {
  const b = brand.trim();

  if (lang === "en") {
    if (type === "paid") {
      return {
        shortTag: "Paid partnership · #ad",
        fullText: b
          ? `This content is a paid partnership with ${b}. All opinions expressed are my own.`
          : "This content is paid advertising. All opinions expressed are my own.",
      };
    }
    if (type === "gifted") {
      return {
        shortTag: "Gifted product · #gifted",
        fullText: b
          ? `I received this product as a gift from ${b}. All opinions expressed are my own.`
          : "I received this product as a gift. All opinions expressed are my own.",
      };
    }
    return {
      shortTag: "Affiliate link · #affiliate",
      fullText: "This content includes affiliate links. If you make a purchase through them, I may earn a commission at no extra cost to you.",
    };
  }

  if (lang === "pt") {
    if (type === "paid") {
      return {
        shortTag: "Parceria paga · #publi",
        fullText: b
          ? `Este conteúdo é uma parceria paga com ${b}. Todas as opiniões expressas são minhas.`
          : "Este conteúdo é publicidade paga. Todas as opiniões expressas são minhas.",
      };
    }
    if (type === "gifted") {
      return {
        shortTag: "Produto de brinde · #presente",
        fullText: b
          ? `Recebi este produto de brinde de ${b}. Todas as opiniões expressas são minhas.`
          : "Recebi este produto de brinde. Todas as opiniões expressas são minhas.",
      };
    }
    return {
      shortTag: "Link de afiliado · #afiliado",
      fullText: "Este conteúdo inclui links de afiliado. Se você comprar através deles, posso receber uma comissão sem custo adicional para você.",
    };
  }

  if (type === "paid") {
    return {
      shortTag: "Publicidad pagada · #publicidad",
      fullText: b
        ? `Este contenido es una colaboración pagada con ${b}. Todas las opiniones expresadas son mías.`
        : "Este contenido es publicidad pagada. Todas las opiniones expresadas son mías.",
    };
  }
  if (type === "gifted") {
    return {
      shortTag: "Producto de regalo · #regalo",
      fullText: b
        ? `Recibí este producto de regalo por parte de ${b}. Todas las opiniones expresadas son mías.`
        : "Recibí este producto de regalo. Todas las opiniones expresadas son mías.",
    };
  }
  return {
    shortTag: "Enlace de afiliado · #afiliado",
    fullText: "Este contenido incluye enlaces de afiliado. Si compras a través de ellos, podría recibir una comisión sin costo adicional para ti.",
  };
}

export default function SponsoredDisclosureGenerator({ lang }: Props) {
  const t = strings[lang];
  const [type, setType] = useState<RelationType>("paid");
  const [brand, setBrand] = useState("");

  const { shortTag, fullText } = useMemo(() => buildContent(type, brand, lang), [type, brand, lang]);

  return (
    <div className="tool-card tool-card-split">
      <div className="tool-form-col">
        <div className="tool-grid">
          <label className="tool-field">
            <span>{t.typeLabel}</span>
            <select value={type} onChange={(e) => setType(e.target.value as RelationType)}>
              <option value="paid">{t.typePaid}</option>
              <option value="gifted">{t.typeGifted}</option>
              <option value="affiliate">{t.typeAffiliate}</option>
            </select>
          </label>

          {type !== "affiliate" && (
            <label className="tool-field">
              <span>{t.brandLabel}</span>
              <input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder={t.brandPlaceholder} />
            </label>
          )}
        </div>
      </div>

      <div className="tool-preview-col">
        <div className="tool-preview-label">
          <span>{t.previewLabel}</span>
        </div>
        <div className="tool-combined-results">
          <section>
            <div className="flex justify-between items-center mb-2">
              <h3 className="m-0 text-xl font-bold text-gray-800">{t.shortTagLabel}</h3>
              <CopyButton text={shortTag} label={t.copy} copiedLabel={t.copied} />
            </div>
            <p
              style={{
                margin: 0,
                padding: "12px 16px",
                borderRadius: "8px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                fontSize: "15px",
              }}
            >
              {shortTag}
            </p>
          </section>

          <section>
            <div className="flex justify-between items-center mb-2">
              <h3 className="m-0 text-xl font-bold text-gray-800">{t.fullTextLabel}</h3>
              <CopyButton text={fullText} label={t.copy} copiedLabel={t.copied} />
            </div>
            <p
              style={{
                margin: 0,
                padding: "14px 16px",
                borderRadius: "8px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                fontSize: "15px",
                lineHeight: 1.5,
              }}
            >
              {fullText}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
