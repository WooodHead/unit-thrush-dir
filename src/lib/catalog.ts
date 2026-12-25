import rawCatalog from "../data/catalog.json";
export type CategoryId = "facility-mgmt" | "gates-locks" | "websites-auctions" | "billing-ops" | "oss-facility";
export type PricingModel = "commercial" | "freemium" | "oss" | "quote";
export type BillingCycle = "annual" | "monthly";
export interface RateCard {
  unit: "per_unit" | "per_facility" | "per_user" | "flat_tier";
  planName: string;
  annualMonthly: number;
  monthlyRate: number;
  minPerFacility?: number;
  capPerFacility?: number;
  freeTier?: boolean;
  note: string;
  sourceUrl: string;
  verifiedDate: string;
}
export interface OssInfo { repo: string; license: string; stars: number; pushedAt: string; archived?: boolean; }
export interface StorageTool {
  slug: string; name: string; cat: CategoryId; model: PricingModel;
  desc: string; url: string; pricingUrl: string; rate: RateCard | null; oss?: OssInfo | null;
}
export interface EstimateInputs { units: number; facilities: number; cycle: BillingCycle; }
export const CATEGORIES: CategoryId[] = ["facility-mgmt", "gates-locks", "websites-auctions", "billing-ops", "oss-facility"];
const catalogData = rawCatalog as { verifiedDate: string; items: StorageTool[] };
export const CATALOG_VERIFIED_DATE = catalogData.verifiedDate;
export const items: StorageTool[] = catalogData.items;
export const pricedItems: StorageTool[] = items.filter((it) => it.rate !== null || it.model === "oss");
export const bySlug = new Map<string, StorageTool>(items.map((it) => [it.slug, it]));

export function estimateMonthly(item: StorageTool, input: EstimateInputs): number | null {
  if (item.model === "oss") return 0;
  const r = item.rate;
  if (!r) return null;
  const u = Math.max(1, Math.round(input.units || 1));
  const fac = Math.max(1, Math.round(input.facilities || 1));
  const rate = input.cycle === "annual" ? r.annualMonthly : r.monthlyRate;
  if (r.unit === "per_unit") {
    // Spread total units evenly per facility when enforcing per-facility floor/cap
    const perFacRaw = (u / fac) * rate;
    const floored = r.minPerFacility ? Math.max(r.minPerFacility, perFacRaw) : perFacRaw;
    const capped = r.capPerFacility ? Math.min(r.capPerFacility, floored) : floored;
    return Math.round(capped * fac * 100) / 100;
  }
  if (r.unit === "per_facility") return Math.round(rate * fac * 100) / 100;
  if (r.unit === "per_user") return Math.round(rate * fac * 100) / 100; // assumes 1 admin seat per facility baseline
  return Math.round(rate * 100) / 100;
}

export function formatMoney(n: number): string {
  return `$${n.toLocaleString("en-US", { maximumFractionDigits: n % 1 === 0 ? 0 : 2 })}`;
}
export function middleRange(input: EstimateInputs): { low: number; high: number; sampleCount: number } {
  const vals = items.map((it) => estimateMonthly(it, input)).filter((v): v is number => v !== null && v > 0).sort((a, b) => a - b);
  if (vals.length === 0) return { low: 0, high: 0, sampleCount: 0 };
  return { low: vals[Math.floor(vals.length * 0.2)], high: vals[Math.min(vals.length - 1, Math.floor(vals.length * 0.8))], sampleCount: vals.length };
}
export function logoPath(slug: string): string { return `/media/items/logos/${slug}.png`; }
export function previewPath(slug: string): string { return `/media/items/previews/${slug}.jpg`; }
