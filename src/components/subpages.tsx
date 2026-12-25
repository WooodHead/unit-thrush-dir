import { useState } from "react";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../data/collections";
import { bySlug, estimateMonthly, formatMoney, items, logoPath, previewPath, pricedItems } from "../lib/catalog";
import { VERIFIED_DATE } from "../lib/constants";
import type { GuideDoc } from "../lib/guides";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { catLabel, modelLabel, unitLabel } from "../lib/labels";

export function ToolDetailView({ slug, locale, m }: { slug: string; locale: SiteLocale; m: Messages }) {
  const it = bySlug.get(slug);
  if (!it) return null;
  const related = COMPARE_PAIRS.filter((p) => p.a === slug || p.b === slug).slice(0, 6);
  const est250 = estimateMonthly(it, { units: 250, facilities: 1, cycle: "annual" });
  return (
    <main className="ut-main">
      <p style={{ margin: "0 0 14px" }}><a className="ut-btn ut-btn-ghost ut-btn-sm" href={localizePath("/", locale)}>← {m.backDirectory}</a></p>
      <div className="ut-detail-hero">
        <div className="ut-panel">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <img src={logoPath(it.slug)} alt="" width={40} height={40} style={{ borderRadius: 8, background: "var(--ut-mist)", objectFit: "contain" }} />
            <div>
              <h1 style={{ fontSize: "clamp(24px, 3vw, 34px)" }}>{it.name}</h1>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 4 }}>
                <span className="ut-pill">{catLabel(it.cat, m)}</span>
                <span className={`ut-pill ${it.model === "oss" ? "ut-pill-emerald" : it.rate ? "ut-pill-cobalt" : "ut-pill-amber"}`}>{modelLabel(it.model, m)}</span>
                <span className="ut-pill">{fmt(m.toolVerifiedOn, { date: VERIFIED_DATE })}</span>
              </div>
            </div>
          </div>
          <p style={{ color: "var(--ut-ink-muted)", fontSize: 15, margin: "0 0 16px" }}>{it.rate?.note || it.desc}</p>
          {it.rate ? (
            <div className="ut-kpi-row">
              <div className="ut-kpi-box"><span>{m.toolPlanLabel}</span><strong style={{ fontSize: 15 }}>{it.rate.planName}</strong></div>
              <div className="ut-kpi-box"><span>{m.toolAnnualLabel}</span><strong>{formatMoney(it.rate.annualMonthly)}</strong></div>
              <div className="ut-kpi-box"><span>250u · 1F</span><strong>{est250 === null ? m.modelQuote : formatMoney(est250)}</strong></div>
            </div>
          ) : it.oss ? (
            <div className="ut-kpi-row">
              <div className="ut-kpi-box"><span>{m.toolOssLicense}</span><strong>{it.oss.license}</strong></div>
              <div className="ut-kpi-box"><span>{m.toolOssStars}</span><strong>{it.oss.stars.toLocaleString("en-US")}</strong></div>
              <div className="ut-kpi-box"><span>{m.toolOssUpdated}</span><strong style={{ fontSize: 15 }}>{it.oss.pushedAt}</strong></div>
            </div>
          ) : null}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
            <a className="ut-btn ut-btn-primary" href={it.url} target="_blank" rel="noopener noreferrer">{m.visitSite} ↗</a>
            <a className="ut-btn ut-btn-outline" href={it.pricingUrl} target="_blank" rel="noopener noreferrer">{m.pricingPage} ↗</a>
          </div>
          <p className="ut-disclaimer-bar">{m.calcDisclaimer}</p>
        </div>
        <div className="ut-detail-shot"><img src={previewPath(it.slug)} alt={`${it.name} website preview`} width={720} height={450} /></div>
      </div>
      {related.length > 0 && (
        <section className="ut-band">
          <div className="ut-section-head"><h2>{m.toolRelated}</h2></div>
          <div className="ut-grid-3">{related.map((p) => <a key={p.slug} className="ut-card" href={localizePath(`/compare/${p.slug}`, locale)}><h3>{p.title}</h3><p>{p.focus}</p></a>)}</div>
        </section>
      )}
    </main>
  );
}

