"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  useState,
  useEffect,
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import {
  getLocalizedRoute,
  getRouteKeyFromPath,
  normalizeLang,
  type SupportedLang,
  type RouteKey,
} from "@/lib/routes";
import { getBlogPostBySlug, getBlogUrl } from "@/lib/blog-content";
import { navigation } from "@/lib/navigation";
import { getCategoryName, type SoundCategory } from "@/lib/sounds-db";

type NavbarProps = {
  lang: string;
  soundCategories?: SoundCategory[];
};

type DesktopDropdownKey = "resources" | "sounds" | "language";

function getBlogSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/(es|en|pt)\/blog\/(.+)$/);
  return match ? match[2] : null;
}

export default function Navbar({ lang, soundCategories = [] }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DesktopDropdownKey | null>(null);
  const [accordions, setAccordions] = useState<Record<string, boolean>>({});
  const desktopNavRef = useRef<HTMLElement>(null);
  const dropdownButtonRefs = useRef<Partial<Record<DesktopDropdownKey, HTMLButtonElement>>>({});
  const dropdownCloseTimerRef = useRef<number | null>(null);
  const pathname = usePathname();

  const currentLang = normalizeLang(lang);
  const currentRouteKey = getRouteKeyFromPath(pathname || "") || "home";

  const nav = navigation[currentLang] || navigation.es;

  const toolsHref = getLocalizedRoute("tools", currentLang);
  const blogHref = `/${currentLang}/blog`;
  const soundsHref = getLocalizedRoute("soundsLibrary", currentLang);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    setAccordions({});
  };

  const toggleAccordion = (key: string) => {
    setAccordions((prev) => (prev[key] ? {} : { [key]: true }));
  };

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMobile();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const cancelDropdownClose = () => {
    if (dropdownCloseTimerRef.current !== null) {
      window.clearTimeout(dropdownCloseTimerRef.current);
      dropdownCloseTimerRef.current = null;
    }
  };

  const openDesktopDropdown = (key: DesktopDropdownKey) => {
    cancelDropdownClose();
    setOpenDropdown(key);
  };

  const closeDesktopDropdown = () => {
    cancelDropdownClose();
    setOpenDropdown(null);
  };

  const scheduleDropdownClose = () => {
    cancelDropdownClose();
    dropdownCloseTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
      dropdownCloseTimerRef.current = null;
    }, 200);
  };

  useEffect(() => {
    return () => {
      if (dropdownCloseTimerRef.current !== null) {
        window.clearTimeout(dropdownCloseTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!openDropdown) return;

    const handlePointerDown = (event: PointerEvent) => {
      const activeDropdown = desktopNavRef.current?.querySelector<HTMLElement>(
        `[data-dropdown="${openDropdown}"]`
      );
      if (!activeDropdown?.contains(event.target as Node)) {
        if (dropdownCloseTimerRef.current !== null) {
          window.clearTimeout(dropdownCloseTimerRef.current);
          dropdownCloseTimerRef.current = null;
        }
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const activeKey = openDropdown;
        if (dropdownCloseTimerRef.current !== null) {
          window.clearTimeout(dropdownCloseTimerRef.current);
          dropdownCloseTimerRef.current = null;
        }
        setOpenDropdown(null);
        dropdownButtonRefs.current[activeKey]?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openDropdown]);

  const focusDropdownItem = (
    key: DesktopDropdownKey,
    position: "first" | "last"
  ) => {
    window.setTimeout(() => {
      const dropdown = desktopNavRef.current?.querySelector<HTMLElement>(
        `[data-dropdown="${key}"]`
      );
      const items = dropdown?.querySelectorAll<HTMLElement>('[role="menuitem"]');
      if (!items?.length) return;
      items[position === "first" ? 0 : items.length - 1]?.focus();
    }, 0);
  };

  const handleDropdownButtonKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    key: DesktopDropdownKey
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openDesktopDropdown(key);
      focusDropdownItem(key, "first");
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      openDesktopDropdown(key);
      focusDropdownItem(key, event.key === "ArrowDown" ? "first" : "last");
    }
  };

  const handleDropdownMenuKeyDown = (
    event: ReactKeyboardEvent<HTMLDivElement>,
    key: DesktopDropdownKey
  ) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;

    const dropdown = desktopNavRef.current?.querySelector<HTMLElement>(
      `[data-dropdown="${key}"]`
    );
    const items = Array.from(
      dropdown?.querySelectorAll<HTMLElement>('[role="menuitem"]') || []
    );
    if (!items.length) return;

    event.preventDefault();
    const currentIndex = items.indexOf(document.activeElement as HTMLElement);
    const nextIndex =
      event.key === "Home"
        ? 0
        : event.key === "End"
        ? items.length - 1
        : event.key === "ArrowDown"
        ? (currentIndex + 1 + items.length) % items.length
        : (currentIndex - 1 + items.length) % items.length;

    items[nextIndex]?.focus();
  };

  const handleLangChange = (value: string) => {
    const nextLang = normalizeLang(value) as SupportedLang;

    const blogSlug = getBlogSlugFromPath(pathname || "");
    if (blogSlug) {
      const currentPost = getBlogPostBySlug(blogSlug, currentLang);
      if (currentPost) {
        window.location.assign(getBlogUrl(currentPost, nextLang));
        return;
      }
    }

    window.location.assign(getLocalizedRoute(currentRouteKey, nextLang));
  };

  const handleLanguageSelect = (value: SupportedLang) => {
    closeDesktopDropdown();
    if (value === currentLang) return;
    handleLangChange(value);
  };

  const resolveHref = (routeKey: RouteKey) =>
    getLocalizedRoute(routeKey, currentLang);

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link href={resolveHref("home")} className="logo">
          <Image
            src="/clipnexo-logo.webp"
            alt="Clipnexo"
            width={332}
            height={80}
            priority
            className="logo-img"
          />
        </Link>

        <nav ref={desktopNavRef} className="nav-desktop" aria-label="Main navigation">
          <Link href={toolsHref} className="nav-link">
            {nav.tools.label}
          </Link>

          <div
            data-dropdown="resources"
            className={`nav-dropdown${openDropdown === "resources" ? " nav-dropdown-open" : ""}`}
            onMouseEnter={() => openDesktopDropdown("resources")}
            onMouseLeave={scheduleDropdownClose}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                scheduleDropdownClose();
              }
            }}
          >
            <button
              ref={(node) => {
                dropdownButtonRefs.current.resources = node || undefined;
              }}
              type="button"
              className="nav-btn"
              aria-haspopup="menu"
              aria-expanded={openDropdown === "resources"}
              aria-controls="nav-resources-menu"
              onClick={() => openDesktopDropdown("resources")}
              onKeyDown={(event) => handleDropdownButtonKeyDown(event, "resources")}
            >
              {nav.resources.label}
              <svg className="nav-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M3 5L6 8L9 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div
              id="nav-resources-menu"
              className="nav-dropdown-menu"
              role="menu"
              aria-label={nav.resources.label}
              onMouseEnter={cancelDropdownClose}
              onKeyDown={(event) => handleDropdownMenuKeyDown(event, "resources")}
            >
              {nav.resources.links.map((link) => (
                <Link
                  key={link.label}
                  href={resolveHref(link.routeKey)}
                  className="nav-dropdown-link"
                  role="menuitem"
                  onClick={closeDesktopDropdown}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div
            data-dropdown="sounds"
            className={`nav-dropdown${openDropdown === "sounds" ? " nav-dropdown-open" : ""}`}
            onMouseEnter={() => openDesktopDropdown("sounds")}
            onMouseLeave={scheduleDropdownClose}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                scheduleDropdownClose();
              }
            }}
          >
            <button
              ref={(node) => {
                dropdownButtonRefs.current.sounds = node || undefined;
              }}
              type="button"
              className="nav-btn"
              aria-haspopup="menu"
              aria-expanded={openDropdown === "sounds"}
              aria-controls="nav-sounds-menu"
              onClick={() => openDesktopDropdown("sounds")}
              onKeyDown={(event) => handleDropdownButtonKeyDown(event, "sounds")}
            >
              <span className="nav-link-highlight">{nav.sounds}</span>
              <svg className="nav-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M3 5L6 8L9 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div
              id="nav-sounds-menu"
              className="nav-dropdown-menu"
              role="menu"
              aria-label={nav.sounds}
              onMouseEnter={cancelDropdownClose}
              onKeyDown={(event) => handleDropdownMenuKeyDown(event, "sounds")}
            >
              <Link
                href={soundsHref}
                className="nav-dropdown-link"
                role="menuitem"
                onClick={closeDesktopDropdown}
              >
                {nav.soundsAll}
              </Link>
              {soundCategories.map((category) => (
                <Link
                  key={category.id}
                  href={`${soundsHref}?categoria=${category.id}`}
                  className="nav-dropdown-link"
                  role="menuitem"
                  onClick={closeDesktopDropdown}
                >
                  {getCategoryName(category, currentLang)}
                </Link>
              ))}
            </div>
          </div>

          <Link href={blogHref} className="nav-link">
            {nav.blog}
          </Link>

          <div
            data-dropdown="language"
            className={`language-selector${openDropdown === "language" ? " language-selector-open" : ""}`}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                scheduleDropdownClose();
              }
            }}
          >
            <button
              ref={(node) => {
                dropdownButtonRefs.current.language = node || undefined;
              }}
              type="button"
              className="language-trigger"
              aria-label={nav.language}
              aria-haspopup="menu"
              aria-expanded={openDropdown === "language"}
              aria-controls="nav-language-menu"
              onClick={() => {
                if (openDropdown === "language") {
                  closeDesktopDropdown();
                } else {
                  openDesktopDropdown("language");
                }
              }}
              onKeyDown={(event) => handleDropdownButtonKeyDown(event, "language")}
            >
              <span>{currentLang.toUpperCase()}</span>
              <svg className="language-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M3 5L6 8L9 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div
              id="nav-language-menu"
              className="language-menu"
              role="menu"
              aria-label={nav.language}
              onKeyDown={(event) => handleDropdownMenuKeyDown(event, "language")}
            >
              {(["es", "en", "pt"] as SupportedLang[]).map((language) => {
                const isActive = language === currentLang;
                return (
                  <button
                    key={language}
                    type="button"
                    className={`language-option${isActive ? " language-option-active" : ""}`}
                    role="menuitem"
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => handleLanguageSelect(language)}
                  >
                    <span>{language.toUpperCase()}</span>
                    <span className="language-check" aria-hidden="true">✓</span>
                  </button>
                );
              })}
            </div>
          </div>

          <Link href={toolsHref} className="nav-cta">
            {nav.cta}
          </Link>
        </nav>

        <button
          type="button"
          className="mobile-toggle"
          aria-label="Abrir menú"
          aria-expanded={mobileOpen}
          aria-controls="mobile-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            {mobileOpen ? (
              <path d="M8 8L20 20M20 8L8 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M5 8H23M5 14H23M5 20H23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      <button
        type="button"
        className={`mobile-drawer-overlay${mobileOpen ? " mobile-drawer-overlay-open" : ""}`}
        onClick={closeMobile}
        aria-hidden={!mobileOpen}
        tabIndex={mobileOpen ? 0 : -1}
        aria-label={nav.mobileClose}
      />

      <aside
        id="mobile-drawer"
        className={`mobile-drawer${mobileOpen ? " mobile-drawer-open" : ""}`}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        <div className="mobile-drawer-inner">
          <div className="mobile-drawer-header">
            <span className="mobile-drawer-logo">
              <Image
                src="/clipnexo-logo.webp"
                alt="Clipnexo"
                width={332}
                height={80}
                className="mobile-logo-img"
              />
            </span>
            <button
              type="button"
              className="mobile-drawer-close"
              aria-label={nav.mobileClose}
              onClick={closeMobile}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <nav className="mobile-drawer-body">
            <Link href={toolsHref} className="mobile-direct-link" onClick={closeMobile}>
              {nav.tools.label}
            </Link>

            <div className="mobile-accordion">
              <button
                type="button"
                className="mobile-accordion-btn"
                onClick={() => toggleAccordion("resources")}
                aria-expanded={accordions.resources || false}
                aria-controls="mobile-resources-menu"
              >
                <span className="mobile-accordion-btn-label">{nav.resources.label}</span>
                <svg
                  className={`mobile-accordion-chevron${accordions.resources ? " open" : ""}`}
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              {accordions.resources && (
                <div id="mobile-resources-menu" className="mobile-accordion-content">
                  {nav.mobileHighlightedResources.map((link) => (
                    <Link
                      key={link.label}
                      href={resolveHref(link.routeKey)}
                      className="mobile-link"
                      onClick={closeMobile}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="mobile-accordion">
              <button
                type="button"
                className="mobile-accordion-btn"
                onClick={() => toggleAccordion("sounds")}
                aria-expanded={accordions.sounds || false}
                aria-controls="mobile-sounds-menu"
              >
                <span className="mobile-accordion-btn-label mobile-direct-link-highlight">{nav.sounds}</span>
                <svg
                  className={`mobile-accordion-chevron${accordions.sounds ? " open" : ""}`}
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              {accordions.sounds && (
                <div id="mobile-sounds-menu" className="mobile-accordion-content">
                  <Link href={soundsHref} className="mobile-link" onClick={closeMobile}>
                    {nav.soundsAll}
                  </Link>
                  {soundCategories.map((category) => (
                    <Link
                      key={category.id}
                      href={`${soundsHref}?categoria=${category.id}`}
                      className="mobile-link"
                      onClick={closeMobile}
                    >
                      {getCategoryName(category, currentLang)}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href={blogHref} className="mobile-direct-link" onClick={closeMobile}>
              {nav.blog}
            </Link>

            <div className="mobile-lang">
              <span className="mobile-lang-label">{nav.language}</span>
              <div className="mobile-language-options" role="group" aria-label={nav.language}>
                {(["es", "en", "pt"] as SupportedLang[]).map((language) => {
                  const isActive = language === currentLang;
                  return (
                    <button
                      key={language}
                      type="button"
                      className={`mobile-language-option${isActive ? " mobile-language-option-active" : ""}`}
                      aria-pressed={isActive}
                      onClick={() => handleLanguageSelect(language)}
                    >
                      {language.toUpperCase()}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mobile-footer-links">
              {nav.mobileLegalLinks.map((link) => (
                <Link
                  key={link.routeKey}
                  href={resolveHref(link.routeKey)}
                  className="mobile-footer-link"
                  onClick={closeMobile}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mobile-cta-section">
              <Link
                href={resolveHref(nav.mobileCtaPrimary.routeKey)}
                className="mobile-cta-btn mobile-cta-btn-primary"
                onClick={closeMobile}
              >
                {nav.mobileCtaPrimary.label}
              </Link>
              <Link
                href={toolsHref}
                className="mobile-cta-btn mobile-cta-btn-secondary"
                onClick={closeMobile}
              >
                {nav.cta}
              </Link>
            </div>
          </nav>
        </div>
      </aside>
    </header>
  );
}
