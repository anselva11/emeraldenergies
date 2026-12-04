export const SITE_INFO = {
  companyName: "Emerald Energies Infrastructure",
  shortName: "Emerald Energies",
  tagline: "Engineering a Sustainable Energy Future.",
  positioning:
    "An integrated energy infrastructure and renewable energy solutions provider specializing in the supply, distribution, engineering, and development of energy systems and electrical infrastructure.",
  pricingNotice: "Contact us for pricing and availability.",
  contactPlaceholders: {
    email: "emeraldenergies@gmail.com",
    salesEmail: "emeraldenergies@gmail.com",
    phone: "0881024184996",
    headquarters: "Jakarta, Indonesia",
    businessHours: "[Standard Business Hours — Editable Placeholder]",
    socialNotice: "[Official corporate social profiles will be linked upon confirmation]",
  },
  legal: {
    copyrightYear: "2026",
    copyrightOwner: "Emerald Energies Infrastructure",
  },
} as const;

export const WHY_EMERALD_STRENGTHS = [
  {
    title: "Comprehensive Product Portfolio",
    description:
      "Unified access to photovoltaic modules, inverters, structural mounting, transformers, switchgear, and battery energy storage systems across utility, commercial, and industrial specifications.",
  },
  {
    title: "Global Supply Network",
    description:
      "Structured international sourcing and procurement channels connecting verified equipment manufacturers with project sites and regional distribution requirements.",
  },
  {
    title: "Engineering-Oriented Solutions",
    description:
      "Technical specification alignment, electrical system integration, and equipment matching tailored to project operating conditions and grid requirements.",
  },
  {
    title: "Reliable Procurement Capabilities",
    description:
      "Disciplined specification verification, manufacturer coordination, and staged project procurement designed to support industrial delivery schedules.",
  },
  {
    title: "Long-Term Customer Partnerships",
    description:
      "Dedicated commercial and technical support extending from initial equipment selection and project engineering through commissioning and lifecycle operation.",
  },
] as const;

export const BUSINESS_SEGMENTS = [
  {
    title: "Solar Power Systems",
    slug: "/solutions/solar-power-solutions",
    description:
      "Utility-scale, commercial, industrial, and rooftop photovoltaic equipment and engineered solar generation packages.",
    image: "/images/segments/solar-systems.jpg",
  },
  {
    title: "Power Infrastructure",
    slug: "/solutions/electrical-power-infrastructure",
    description:
      "Transformers, medium and low voltage switchgear, substations, and circuit protection equipment for resilient power distribution.",
    image: "/images/segments/power-infrastructure.jpg",
  },
  {
    title: "Battery Energy Storage Systems",
    slug: "/solutions/battery-energy-storage-solutions",
    description:
      "Modular battery components and containerized BESS solutions for grid stability, peak shaving, and renewable firming.",
    image: "/images/segments/bess-facility.jpg",
  },
  {
    title: "Renewable Energy Solutions",
    slug: "/solutions/renewable-energy-integration",
    description:
      "Integrated wind, solar, hydropower, and hybrid clean energy architectures engineered for seamless grid interconnection.",
    image: "/images/segments/renewable-integration.jpg",
  },
  {
    title: "Engineering & Project Services",
    slug: "/services",
    description:
      "Technical procurement, engineering design, EPC delivery, electrical installation, commissioning, and operation support.",
    image: "/images/segments/engineering-epc.jpg",
  },
] as const;