export function CompareIndexView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [a, setA] = useState("unittrac");
  const [b, setB] = useState("quikstor");
  return (
    <main className="ut-main">
      <div className="ut-panel" style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: "clamp(26px, 3vw, 36px)", marginBottom: 8 }}>{m.compareTitle}</h1>
        <p style={{ color: "var(--ut-ink-muted)", margin: "0 0 18px" }}>{m.compareSub}</p>
        <div className="ut-form-grid">
          <label className="ut-field"><span style={{ fontSize: 13, fontWeight: 600 }}>{m.comparePickA}</span><select className="ut-select" value={a} onChange={(e) => setA(e.target.value)}>{items.map((it) => <option key={it.slug} value={it.slug}>{it.name}</option>)}</select></label>
          <label className="ut-field"><span style={{ fontSize: 13, fontWeight: 600 }}>{m.comparePickB}</span><select className="ut-select" value={b} onChange={(e) => setB(e.target.value)}>{items.map((it) => <option key={it.slug} value={it.slug}>{it.name}</option>)}</select></label>
        </div>
        <a className="ut-btn ut-btn-primary" href={localizePath(`/compare/${a}-vs-${b}`, locale)}>{m.openCompare} →</a>
      </div>
      <h2 style={{ fontSize: 22, marginBottom: 14 }}>{m.comparePopular}</h2>
      <div className="ut-grid-3">{COMPARE_PAIRS.map((p) => <a key={p.slug} className="ut-card" href={localizePath(`/compare/${p.slug}`, locale)}><h3>{p.title}</h3><p>{p.focus}</p></a>)}</div>
    </main>
  );
}

