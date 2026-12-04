import { InsightArticle } from "./types";

export const INSIGHTS: InsightArticle[] = [
  {
    slug: "grid-scale-bess-integration-considerations",
    title: "[Draft] Key Engineering Considerations for Utility-Scale BESS Grid Integration",
    category: "Battery Energy Storage",
    publishedDate: "2026-11-18",
    isDraft: true,
    summary:
      "An overview of power conversion matching, medium-voltage step-up transformation, thermal management, and fire suppression coordination in containerized energy storage deployments.",
    image: "/images/segments/bess-facility.jpg",
    content: [
      "Editorial Notice: This article is marked as draft content prepared as a structural placeholder until official Emerald Energies Infrastructure technical publications are released.",
      "Deploying utility-scale Battery Energy Storage Systems (BESS) requires seamless coordination between electrochemical storage racks, Power Conversion Systems (PCS), step-up transformers, and medium-voltage protection switchgear.",
      "Early alignment on operating DC voltage ranges, inverter cooling configurations, and site ambient conditions helps project developers avoid balance-of-system bottlenecks during procurement and commissioning.",
      "Equally critical is separating individual component specifications—such as Battery Management Systems (BMS), HVAC units, and fire suppression modules—from turnkey containerized system requirements so procurement packages remain transparent and verifiable.",
    ],
  },
  {
    slug: "n-type-topcon-hjt-commercial-solar-selection",
    title: "[Draft] Selecting Between Monocrystalline TOPCon, Bifacial, and HJT Modules for C&I Projects",
    category: "Solar Industry Updates",
    publishedDate: "2026-11-05",
    isDraft: true,
    summary:
      "Comparing module architectures, mounting geometry, and balance-of-system voltage planning for commercial rooftop and ground-mounted photovoltaic installations.",
    image: "/images/products/solar-pv-module.jpg",
    content: [
      "Editorial Notice: This article is marked as draft content prepared as a structural placeholder until official Emerald Energies Infrastructure technical publications are released.",
      "Commercial and industrial solar developers evaluate photovoltaic modules not solely on nameplate wattage, but on structural compatibility, string voltage behavior, and long-term reliability under local environmental conditions.",
      "Bifacial modules paired with elevated ground-mount or reflective commercial roofs require careful mounting rail selection and inverter MPPT current-rating verification.",
      "Standardizing technical specification review against verified manufacturer datasheets ensures predictable procurement across multi-site commercial portfolios.",
    ],
  },
  {
    slug: "medium-voltage-switchgear-substation-reliability",
    title: "[Draft] Medium Voltage Switchgear & Transformer Coordination in Renewable Substations",
    category: "Power Infrastructure",
    publishedDate: "2026-10-22",
    isDraft: true,
    summary:
      "Reviewing breaking capacity, protection relay settings, and cooling configurations for collector substations serving solar and hybrid power plants.",
    image: "/images/segments/power-infrastructure.jpg",
    content: [
      "Editorial Notice: This article is marked as draft content prepared as a structural placeholder until official Emerald Energies Infrastructure technical publications are released.",
      "Collector substations bridge distributed DC/AC generation blocks with utility transmission and distribution grids. Reliable operation depends on accurately matching transformer impedance and cooling methods with medium-voltage switchgear fault ratings.",
      "Clear separation of protection zones through properly specified circuit breakers, disconnect switches, surge protection devices, and protection relays helps isolate faults quickly and safeguard capital equipment.",
    ],
  },
  {
    slug: "hybrid-renewable-industrial-microgrids",
    title: "[Draft] Integrating Solar, Storage, and Power Distribution for Industrial Facilities",
    category: "Renewable Energy Insights",
    publishedDate: "2026-10-10",
    isDraft: true,
    summary:
      "How industrial and mining facilities align behind-the-meter solar generation and energy storage with existing low and medium voltage distribution infrastructure.",
    image: "/images/industries/manufacturing.jpg",
    content: [
      "Editorial Notice: This article is marked as draft content prepared as a structural placeholder until official Emerald Energies Infrastructure technical publications are released.",
      "Industrial operations increasingly combine on-site solar PV with battery energy storage to manage peak loads and enhance supply continuity.",
      "Successful integration begins at the main switchroom—evaluating existing switchgear capacity, transformer loading, earthing integrity, and control interlocks before specifying generation and storage hardware.",
    ],
  },
  {
    slug: "dc-balance-of-system-safety-standards",
    title: "[Draft] Balance-of-System Integrity: Combiner Boxes, Solar Cabling, and Surge Protection",
    category: "Industry Developments",
    publishedDate: "2026-09-28",
    isDraft: true,
    summary:
      "Why enclosure ingress protection, XLPO cable sizing, and DC surge arresters play a decisive role in long-term photovoltaic plant safety.",
    image: "/images/products/combiner-box.jpg",
    content: [
      "Editorial Notice: This article is marked as draft content prepared as a structural placeholder until official Emerald Energies Infrastructure technical publications are released.",
      "While PV modules and inverters receive the majority of attention, balance-of-system components—DC combiner boxes, PV junction boxes, XLPO solar cables, and MC4-compatible connectors—govern day-to-day electrical reliability in the field.",
      "Specifying appropriately rated enclosures, verified conductor cross-sections, and coordinated DC surge protection reduces thermal stress and simplifies maintenance access.",
    ],
  },
  {
    slug: "emerald-energies-digital-catalogue-launch",
    title: "[Draft] Emerald Energies Infrastructure Establishes Structured Digital Product Catalogue",
    category: "Company Announcements",
    publishedDate: "2026-09-15",
    isDraft: true,
    summary:
      "Announcement overview introducing our structured product discovery platform spanning Categories A through J across solar, BESS, and power infrastructure.",
    image: "/images/hero/solar-substation-hero.jpg",
    content: [
      "Editorial Notice: This announcement is marked as draft content pending official corporate release details.",
      "Emerald Energies Infrastructure has structured its digital product catalogue to help engineering teams, EPC contractors, and procurement specialists locate equipment across ten core categories—from Solar PV Modules and Inverters to Transformers, Switchgear, and complete Battery Energy Storage Systems.",
      "All technical specification tables are maintained in a datasheet-ready format and linked directly to project inquiry and quote request workflows.",
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((a) => a.slug === slug);
}
