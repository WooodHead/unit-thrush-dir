export interface ComparePair { slug: string; a: string; b: string; title: string; focus: string; }
export interface BudgetScenario { slug: string; title: string; persona: string; units: number; facilities: number; cycle: "annual" | "monthly"; }
export interface GuideMeta { slug: string; title: string; summary: string; }

export const COMPARE_PAIRS: ComparePair[] = [
  {
    "slug": "unittrac-vs-quikstor",
    "a": "unittrac",
    "b": "quikstor",
    "title": "Unit Trac vs QuikStor (2026 Pricing)",
    "focus": "$0.70/unit min $30 vs $1/unit cap $295"
  },
  {
    "slug": "unittrac-vs-storagefacilitycreator",
    "a": "unittrac",
    "b": "storagefacilitycreator",
    "title": "Unit Trac vs Storage Facility Creator (2026 Pricing)",
    "focus": "$0.70/unit scaling vs $75/site flat"
  },
  {
    "slug": "unittrac-vs-storeganise",
    "a": "unittrac",
    "b": "storeganise",
    "title": "Unit Trac vs Storeganise (2026 Pricing)",
    "focus": "Pay-per-unit vs $90/site starting tier"
  },
  {
    "slug": "unittrac-vs-ccstorage",
    "a": "unittrac",
    "b": "ccstorage",
    "title": "Unit Trac vs CCStorage (2026 Pricing)",
    "focus": "$0.70/unit software vs $0+processing"
  },
  {
    "slug": "unittrac-vs-easystorage",
    "a": "unittrac",
    "b": "easystorage",
    "title": "Unit Trac vs Easy Storage Solutions (2026 Pricing)",
    "focus": "Published $0.70/unit vs custom quote"
  },
  {
    "slug": "quikstor-vs-storagefacilitycreator",
    "a": "quikstor",
    "b": "storagefacilitycreator",
    "title": "QuikStor vs Storage Facility Creator (2026 Pricing)",
    "focus": "$295 cap/site vs $75 flat/site"
  },
  {
    "slug": "quikstor-vs-storeganise",
    "a": "quikstor",
    "b": "storeganise",
    "title": "QuikStor vs Storeganise (2026 Pricing)",
    "focus": "Unit cap vs multi-site cloud tiers"
  },
  {
    "slug": "quikstor-vs-ccstorage",
    "a": "quikstor",
    "b": "ccstorage",
    "title": "QuikStor vs CCStorage (2026 Pricing)",
    "focus": "Capped unit fee vs $99 website bundle"
  },
  {
    "slug": "storagefacilitycreator-vs-storeganise",
    "a": "storagefacilitycreator",
    "b": "storeganise",
    "title": "Storage Facility Creator vs Storeganise (2026 Pricing)",
    "focus": "$75 flat/site vs $90+ scaling"
  },
  {
    "slug": "storagefacilitycreator-vs-ccstorage",
    "a": "storagefacilitycreator",
    "b": "ccstorage",
    "title": "Storage Facility Creator vs CCStorage (2026 Pricing)",
    "focus": "$75 all-in vs $0 + $99 website"
  },
  {
    "slug": "storeganise-vs-sitelink",
    "a": "storeganise",
    "b": "sitelink",
    "title": "Storeganise vs SiteLink by Storable (2026 Pricing)",
    "focus": "Published $90+ vs enterprise quote"
  },
  {
    "slug": "ccstorage-vs-storagely",
    "a": "ccstorage",
    "b": "storagely",
    "title": "CCStorage vs Storagely (2026 Pricing)",
    "focus": "$99 website+software vs $99 site"
  },
  {
    "slug": "unittrac-vs-sitelink",
    "a": "unittrac",
    "b": "sitelink",
    "title": "Unit Trac vs SiteLink by Storable (2026 Pricing)",
    "focus": "No-contract $0.70/u vs Storable quote"
  },
  {
    "slug": "unittrac-vs-storedge",
    "a": "unittrac",
    "b": "storedge",
    "title": "Unit Trac vs storEDGE (2026 Pricing)",
    "focus": "Simple floor pricing vs suite quote"
  },
  {
    "slug": "ironwifi-ss-vs-spotipo-ss",
    "a": "ironwifi-ss",
    "b": "spotipo-ss",
    "title": "IronWifi vs Spotipo (2026 Pricing)",
    "focus": "$13/AP ($65 min) vs $59/loc portal"
  },
  {
    "slug": "authnet-ss-vs-stripe-ss",
    "a": "authnet-ss",
    "b": "stripe-ss",
    "title": "Authorize.net vs Stripe (2026 Pricing)",
    "focus": "$25/mo gateway vs quote/pay-as-go"
  },
  {
    "slug": "slicktext-ss-vs-simpletexting-ss",
    "a": "slicktext-ss",
    "b": "simpletexting-ss",
    "title": "SlickText vs SimpleTexting (2026 Pricing)",
    "focus": "$29/mo 500 SMS vs $33.20/mo annual"
  },
  {
    "slug": "docusign-ss-vs-pandadoc-ss",
    "a": "docusign-ss",
    "b": "pandadoc-ss",
    "title": "Docusign vs PandaDoc (2026 Pricing)",
    "focus": "$11 Personal vs $19/seat Starter"
  },
  {
    "slug": "brevo-ss-vs-mailchimp-ss",
    "a": "brevo-ss",
    "b": "mailchimp-ss",
    "title": "Brevo vs Mailchimp (2026 Pricing)",
    "focus": "$9/mo Starter vs $13 Essentials"
  },
  {
    "slug": "zendesk-ss-vs-helpscout-ss",
    "a": "zendesk-ss",
    "b": "helpscout-ss",
    "title": "Zendesk vs Help Scout (2026 Pricing)",
    "focus": "$19/agent Support vs $25 Standard"
  },
  {
    "slug": "crisp-ss-vs-helpscout-ss",
    "a": "crisp-ss",
    "b": "helpscout-ss",
    "title": "Crisp vs Help Scout (2026 Pricing)",
    "focus": "$45 workspace flat vs $25/user"
  },
  {
    "slug": "openphone-ss-vs-nextiva-ss",
    "a": "openphone-ss",
    "b": "nextiva-ss",
    "title": "Quo (OpenPhone) vs Nextiva (2026 Pricing)",
    "focus": "$15 Quo Starter vs $10 Nextiva Go"
  },
  {
    "slug": "nextiva-ss-vs-dialpad-ss",
    "a": "nextiva-ss",
    "b": "dialpad-ss",
    "title": "Nextiva vs Dialpad (2026 Pricing)",
    "focus": "$10 phone line vs $39 Essentials"
  },
  {
    "slug": "deputy-ss-vs-homebase-ss",
    "a": "deputy-ss",
    "b": "homebase-ss",
    "title": "Deputy vs Homebase (2026 Pricing)",
    "focus": "$5/user shifts vs $30/location"
  },
  {
    "slug": "deputy-ss-vs-wheniwork-ss",
    "a": "deputy-ss",
    "b": "wheniwork-ss",
    "title": "Deputy vs When I Work (2026 Pricing)",
    "focus": "$5/user Core vs $2.50 Essentials"
  },
  {
    "slug": "homebase-ss-vs-wheniwork-ss",
    "a": "homebase-ss",
    "b": "wheniwork-ss",
    "title": "Homebase vs When I Work (2026 Pricing)",
    "focus": "$30/loc unlimited vs $2.50/user"
  },
  {
    "slug": "cal-com-ss-vs-calendly-ss",
    "a": "cal-com-ss",
    "b": "calendly-ss",
    "title": "Cal.com vs Calendly (2026 Pricing)",
    "focus": "$12 Teams vs $10 Standard"
  },
  {
    "slug": "acuity-ss-vs-setmore-ss",
    "a": "acuity-ss",
    "b": "setmore-ss",
    "title": "Acuity Scheduling vs Setmore (2026 Pricing)",
    "focus": "$16 flat tier vs $5/user Pro"
  },
  {
    "slug": "webflow-ss-vs-framer-ss",
    "a": "webflow-ss",
    "b": "framer-ss",
    "title": "Webflow vs Framer (2026 Pricing)",
    "focus": "$15 Basic site vs $10 Basic site"
  },
  {
    "slug": "sortly-ss-vs-snipe-it-oss",
    "a": "sortly-ss",
    "b": "snipe-it-oss",
    "title": "Sortly vs Snipe-IT (2026 Pricing)",
    "focus": "Cloud $24/mo vs self-hosted AGPL"
  }
];

