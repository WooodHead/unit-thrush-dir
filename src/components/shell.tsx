import type { ReactNode } from "react";
import { BRAND_MONOGRAM, BRAND_NAME } from "../lib/constants";
import type { Messages } from "../lib/i18n/en";
import { LOCALE_DESCRIPTORS, localizePath, SUPPORTED_LOCALES, type SiteLocale } from "../lib/i18n-prefix-seo";

export function SiteShell({ locale, barePath, searchStr, m, children }: { locale: SiteLocale; barePath: string; searchStr: string; m: Messages; children: ReactNode }) {
  const navItems: Array<{ href: string; label: string }> = [
    { href: "/", label: m.navDirectory },
    { href: "/compare", label: m.navCompare },
    { href: "/budget", label: m.navBudget },
    { href: "/guides", label: m.navGuides },
    { href: "/pricing", label: m.navPricing },
  ];
  const guideLoc: SiteLocale = locale === "zh" || locale === "zh-tw" ? locale : "en";
  const onLangChange = (next: string) => {
    const target = next as SiteLocale;
    const path = localizePath(barePath, target);
    window.location.href = `${path}${searchStr || ""}`;
  };
  return (
    <div>
      <header className="ut-header">
        <div className="ut-header-inner">
          <a className="ut-brand" href={localizePath("/", locale)}>
            <span className="ut-monogram" aria-hidden="true">{BRAND_MONOGRAM}</span>
            <span className="ut-brand-text">{BRAND_NAME}</span>
          </a>
          <div className="ut-nav-wrap">
            <nav className="ut-nav" aria-label="Primary">
              {navItems.map((it) => {
                const active = it.href === "/" ? barePath === "/" : barePath === it.href || barePath.startsWith(`${it.href}/`);
                const dest = it.href === "/guides" ? localizePath(it.href, guideLoc) : localizePath(it.href, locale);
                return <a key={it.href} href={dest} aria-current={active ? "page" : undefined}>{it.label}</a>;
              })}
            </nav>
          </div>
          <div className="ut-header-actions">
            <select className="ut-lang-select" aria-label={m.langLabel} value={locale} onChange={(e) => onLangChange(e.target.value)}>
              {SUPPORTED_LOCALES.map((lc) => (
                <option key={lc} value={lc}>{LOCALE_DESCRIPTORS[lc].nativeLabel}</option>
              ))}
            </select>
            <a className="ut-hdr-btn" href={localizePath("/account", locale)}>{m.navAccount}</a>
          </div>
        </div>
      </header>
      {children}
      <footer className="ut-footer">
        <div className="ut-footer-inner">
          <div>
            <a className="ut-brand" href={localizePath("/", locale)} style={{ marginBottom: 10 }}>
              <span className="ut-monogram" aria-hidden="true">{BRAND_MONOGRAM}</span>
              <span className="ut-brand-text">{BRAND_NAME}</span>
            </a>
            <p style={{ margin: "6px 0 0", fontSize: 13, color: "var(--ut-ink-muted)", maxWidth: "42ch" }}>{m.footerNotice}</p>
          </div>
          <div>
            <h4>{m.footerGroupExplore}</h4>
            <ul>
              <li><a href={localizePath("/", locale)}>{m.navDirectory}</a></li>
              <li><a href={localizePath("/compare", locale)}>{m.navCompare}</a></li>
              <li><a href={localizePath("/budget", locale)}>{m.navBudget}</a></li>
            </ul>
          </div>
          <div>
            <h4>{m.footerGroupResources}</h4>
            <ul>
              <li><a href={localizePath("/guides", guideLoc)}>{m.navGuides}</a></li>
              <li><a href={localizePath("/export", locale)}>{m.navExport}</a></li>
              <li><a href={localizePath("/submit", locale)}>{m.navSubmit}</a></li>
              <li><a href={localizePath("/pricing", locale)}>{m.navPricing}</a></li>
            </ul>
          </div>
          <div>
            <h4>{m.footerGroupCompany}</h4>
            <ul>
              <li><a href={localizePath("/privacy", locale)}>{m.footerPrivacy}</a></li>
              <li><a href={localizePath("/terms", locale)}>{m.footerTerms}</a></li>
              <li><a href={localizePath("/refund", locale)}>{m.footerRefund}</a></li>
              <li><a href={localizePath("/media-credits", locale)}>{m.footerMediaCredits}</a></li>
            </ul>
          </div>
        </div>
        <div className="ut-footer-bottom">
          <span>{m.footerCopyright}</span>
          <span>{m.tagline}</span>
        </div>
      </footer>
    </div>
  );
}
