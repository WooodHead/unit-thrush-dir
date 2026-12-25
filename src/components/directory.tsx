import { useEffect, useMemo, useState } from "react";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../data/collections";
import {
  CATEGORIES, estimateMonthly, formatMoney, items, logoPath, middleRange, previewPath, pricedItems,
  type BillingCycle, type CategoryId, type PricingModel, type StorageTool,
} from "../lib/catalog";
import { DEFAULT_FACILITIES, DEFAULT_UNITS, PRO_PRICE_USD, VERIFIED_DATE } from "../lib/constants";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { catLabel, unitLabel } from "../lib/labels";

interface DiscoveredItem { slug: string; name: string; githubUrl: string; description: string; stars: number; license: string; }
const PAGE_SIZE = 24;

export function DirectoryView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [model, setModel] = useState<PricingModel | "all">("all");
  const [view, setView] = useState<"table" | "cards">("table");
  const [page, setPage] = useState(1);
  const [units, setUnits] = useState(DEFAULT_UNITS);
  const [facilities, setFacilities] = useState(DEFAULT_FACILITIES);
  const [cycle, setCycle] = useState<BillingCycle>("annual");
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [presetLabel, setPresetLabel] = useState("");
  const [presetMsg, setPresetMsg] = useState("");
  const [discovered, setDiscovered] = useState<DiscoveredItem[]>([]);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const u = Number(sp.get("units")); const fac = Number(sp.get("facilities"));
    const cy = sp.get("cycle"); const q = sp.get("q"); const ca = sp.get("cat") as CategoryId | null;
    if (Number.isFinite(u) && u >= 1 && u <= 50000) setUnits(Math.round(u));
    if (Number.isFinite(fac) && fac >= 1 && fac <= 200) setFacilities(Math.round(fac));
    if (cy === "monthly" || cy === "annual") setCycle(cy);
    if (q) setQuery(q);
    if (ca && CATEGORIES.includes(ca)) setCat(ca);
  }, []);
  useEffect(() => {
    fetch("/api/discovery/items").then((r) => r.json()).then((d: unknown) => {
      const obj = d as { ok?: boolean; items?: DiscoveredItem[] };
      if (obj.ok && Array.isArray(obj.items)) setDiscovered(obj.items.slice(0, 6));
    }).catch(() => {});
  }, []);

  const inputs = useMemo(() => ({ units, facilities, cycle }), [units, facilities, cycle]);
  const band = useMemo(() => middleRange(inputs), [inputs]);
  const ossCount = useMemo(() => items.filter((it) => it.model === "oss").length, []);
  const catCounts = useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const c of CATEGORIES) map[c] = items.filter((it) => it.cat === c).length;
    return map;
  }, []);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (cat !== "all" && it.cat !== cat) return false;
      if (model !== "all" && it.model !== model) return false;
      if (q && !`${it.name} ${it.desc} ${it.cat} ${it.rate?.note || ""} ${it.oss?.repo || ""}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, cat, model]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const guideLoc: SiteLocale = locale === "zh" || locale === "zh-tw" ? locale : "en";
  const toggleCompare = (slug: string) => setCompareSlugs((prev) => prev.includes(slug) ? prev.filter((s) => s !== slug) : prev.length >= 3 ? [...prev.slice(1), slug] : [...prev, slug]);
  const savePreset = async () => {
    const label = presetLabel.trim() || `${units}u · ${facilities} site`; setPresetMsg("");
    try {
      const resp = await fetch("/api/presets", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ label, units, facilities, cycle }) });
      if (resp.status === 401) { setPresetMsg(m.calcPresetAuth); return; }
      if (!resp.ok) { setPresetMsg(m.submitErr); return; }
      setPresetLabel(""); setPresetMsg(m.calcPresetSaved);
    } catch { setPresetMsg(m.calcPresetAuth); }
  };
  const priceCell = (it: StorageTool) => {
    const est = estimateMonthly(it, inputs);
    if (it.model === "oss") return { text: "$0", oss: true };
    if (est === null) return { text: m.modelQuote, oss: false };
    return { text: `${formatMoney(est)}/mo`, oss: est === 0 };
  };

  return (
    <>
      <section className="ut-hero-band">
        <div className="ut-hero-inner">
          <div className="ut-hero-copy">
            <span className="ut-eyebrow">{fmt(m.heroEyebrow, { date: VERIFIED_DATE, count: items.length })}</span>
            <h1>{m.heroTitle}</h1>
            <p className="ut-hero-sub">{m.heroSub}</p>
            <div className="ut-hero-stats">
              <div className="ut-stat"><strong>{items.length}</strong><span>{m.statTotal}</span></div>
              <div className="ut-stat"><strong>{pricedItems.length}</strong><span>{m.statModeled}</span></div>
              <div className="ut-stat"><strong>{ossCount}</strong><span>{m.statOss}</span></div>
              <div className="ut-stat"><strong>{formatMoney(band.low)}–{formatMoney(band.high)}</strong><span>{m.statBand}</span></div>
            </div>
          </div>

          <aside className="ut-calc-card" aria-label={m.calcTitle}>
            <div className="ut-calc-head"><h2>{m.calcTitle}</h2></div>
            <div className="ut-preset-chips">
              <button type="button" className="ut-chip" onClick={() => { setUnits(100); setFacilities(1); }}>100u</button>
              <button type="button" className="ut-chip" onClick={() => { setUnits(250); setFacilities(1); }}>250u</button>
              <button type="button" className="ut-chip" onClick={() => { setUnits(500); setFacilities(1); }}>500u</button>
              <button type="button" className="ut-chip" onClick={() => { setUnits(600); setFacilities(3); }}>3 Sites</button>
            </div>
            <div className="ut-calc-row">
              <div className="ut-calc-label"><label htmlFor="ut-units">{m.calcUnits}</label><span className="ut-mono">{units}</span></div>
              <input id="ut-units" className="ut-range" type="range" min={20} max={2000} step={10} value={Math.min(2000, units)} onChange={(e) => setUnits(Number(e.target.value))} />
            </div>
            <div className="ut-calc-row">
              <div className="ut-calc-label"><label htmlFor="ut-fac">{m.calcFacilities}</label><span className="ut-mono">{facilities}</span></div>
              <input id="ut-fac" className="ut-range" type="range" min={1} max={15} step={1} value={Math.min(15, facilities)} onChange={(e) => setFacilities(Number(e.target.value))} />
            </div>
            <div className="ut-calc-row">
              <div className="ut-cycle-toggle">
                <button type="button" aria-pressed={cycle === "annual"} onClick={() => setCycle("annual")}>{m.cycleAnnual}</button>
                <button type="button" aria-pressed={cycle === "monthly"} onClick={() => setCycle("monthly")}>{m.cycleMonthly}</button>
              </div>
            </div>
            <div className="ut-calc-readout">
              <span>{fmt(m.calcRangeLabel, { count: band.sampleCount })}</span>
              <strong>{formatMoney(band.low)}–{formatMoney(band.high)} {m.estPerMonth}</strong>
            </div>
            <div className="ut-calc-actions">
              <a className="ut-btn ut-btn-outline ut-btn-sm" href={`/api/export/workbook?mode=sample&units=${units}&facilities=${facilities}&cycle=${cycle}`}>{m.calcSampleBtn}</a>
              <a className="ut-btn ut-btn-primary ut-btn-sm" href={localizePath("/export", locale)}>{fmt(m.calcProBtn, { price: `$${PRO_PRICE_USD}` })}</a>
            </div>
            <div className="ut-preset-save">
              <input className="ut-input" style={{ height: 32, fontSize: 12.5 }} type="text" placeholder={m.calcPresetPlaceholder} value={presetLabel} onChange={(e) => setPresetLabel(e.target.value)} />
              <button type="button" className="ut-btn ut-btn-outline ut-btn-sm" onClick={savePreset}>{m.calcSavePreset}</button>
            </div>
            {presetMsg && <p className="ut-note-muted" style={{ color: "var(--ut-cobalt)" }}>{presetMsg}</p>}
            <p className="ut-note-muted">{m.calcDisclaimer}</p>
          </aside>
        </div>
      </section>

      <main className="ut-main">
        <div className="ut-cat-strip" role="group" aria-label={m.colCategory}>
          <button type="button" className="ut-cat-tab" aria-pressed={cat === "all"} onClick={() => { setCat("all"); setPage(1); }}><span>{m.catAll}</span><span className="ut-cat-cnt">{catCounts.all}</span></button>
          {CATEGORIES.map((cid) => (
            <button key={cid} type="button" className="ut-cat-tab" aria-pressed={cat === cid} onClick={() => { setCat(cid); setPage(1); }}>
              <span>{catLabel(cid, m)}</span><span className="ut-cat-cnt">{catCounts[cid]}</span>
            </button>
          ))}
        </div>

        <div className="ut-toolbar">
          <div className="ut-search-wrap">
            <input className="ut-input" type="search" aria-label={m.searchPlaceholder} placeholder={m.searchPlaceholder} value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
          </div>
          <div className="ut-model-wrap">
            <select className="ut-select" aria-label={m.filterAll} value={model} onChange={(e) => { setModel(e.target.value as PricingModel | "all"); setPage(1); }}>
              <option value="all">{m.filterAll}</option>
              <option value="commercial">{m.filterCommercial}</option>
              <option value="freemium">{m.filterFreemium}</option>
              <option value="oss">{m.filterOss}</option>
              <option value="quote">{m.filterQuote}</option>
            </select>
          </div>
          <span style={{ fontSize: 13, color: "var(--ut-ink-muted)", whiteSpace: "nowrap" }}>{fmt(m.resultsCount, { count: filtered.length })}</span>
          <div className="ut-view-switch" role="group" aria-label="View">
            <button type="button" aria-pressed={view === "table"} onClick={() => setView("table")}>{m.viewTable}</button>
            <button type="button" aria-pressed={view === "cards"} onClick={() => setView("cards")}>{m.viewCards}</button>
          </div>
          {(query || cat !== "all" || model !== "all") && (
            <button type="button" className="ut-btn ut-btn-ghost ut-btn-sm" onClick={() => { setQuery(""); setCat("all"); setModel("all"); setPage(1); }}>{m.resetFilters}</button>
          )}
        </div>

        {pageItems.length === 0 ? (
          <div className="ut-panel" style={{ textAlign: "center" }}><p>{m.emptyResults}</p></div>
        ) : view === "table" ? (
          <div className="ut-table-wrap">
            <table className="ut-table">
              <thead>
                <tr>
                  <th>{m.colPlatform}</th>
                  <th>{m.colCategory}</th>
                  <th>{m.colBilling}</th>
                  <th>{m.colFormula}</th>
                  <th>{m.colEstimate}</th>
                  <th>{m.colAction}</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((it) => {
                  const pt = priceCell(it);
                  const picked = compareSlugs.includes(it.slug);
                  return (
                    <tr key={it.slug}>
                      <td>
                        <div className="ut-plat-cell">
                          <img className="ut-item-logo" src={logoPath(it.slug)} alt="" width={28} height={28} loading="lazy" />
                          <div>
                            <a className="ut-item-name" href={localizePath(`/tools/${it.slug}`, locale)}>{it.name}</a>
                            {it.rate?.freeTier && <div><span className="ut-pill ut-pill-emerald" style={{ marginTop: 2 }}>{m.freeTierBadge}</span></div>}
                          </div>
                        </div>
                      </td>
                      <td><span className="ut-pill">{catLabel(it.cat, m)}</span></td>
                      <td><span className={`ut-pill ${it.model === "oss" ? "ut-pill-emerald" : it.rate ? "ut-pill-cobalt" : "ut-pill-amber"}`}>{unitLabel(it.rate, it.model, m)}</span></td>
                      <td className="ut-note-cell">{it.rate?.note || (it.oss ? `${it.oss.repo} · ${it.oss.license} · ${fmt(m.ossStars, { stars: it.oss.stars.toLocaleString("en-US") })}` : it.desc)}</td>
                      <td><span className={`ut-price-num ${pt.oss ? "is-oss" : ""}`}>{pt.text}</span></td>
                      <td>
                        <div style={{ display: "flex", gap: 6, whiteSpace: "nowrap" }}>
                          <button type="button" className="ut-btn ut-btn-outline ut-btn-sm" onClick={() => toggleCompare(it.slug)}>{picked ? m.comparedBtn : m.compareBtn}</button>
                          <a className="ut-btn ut-btn-ghost ut-btn-sm" href={localizePath(`/tools/${it.slug}`, locale)}>{m.details}</a>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="ut-grid-3">
            {pageItems.map((it) => {
              const pt = priceCell(it);
              const picked = compareSlugs.includes(it.slug);
              return (
                <article key={it.slug} className="ut-card">
                  <a className="ut-card-shot" href={localizePath(`/tools/${it.slug}`, locale)}>
                    <img src={previewPath(it.slug)} alt={`${it.name} preview`} width={640} height={360} loading="lazy" />
                  </a>
                  <div className="ut-card-head">
                    <div className="ut-plat-cell">
                      <img className="ut-item-logo" src={logoPath(it.slug)} alt="" width={24} height={24} loading="lazy" />
                      <a className="ut-item-name" href={localizePath(`/tools/${it.slug}`, locale)}>{it.name}</a>
                    </div>
                    <span className={`ut-price-num ${pt.oss ? "is-oss" : ""}`}>{pt.text}</span>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    <span className="ut-pill">{catLabel(it.cat, m)}</span>
                    <span className={`ut-pill ${it.model === "oss" ? "ut-pill-emerald" : it.rate ? "ut-pill-cobalt" : "ut-pill-amber"}`}>{unitLabel(it.rate, it.model, m)}</span>
                  </div>
                  <p>{it.rate?.note || it.desc}</p>
                  <div className="ut-card-foot">
                    <button type="button" className="ut-btn ut-btn-outline ut-btn-sm" onClick={() => toggleCompare(it.slug)}>{picked ? m.comparedBtn : m.compareBtn}</button>
                    <a className="ut-btn ut-btn-ghost ut-btn-sm" href={localizePath(`/tools/${it.slug}`, locale)}>{m.details} →</a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {totalPages > 1 && (
          <nav className="ut-pagination" aria-label="Pagination">
            <button type="button" className="ut-btn ut-btn-outline ut-btn-sm" disabled={safePage <= 1} onClick={() => setPage(safePage - 1)}>←</button>
            <span className="ut-mono" style={{ fontSize: 13 }}>{safePage} / {totalPages}</span>
            <button type="button" className="ut-btn ut-btn-outline ut-btn-sm" disabled={safePage >= totalPages} onClick={() => setPage(safePage + 1)}>→</button>
          </nav>
        )}

        {compareSlugs.length > 0 && (
          <div className="ut-compare-tray">
            <span>{fmt(m.compareTray, { count: compareSlugs.length })}</span>
            {compareSlugs.length >= 2 && <a className="ut-btn ut-btn-primary ut-btn-sm" href={localizePath(`/compare/${compareSlugs[0]}-vs-${compareSlugs[1]}`, locale)}>{m.openCompare}</a>}
            <button type="button" className="ut-btn ut-btn-outline ut-btn-sm" style={{ color: "#0f172a" }} onClick={() => setCompareSlugs([])}>{m.clearCompare}</button>
          </div>
        )}

        {discovered.length > 0 && (
          <section className="ut-band">
            <div className="ut-section-head"><div><h2>{m.discoveryTitle}</h2><p>{m.discoverySub}</p></div></div>
            <div className="ut-grid-3">
              {discovered.map((d) => (
                <a key={d.slug} className="ut-card" href={d.githubUrl} target="_blank" rel="noopener noreferrer">
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                    <span className="ut-pill ut-pill-emerald">{d.license}</span>
                    <span className="ut-mono" style={{ fontSize: 12, color: "var(--ut-ink-muted)" }}>{fmt(m.ossStars, { stars: d.stars.toLocaleString("en-US") })}</span>
                  </div>
                  <h3>{d.name}</h3>
                  <p>{d.description}</p>
                </a>
              ))}
            </div>
          </section>
        )}

        <section className="ut-band">
          <div className="ut-section-head">
            <div><h2>{m.featuredCompareTitle}</h2><p>{m.featuredCompareSub}</p></div>
            <a className="ut-btn ut-btn-ghost ut-btn-sm" href={localizePath("/compare", locale)}>{m.viewAll} →</a>
          </div>
          <div className="ut-grid-3">
            {COMPARE_PAIRS.slice(0, 6).map((p) => (
              <a key={p.slug} className="ut-card" href={localizePath(`/compare/${p.slug}`, locale)}><h3>{p.title}</h3><p>{p.focus}</p></a>
            ))}
          </div>
        </section>

        <section className="ut-band">
          <div className="ut-section-head">
            <div><h2>{m.featuredBudgetTitle}</h2><p>{m.featuredBudgetSub}</p></div>
            <a className="ut-btn ut-btn-ghost ut-btn-sm" href={localizePath("/budget", locale)}>{m.viewAll} →</a>
          </div>
          <div className="ut-grid-3">
            {BUDGET_SCENARIOS.slice(0, 6).map((s) => (
              <a key={s.slug} className="ut-card" href={localizePath(`/budget/${s.slug}`, locale)}>
                <span className="ut-pill ut-pill-cobalt" style={{ alignSelf: "flex-start" }}>{s.units}u · {s.facilities}F · {s.cycle}</span>
                <h3>{s.title}</h3>
                <p>{s.persona}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="ut-band">
          <div className="ut-section-head">
            <div><h2>{m.featuredGuidesTitle}</h2><p>{m.featuredGuidesSub}</p></div>
            <a className="ut-btn ut-btn-ghost ut-btn-sm" href={localizePath("/guides", guideLoc)}>{m.viewAll} →</a>
          </div>
          <div className="ut-grid-2">
            {GUIDES.map((g) => (
              <a key={g.slug} className="ut-card" href={localizePath(`/guides/${g.slug}`, guideLoc)}><h3>{g.title}</h3><p>{g.summary}</p></a>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
