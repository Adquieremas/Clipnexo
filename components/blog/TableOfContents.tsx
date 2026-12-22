"use client";

import { useEffect, useState } from "react";
import { normalizeLang } from "@/lib/routes";
import type { BlogPostSection } from "@/lib/blog-content";

function slugifyHeading(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

type Item = { level: "h2" | "h3"; text: string; id: string };

const COLLAPSE_AT = 6;

export default function TableOfContents({
  sections,
  lang,
  readingTime,
}: {
  sections: BlogPostSection[];
  lang: string;
  readingTime: number;
}) {
  const items: Item[] = sections
    .filter((s): s is Extract<BlogPostSection, { type: "h2" | "h3" }> => s.type === "h2" || s.type === "h3")
    .map((s) => ({ level: s.type, text: s.text, id: slugifyHeading(s.text) }));

  const h2Count = items.filter((i) => i.level === "h2").length;

  const [expanded, setExpanded] = useState(false);
  const [activeId, setActiveId] = useState("");

  const itemIds = items.map((i) => i.id).join("|");

  useEffect(() => {
    const elements = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const ACTIVATION_LINE = 110;
    let ticking = false;

    const update = () => {
      ticking = false;
      let current = elements[0].id;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= ACTIVATION_LINE) {
          current = el.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemIds]);

  if (h2Count < 2) return null;

  const title: Record<string, string> = {
    es: "Contenido",
    en: "Contents",
    pt: "Conteúdo",
  };
  const readingLabel: Record<string, string> = {
    es: `${readingTime} min de lectura`,
    en: `${readingTime} min read`,
    pt: `${readingTime} min de leitura`,
  };
  const moreLabel: Record<string, string> = { es: "Ver más", en: "Show more", pt: "Ver mais" };
  const lessLabel: Record<string, string> = { es: "Ver menos", en: "Show less", pt: "Ver menos" };
  const currentLang = normalizeLang(lang);

  const visibleItems = expanded || items.length <= COLLAPSE_AT ? items : items.slice(0, COLLAPSE_AT);

  return (
    <nav className="blog-toc" aria-label={title[currentLang] || title.es}>
      <div className="blog-toc-inner">
        <div className="blog-toc-header">
          <span className="blog-toc-title">{title[currentLang] || title.es}</span>
          <span className="blog-toc-reading">{readingLabel[currentLang] || readingLabel.es}</span>
        </div>
        <ol>
          {visibleItems.map((item) => (
            <li key={item.id} className={item.level === "h3" ? "blog-toc-sub" : undefined}>
              <a href={`#${item.id}`} className={activeId === item.id ? "blog-toc-active" : undefined}>
                {item.text}
              </a>
            </li>
          ))}
        </ol>
        {items.length > COLLAPSE_AT && (
          <button type="button" className="blog-toc-toggle" onClick={() => setExpanded((v) => !v)}>
            {expanded ? lessLabel[currentLang] || lessLabel.es : moreLabel[currentLang] || moreLabel.es}
          </button>
        )}
      </div>
    </nav>
  );
}
