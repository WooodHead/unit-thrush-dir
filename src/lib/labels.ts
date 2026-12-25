import type { CategoryId, PricingModel, RateCard } from "./catalog";
import type { Messages } from "./i18n/en";
export function catLabel(cat: CategoryId, m: Messages): string {
  if (cat === "facility-mgmt") return m.catFacility;
  if (cat === "gates-locks") return m.catGates;
  if (cat === "websites-auctions") return m.catWebsites;
  if (cat === "billing-ops") return m.catBilling;
  return m.catOss;
}
export function modelLabel(model: PricingModel, m: Messages): string {
  if (model === "commercial") return m.modelCommercial;
  if (model === "freemium") return m.modelFreemium;
  if (model === "oss") return m.modelOss;
  return m.modelQuote;
}
export function unitLabel(rate: RateCard | null, model: PricingModel, m: Messages): string {
  if (model === "oss") return m.modelOss;
  if (!rate) return m.unitQuote;
  if (rate.unit === "per_unit") return m.unitPerUnit;
  if (rate.unit === "per_facility") return m.unitPerFacility;
  if (rate.unit === "per_user") return m.unitPerUser;
  return m.unitFlatTier;
}