export const BUDGET_SCENARIOS: BudgetScenario[] = [
  {
    "slug": "micro-40u-annual",
    "title": "40-Unit Rural Lot (Annual)",
    "persona": "Tests Unit Trac $30/facility minimum floor",
    "units": 40,
    "facilities": 1,
    "cycle": "annual"
  },
  {
    "slug": "micro-40u-monthly",
    "title": "40-Unit Rural Lot (Monthly)",
    "persona": "Low-overhead unmanned starter lot",
    "units": 40,
    "facilities": 1,
    "cycle": "monthly"
  },
  {
    "slug": "small-75u-annual",
    "title": "75-Unit Neighborhood Site (Annual)",
    "persona": "QuikStor $75 matches flat-rate rivals",
    "units": 75,
    "facilities": 1,
    "cycle": "annual"
  },
  {
    "slug": "small-100u-annual",
    "title": "100-Unit Starter Facility (Annual)",
    "persona": "Classic independent single-site benchmark",
    "units": 100,
    "facilities": 1,
    "cycle": "annual"
  },
  {
    "slug": "small-100u-monthly",
    "title": "100-Unit Starter Facility (Monthly)",
    "persona": "Flexible monthly cashflow check at 100 units",
    "units": 100,
    "facilities": 1,
    "cycle": "monthly"
  },
  {
    "slug": "seed-150u-annual",
    "title": "150-Unit Drive-Up Facility (Annual)",
    "persona": "Per-unit crosses $105\u2013$150 vs $75 flat",
    "units": 150,
    "facilities": 1,
    "cycle": "annual"
  },
  {
    "slug": "seed-200u-annual",
    "title": "200-Unit Local Facility (Annual)",
    "persona": "Unit Trac $140 vs QuikStor $200",
    "units": 200,
    "facilities": 1,
    "cycle": "annual"
  },
  {
    "slug": "mid-250u-annual",
    "title": "250-Unit Core Facility (Annual)",
    "persona": "Primary benchmark for owner-operators",
    "units": 250,
    "facilities": 1,
    "cycle": "annual"
  },
  {
    "slug": "mid-250u-monthly",
    "title": "250-Unit Core Facility (Monthly)",
    "persona": "Annual vs monthly check at 250 units",
    "units": 250,
    "facilities": 1,
    "cycle": "monthly"
  },
  {
    "slug": "mid-295u-annual",
    "title": "295-Unit Cap Threshold (Annual)",
    "persona": "Exact QuikStor $295/facility cap crossover",
    "units": 295,
    "facilities": 1,
    "cycle": "annual"
  },
  {
    "slug": "mid-350u-annual",
    "title": "350-Unit Climate-Controlled Site (Annual)",
    "persona": "QuikStor holds at $295 while uncapped grows",
    "units": 350,
    "facilities": 1,
    "cycle": "annual"
  },
  {
    "slug": "mid-421u-annual",
    "title": "421-Unit Crossover Site (Annual)",
    "persona": "Unit Trac $0.70 equals QuikStor $295 cap",
    "units": 421,
    "facilities": 1,
    "cycle": "annual"
  },
  {
    "slug": "large-500u-annual",
    "title": "500-Unit Flagship Site (Annual)",
    "persona": "QuikStor saves vs uncapped per-unit fees",
    "units": 500,
    "facilities": 1,
    "cycle": "annual"
  },
  {
    "slug": "large-500u-monthly",
    "title": "500-Unit Flagship Site (Monthly)",
    "persona": "Large single-site monthly budget test",
    "units": 500,
    "facilities": 1,
    "cycle": "monthly"
  },
  {
    "slug": "large-750u-annual",
    "title": "750-Unit Multi-Building Hub (Annual)",
    "persona": "High-density urban self-storage facility",
    "units": 750,
    "facilities": 1,
    "cycle": "annual"
  },
  {
    "slug": "large-1000u-annual",
    "title": "1,000-Unit Single Campus (Annual)",
    "persona": "Stress test vs enterprise quote suites",
    "units": 1000,
    "facilities": 1,
    "cycle": "annual"
  },
  {
    "slug": "duo-200u-2f-annual",
    "title": "2-Site Operator \u00b7 200 Units (Annual)",
    "persona": "Small dual-lot portfolio (100u/site avg)",
    "units": 200,
    "facilities": 2,
    "cycle": "annual"
  },
  {
    "slug": "duo-400u-2f-annual",
    "title": "2-Site Operator \u00b7 400 Units (Annual)",
    "persona": "Per-facility fees double across 2 sites",
    "units": 400,
    "facilities": 2,
    "cycle": "annual"
  },
  {
    "slug": "duo-600u-2f-annual",
    "title": "2-Site Operator \u00b7 600 Units (Annual)",
    "persona": "Tests two QuikStor $295 caps ($590 total)",
    "units": 600,
    "facilities": 2,
    "cycle": "annual"
  },
  {
    "slug": "trio-600u-3f-annual",
    "title": "3-Site Regional Brand \u00b7 600 Units (Annual)",
    "persona": "Mid-size portfolio at 200u per facility",
    "units": 600,
    "facilities": 3,
    "cycle": "annual"
  },
  {
    "slug": "trio-900u-3f-annual",
    "title": "3-Site Regional Brand \u00b7 900 Units (Annual)",
    "persona": "300u/site cap and multi-site phone fees",
    "units": 900,
    "facilities": 3,
    "cycle": "annual"
  },
  {
    "slug": "quad-1200u-4f-annual",
    "title": "4-Site Portfolio \u00b7 1,200 Units (Annual)",
    "persona": "Portfolio software spend per unit",
    "units": 1200,
    "facilities": 4,
    "cycle": "annual"
  },
  {
    "slug": "chain-1500u-5f-annual",
    "title": "5-Site Chain \u00b7 1,500 Units (Annual)",
    "persona": "Regional chain comparing flat vs capped",
    "units": 1500,
    "facilities": 5,
    "cycle": "annual"
  },
  {
    "slug": "net-2400u-8f-annual",
    "title": "8-Site Network \u00b7 2,400 Units (Annual)",
    "persona": "Scale comparison vs Storable/Yardi quotes",
    "units": 2400,
    "facilities": 8,
    "cycle": "annual"
  }
];