export function ComparePairView({ slug, locale, m }: { slug: string; locale: SiteLocale; m: Messages }) {
  const parts = slug.split("-vs-");
  const ta = bySlug.get(parts[0] || "") || items[0];
  const tb = bySlug.get(parts[1] || "") || items[1];
  const unitRows = [50, 100, 250, 400, 600, 1000];
  return (
    <main className="ut-main">
      <p style={{ margin: "0 0 14px" }}><a className="ut-btn ut-btn-ghost ut-btn-sm" href={localizePath("/compare", locale)}>← {m.navCompare}</a></p>
      <h1 style={{ fontSize: "clamp(26px, 3vw, 36px)", marginBottom: 16 }}>{ta.name} vs {tb.name} (2026)</h1>
      <div className="ut-table-wrap" style={{ marginBottom: 22 }}>
        <table className="ut-table">
          <thead><tr><th>{m.calcUnits} (1 site)</th><th>{ta.name} ({m.cycleAnnual})</th><th>{tb.name} ({m.cycleAnnual})</th></tr></thead>
          <tbody>
            {unitRows.map((u) => {
              const ea = estimateMonthly(ta, { units: u, facilities: 1, cycle: "annual" });
              const eb = estimateMonthly(tb, { units: u, facilities: 1, cycle: "annual" });
              return <tr key={u}><td className="ut-mono">{u} units</td><td className="ut-price-num">{ea === null ? m.modelQuote : formatMoney(ea)}</td><td className="ut-price-num">{eb === null ? m.modelQuote : formatMoney(eb)}</td></tr>;
            })}
          </tbody>
        </table>
      </div>
      <div className="ut-grid-2">
        {[ta, tb].map((t) => (
          <div key={t.slug} className="ut-panel">
            <h2 style={{ fontSize: 20, marginBottom: 8 }}>{t.name}</h2>
            <p style={{ color: "var(--ut-ink-muted)", margin: "0 0 12px" }}>{t.rate?.note || t.desc}</p>
            <div style={{ display: "flex", gap: 8 }}>
              <a className="ut-btn ut-btn-primary ut-btn-sm" href={localizePath(`/tools/${t.slug}`, locale)}>{m.details}</a>
              <a className="ut-btn ut-btn-outline ut-btn-sm" href={t.pricingUrl} target="_blank" rel="noopener noreferrer">{m.pricingPage}</a>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export function BudgetIndexView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  return (
    <main className="ut-main">
      <h1 style={{ fontSize: "clamp(28px, 3vw, 36px)", marginBottom: 8 }}>{m.budgetTitle}</h1>
      <p style={{ color: "var(--ut-ink-muted)", margin: "0 0 24px" }}>{m.budgetSub}</p>
      <div className="ut-grid-3">
        {BUDGET_SCENARIOS.map((s) => (
          <a key={s.slug} className="ut-card" href={localizePath(`/budget/${s.slug}`, locale)}>
            <span className="ut-pill ut-pill-cobalt" style={{ alignSelf: "flex-start" }}>{s.units}u · {s.facilities}F · {s.cycle}</span>
            <h3>{s.title}</h3>
            <p>{s.persona}</p>
          </a>
        ))}
      </div>
    </main>
  );
}

export function BudgetScenarioView({ slug, locale, m }: { slug: string; locale: SiteLocale; m: Messages }) {
  const s = BUDGET_SCENARIOS.find((x) => x.slug === slug);
  if (!s) return null;
  const modeled = pricedItems;
  return (
    <main className="ut-main">
      <p style={{ margin: "0 0 14px" }}><a className="ut-btn ut-btn-ghost ut-btn-sm" href={localizePath("/budget", locale)}>← {m.navBudget}</a></p>
      <h1 style={{ fontSize: "clamp(26px, 3vw, 36px)", marginBottom: 8 }}>{s.title}</h1>
      <p style={{ color: "var(--ut-ink-muted)", margin: "0 0 18px" }}>{s.persona}</p>
      <div className="ut-kpi-row">
        <div className="ut-kpi-box"><span>{m.budgetMetricUnits}</span><strong>{s.units}</strong></div>
        <div className="ut-kpi-box"><span>{m.budgetMetricFac}</span><strong>{s.facilities}</strong></div>
        <div className="ut-kpi-box"><span>{m.budgetMetricCycle}</span><strong style={{ fontSize: 16 }}>{s.cycle}</strong></div>
      </div>
      <p style={{ margin: "0 0 18px" }}><a className="ut-btn ut-btn-primary" href={localizePath(`/?units=${s.units}&facilities=${s.facilities}&cycle=${s.cycle}`, locale)}>{m.budgetApply}</a></p>
      <div className="ut-table-wrap">
        <table className="ut-table">
          <thead><tr><th>{m.colPlatform}</th><th>{m.colCategory}</th><th>{m.colBilling}</th><th>{m.colEstimate}</th></tr></thead>
          <tbody>
            {modeled.map((it) => {
              const est = estimateMonthly(it, { units: s.units, facilities: s.facilities, cycle: s.cycle });
              return <tr key={it.slug}><td><a style={{ fontWeight: 600 }} href={localizePath(`/tools/${it.slug}`, locale)}>{it.name}</a></td><td>{catLabel(it.cat, m)}</td><td>{unitLabel(it.rate, it.model, m)}</td><td className="ut-price-num">{est === null ? m.modelQuote : formatMoney(est)}</td></tr>;
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
}

export function GuidesIndexView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const gl: SiteLocale = locale === "zh" || locale === "zh-tw" ? locale : "en";
  return (
    <main className="ut-main">
      <h1 style={{ fontSize: "clamp(28px, 3vw, 36px)", marginBottom: 8 }}>{m.guidesTitle}</h1>
      <p style={{ color: "var(--ut-ink-muted)", margin: "0 0 24px" }}>{m.guidesSub}</p>
      <div className="ut-grid-2">
        {GUIDES.map((g) => (
          <a key={g.slug} className="ut-card" href={localizePath(`/guides/${g.slug}`, gl)}>
            <h3>{g.title}</h3>
            <p>{g.summary}</p>
            <span style={{ fontSize: 13, fontWeight: 700, color: "var(--ut-cobalt)" }}>{m.guideRead} →</span>
          </a>
        ))}
      </div>
    </main>
  );
}

export function GuideArticleView({ doc, locale, m }: { doc: GuideDoc; locale: SiteLocale; m: Messages }) {
  const gl: SiteLocale = locale === "zh" || locale === "zh-tw" ? locale : "en";
  return (
    <main className="ut-main">
      <article className="ut-panel ut-prose" style={{ maxWidth: 880, margin: "0 auto" }}>
        <p style={{ margin: "0 0 12px" }}><a className="ut-btn ut-btn-ghost ut-btn-sm" href={localizePath("/guides", gl)}>← {m.navGuides}</a></p>
        <span className="ut-pill ut-pill-cobalt">{fmt(m.guidePublished, { date: doc.publishedDate })}</span>
        <h1 style={{ fontSize: "clamp(26px, 3vw, 36px)", margin: "12px 0 8px" }}>{doc.title}</h1>
        {doc.subtitle && <p style={{ color: "var(--ut-ink-muted)", fontSize: 16 }}>{doc.subtitle}</p>}
        {doc.disclaimer && <p className="ut-disclaimer-bar">{doc.disclaimer}</p>}
        {doc.sections.map((sec, idx) => (
          <section key={idx}>
            <h2>{sec.heading}</h2>
            {(sec.paragraphs || []).map((p, pi) => <p key={pi}>{p}</p>)}
            {sec.bullets && sec.bullets.length > 0 && <ul>{sec.bullets.map((b, bi) => <li key={bi}>{b}</li>)}</ul>}
            {sec.table && (
              <div className="ut-table-wrap" style={{ margin: "14px 0 18px" }}>
                <table className="ut-table">
                  <thead><tr>{sec.table.headers.map((h, hi) => <th key={hi}>{h}</th>)}</tr></thead>
                  <tbody>{sec.table.rows.map((r, ri) => <tr key={ri}>{r.map((cell, ci) => <td key={ci}>{cell}</td>)}</tr>)}</tbody>
                </table>
              </div>
            )}
          </section>
        ))}
        {doc.faqs && doc.faqs.length > 0 && (
          <section>
            <h2>{m.guideFaq}</h2>
            {doc.faqs.map((fq, i) => <div key={i} style={{ marginBottom: 14 }}><h3>{fq.q}</h3><p style={{ color: "var(--ut-ink-muted)" }}>{fq.a}</p></div>)}
          </section>
        )}
        {doc.sources && doc.sources.length > 0 && (
          <section>
            <h2>{m.guideSources}</h2>
            <ul>{doc.sources.map((src, i) => <li key={i}><a style={{ color: "var(--ut-cobalt)", textDecoration: "underline" }} href={src.url} target="_blank" rel="noopener noreferrer">{src.label}</a></li>)}</ul>
          </section>
        )}
      </article>
    </main>
  );
}
