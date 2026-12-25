import { CATEGORIES, items, type EstimateInputs, type StorageTool } from "./catalog";
import { buildXlsxBytes, type Cell, type Sheet } from "./xlsx";
const s = (v: string, st?: number): Cell => ({ v, s: st });
const n = (v: number, st?: number): Cell => ({ v, s: st });
const f = (fm: string, st?: number): Cell => ({ f: fm, s: st });

function rowFormula(t: StorageTool, row: number): string | null {
  if (t.model === "oss") return "0";
  const r = t.rate;
  if (!r) return null;
  if (r.unit === "per_unit") {
    const rateRef = `IF(Inputs!$B$5="annual",D${row},E${row})`;
    const perFacRaw = `(MAX(1,Inputs!$B$3)/MAX(1,Inputs!$B$4))*${rateRef}`;
    const floored = r.minPerFacility ? `MAX(F${row},${perFacRaw})` : perFacRaw;
    const capped = r.capPerFacility ? `MIN(G${row},${floored})` : floored;
    return `ROUND((${capped})*MAX(1,Inputs!$B$4),2)`;
  }
  if (r.unit === "per_facility" || r.unit === "per_user") {
    return `ROUND(IF(Inputs!$B$5="annual",D${row},E${row})*MAX(1,Inputs!$B$4),2)`;
  }
  return `IF(Inputs!$B$5="annual",D${row},E${row})`;
}

export function buildStorageWorkbook(opts: { mode: "sample" | "pro"; inputs: EstimateInputs }): Uint8Array {
  const { mode, inputs } = opts;
  const priced = items.filter((it) => it.rate !== null);
  const oss = items.filter((it) => it.model === "oss");
  const modelRows = mode === "pro" ? [...priced, ...oss] : priced.slice(0, 12);
  const inputsSheet: Sheet = {
    name: "Inputs", widths: [30, 20, 76],
    rows: [
      [s("UnitThrush 2026 Self-Storage Facility Software Cost Model", 1), s("", 1), s("", 1)],
      [s("Parameter", 2), s("Value", 2), s("Notes", 2)],
      [s("Total storage units"), n(inputs.units), s("Spread across facilities for per-unit floors and caps")],
      [s("Facility locations"), n(inputs.facilities), s("Multiplies per-facility base fees and per-site caps")],
      [s("Billing cycle"), s(inputs.cycle), s("Enter annual or monthly")],
      [s("Modeled rows"), n(modelRows.length), s("Verified USD rate cards plus clean-SPDX OSS in Pro mode")],
      [s("Lowest monthly estimate"), f(`MIN('Model'!J3:J${modelRows.length + 2})`, 4), s("USD per month (includes $0 OSS if Pro)")],
      [s("Highest monthly estimate"), f(`MAX('Model'!J3:J${modelRows.length + 2})`, 4), s("USD per month")],
      [s("Notice"), s("Informational only"), s("Not lien-law, eviction, or auction legal advice, tenant insurance underwriting advice, fire/hazardous-goods building certification, or PCI-DSS sign-off.")],
    ],
  };
  const mRows: Cell[][] = [
    [s("Platform Monthly Total Estimate (Per-Unit Min/Cap, Per-Facility, Per-Admin & Flat)", 1), s("", 1), s("", 1), s("", 1), s("", 1), s("", 1), s("", 1), s("", 1), s("", 1), s("", 1)],
    [s("Platform", 2), s("Category", 2), s("Unit", 2), s("Annual Rate", 2), s("Monthly Rate", 2), s("Min / Fac", 2), s("Cap / Fac", 2), s("Free Tier", 2), s("Plan / Notes", 2), s("Est. / mo", 2)],
  ];
  modelRows.forEach((it, idx) => {
    const row = idx + 3;
    const fm = rowFormula(it, row);
    mRows.push([
      s(it.name), s(it.cat), s(it.rate ? it.rate.unit : "oss"),
      n(it.rate ? it.rate.annualMonthly : 0, 3), n(it.rate ? it.rate.monthlyRate : 0, 3),
      n(it.rate?.minPerFacility ?? 0, 3), n(it.rate?.capPerFacility ?? 0, 3),
      s(it.rate?.freeTier ? "YES" : "NO"), s(it.rate?.planName || "Open source ($0)"),
      fm ? f(fm, 3) : n(0, 3),
    ]);
  });
  const cRows: Cell[][] = [
    [s("Complete Verified Directory Catalog", 1), s("", 1), s("", 1), s("", 1), s("", 1)],
    [s("Platform", 2), s("Category", 2), s("Model", 2), s("Official URL", 2), s("Notes", 2)],
  ];
  for (const it of items) {
    cRows.push([s(it.name), s(it.cat), s(it.model), s(it.url), s(it.rate ? it.rate.note : it.oss ? `${it.oss.repo} (${it.oss.license}, ${it.oss.stars} stars)` : "Custom sales quote")]);
  }
  const oRows: Cell[][] = [
    [s("Clean-SPDX Open-Source Inventory, Asset, Billing & Ops Repositories", 1), s("", 1), s("", 1), s("", 1), s("", 1)],
    [s("Repository", 2), s("SPDX", 2), s("Stars", 2), s("Last Push", 2), s("Archived", 2)],
  ];
  for (const it of oss) {
    if (!it.oss) continue;
    oRows.push([s(it.oss.repo), s(it.oss.license), n(it.oss.stars), s(it.oss.pushedAt), s(it.oss.archived ? "YES" : "NO")]);
  }
  oRows.push([s("Total Stars", 2), s("", 2), f(`SUM(C3:C${oRows.length})`, 2), s("", 2), s("", 2)]);
  const sRows: Cell[][] = [
    [s("Category Breakdown Summary", 1), s("", 1), s("", 1), s("", 1)],
    [s("Category", 2), s("Total Listed", 2), s("Modeled USD", 2), s("OSS ($0)", 2)],
  ];
  for (const cat of CATEGORIES) {
    sRows.push([
      s(cat),
      f(`COUNTIF('Catalog'!B3:B${items.length + 2},"${cat}")`),
      f(`COUNTIFS('Catalog'!B3:B${items.length + 2},"${cat}",'Catalog'!C3:C${items.length + 2},"commercial")+COUNTIFS('Catalog'!B3:B${items.length + 2},"${cat}",'Catalog'!C3:C${items.length + 2},"freemium")`),
      f(`COUNTIFS('Catalog'!B3:B${items.length + 2},"${cat}",'Catalog'!C3:C${items.length + 2},"oss")`),
    ]);
  }
  sRows.push([s("Total", 2), f(`SUM(B3:B${2 + CATEGORIES.length})`, 2), f(`SUM(C3:C${2 + CATEGORIES.length})`, 2), f(`SUM(D3:D${2 + CATEGORIES.length})`, 2)]);
  return buildXlsxBytes([
    inputsSheet,
    { name: "Model", widths: [24, 17, 15, 13, 13, 12, 12, 10, 28, 14], rows: mRows },
    { name: "Catalog", widths: [24, 17, 14, 38, 72], rows: cRows },
    { name: "OSS", widths: [38, 14, 12, 14, 10], rows: oRows },
    { name: "Summary", widths: [20, 15, 15, 12], rows: sRows },
  ]);
}