export const GUIDES: GuideMeta[] = [
  {
    "slug": "self-storage-management-software-pricing-2026",
    "title": "Self-Storage Management Software Pricing Guide (2026)",
    "summary": "Compares per-unit floors, facility caps, flat-site rates, and quote-only suites across Unit Trac, QuikStor, Storage Facility Creator, Storeganise, CCStorage, SiteLink, and storEDGE."
  },
  {
    "slug": "storage-gates-locks-and-kiosk-fees-2026",
    "title": "Smart Gates, Locks, Wi-Fi & Kiosk Add-On Cost Guide (2026)",
    "summary": "Breaks down recurring gate integration, cloud Wi-Fi, access-control hardware partnerships, and unmanned kiosk software costs alongside core storage management fees."
  },
  {
    "slug": "storage-websites-sms-and-billing-stack-2026",
    "title": "Storage Websites, SMS Alerts & Tenant Billing Stack (2026)",
    "summary": "Models full companion costs for rental websites, payment gateways, SMS reminders, phone lines, e-signatures, accounting, and shift scheduling at 100, 250, and 3-site scales."
  },
  {
    "slug": "open-source-storage-inventory-and-billing-audit-2026",
    "title": "Open-Source Storage, Asset & Billing Repo Audit (2026)",
    "summary": "Reviews 16 surviving clean-SPDX GitHub repos, notes 2 media-skipped repos and excluded medical OpenEMR, and documents 8 NOASSERTION/stale projects."
  }
];
