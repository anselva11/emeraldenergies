import { SolutionItem } from "./types";

export const SOLUTIONS: SolutionItem[] = [
  {
    slug: "solar-power-solutions",
    title: "Solar Power Solutions",
    shortTitle: "Solar Power",
    tagline: "Utility-scale, commercial, industrial, and rooftop solar applications.",
    description:
      "End-to-end photovoltaic equipment supply and system architectures engineered for reliable solar generation across ground-mounted, commercial rooftop, and industrial self-consumption installations.",
    image: "/images/segments/solar-systems.jpg",
    overview:
      "Emerald Energies Infrastructure supplies matched photovoltaic modules, string and central inverters, structural mounting systems, DC/AC combiner assemblies, and step-up transformation equipment configured to project-specific irradiance, grid voltage, and structural load criteria.",
    applications: [
      "Utility-scale ground-mounted photovoltaic power plants",
      "Commercial and industrial (C&I) rooftop solar arrays",
      "Industrial captive generation and behind-the-meter solar",
      "Carport, logistics hub, and distributed solar deployments",
    ],
    keyComponents: [
      "Monocrystalline TOPCon, Bifacial, and HJT Solar PV Modules",
      "String, Central, Hybrid, and Utility-Scale Solar Inverters",
      "Fixed-Tilt Ground, Rooftop, and Single-Axis Tracking Structures",
      "DC/AC Combiner Boxes, XLPO Solar Cables, and MC4 Connectors",
    ],
    engineeringScope: [
      "Equipment sizing and electrical string configuration alignment",
      "DC/AC ratio optimization and inverter-to-transformer matching",
      "Structural mounting compatibility assessment",
      "Grid interconnection equipment specification",
    ],
    relatedCategorySlugs: [
      "solar-pv-modules",
      "solar-inverters",
      "solar-mounting-structures",
      "combiner-junction-boxes",
      "solar-cables-connectors",
    ],
  },
  {
    slug: "battery-energy-storage-solutions",
    title: "Battery Energy Storage Solutions",
    shortTitle: "Battery Energy Storage",
    tagline: "Containerized storage, renewable integration, peak shaving, and backup applications.",
    description:
      "Modular battery components and integrated containerized BESS solutions engineered to enhance grid stability, shift renewable generation, manage peak demand, and deliver resilient backup capacity.",
    image: "/images/segments/bess-facility.jpg",
    overview:
      "Whether supplying individual battery racks, power conversion systems, and thermal management units or delivering complete containerized BESS enclosures with medium-voltage transformers and switchgear, Emerald Energies Infrastructure structures storage packages around project safety, dispatch profile, and lifecycle reliability.",
    applications: [
      "Utility-scale grid stabilization and frequency support",
      "Renewable generation time-shifting and curtailment reduction",
      "Commercial and industrial peak shaving and demand-charge management",
      "Critical facility backup power and hybrid microgrid operation",
    ],
    keyComponents: [
      "Containerized BESS & Lithium-Ion Battery Systems (Integrated Solutions)",
      "Battery Modules, Battery Racks & Battery Management Systems (BMS)",
      "Power Conversion Systems (PCS) & Energy Management Systems (EMS)",
      "HVAC Cooling, Fire Suppression, BESS Transformers & Switchgear",
    ],
    engineeringScope: [
      "Power (MW) and energy duration (MWh) architecture sizing",
      "Thermal management and fire suppression subsystem coordination",
      "PCS-to-MV transformer and switchgear protection integration",
      "EMS dispatch interface alignment for solar-plus-storage plants",
    ],
    relatedCategorySlugs: [
      "bess",
      "transformers",
      "electrical-protection-switchgear",
    ],
  },
  {
    slug: "electrical-power-infrastructure",
    title: "Electrical Power Infrastructure",
    shortTitle: "Electrical Infrastructure",
    tagline: "Substations, transformers, power distribution, and electrical protection.",
    description:
      "High-reliability transformers, medium and low voltage switchgear, busbar networks, and protective apparatus supporting electrical transmission, substation build-outs, and industrial power distribution.",
    image: "/images/segments/power-infrastructure.jpg",
    overview:
      "Reliable electrical infrastructure forms the backbone of power generation and industrial facilities. Emerald Energies Infrastructure provides core electrical transformation, switching, protection, earthing, and distribution equipment coordinated to meet utility and industrial standards.",
    applications: [
      "Step-up and step-down electrical substations",
      "Utility medium-voltage and low-voltage distribution networks",
      "Industrial plant main switchrooms and motor control distribution",
      "Grid interconnection bays for renewable generation facilities",
    ],
    keyComponents: [
      "Oil-Immersed, Dry-Type, Pad-Mounted, and Power Transformers",
      "Medium Voltage Switchgear, Ring Main Units (RMU), and LV Switchgear",
      "Circuit Breakers, Protection Relays, Surge Arresters, and Fuses",
      "Busbar Systems, Grounding & Earthing, and Lightning Protection",
    ],
    engineeringScope: [
      "Single-line equipment alignment and voltage class coordination",
      "Switchgear fault-rating and breaking-capacity specification",
      "Substation transformer cooling and impedance selection",
      "Earthing and surge protection equipment specification",
    ],
    relatedCategorySlugs: [
      "transformers",
      "electrical-protection-switchgear",
      "power-infrastructure-equipment",
    ],
  },
  {
    slug: "renewable-energy-integration",
    title: "Renewable Energy Integration",
    shortTitle: "Renewable Integration",
    tagline: "Integration of renewable generation with electrical infrastructure and energy storage.",
    description:
      "Coordinated electrical and control architectures uniting solar, wind, hydro, and other renewable generation assets with energy storage and utility-grade power infrastructure.",
    image: "/images/segments/renewable-integration.jpg",
    overview:
      "Connecting variable renewable generation to existing electrical networks requires seamless alignment between generation equipment, power conversion, energy storage, and substation protection. Emerald Energies Infrastructure bridges generation hardware and grid infrastructure into unified, operable systems.",
    applications: [
      "Hybrid solar, wind, and BESS co-located power plants",
      "Grid-tied renewable generation interconnection stations",
      "Off-grid and weak-grid industrial hybrid power systems",
      "Multi-source renewable energy control and dispatch coordination",
    ],
    keyComponents: [
      "Renewable Generation Equipment (Solar, Wind, Hydro, Biomass, Geothermal)",
      "Renewable Energy Control Systems & Energy Management Systems (EMS)",
      "Utility-Scale Inverters, PCS, and Step-Up Power Transformers",
      "Medium Voltage Switchgear, Protection Relays, and Ring Main Units",
    ],
    engineeringScope: [
      "Multi-source generation and storage electrical coupling",
      "Reactive power, voltage regulation, and grid code interface planning",
      "Protection relay coordination across generation and tie-in bays",
      "SCADA/EMS telemetry and plant-level control integration",
    ],
    relatedCategorySlugs: [
      "renewable-energy-equipment",
      "bess",
      "solar-inverters",
      "electrical-protection-switchgear",
    ],
  },
  {
    slug: "industrial-energy-solutions",
    title: "Industrial Energy Solutions",
    shortTitle: "Industrial Energy",
    tagline: "Power systems and electrical equipment for industrial facilities.",
    description:
      "Resilient on-site power generation, electrical distribution equipment, and energy storage tailored to continuous-operation manufacturing, processing, and resource facilities.",
    image: "/images/industries/manufacturing.jpg",
    overview:
      "Industrial facilities require uninterrupted power quality, safe fault-protected distribution, and predictable energy sourcing. Emerald Energies Infrastructure supplies electrical distribution panels, transformers, switchgear, and behind-the-meter solar-plus-storage systems designed for heavy industrial environments.",
    applications: [
      "Manufacturing plants and heavy industrial production lines",
      "Cold-storage, warehousing, and automated logistics centers",
      "Industrial parks and private electrical distribution networks",
      "Remote processing and extraction sites requiring hybrid power",
    ],
    keyComponents: [
      "Low & Medium Voltage Switchgear and Power Distribution Panels",
      "Industrial Dry-Type and Oil-Immersed Distribution Transformers",
      "Commercial & Industrial Rooftop / Ground Solar PV Systems",
      "Peak-Shaving & Backup Battery Energy Storage Systems (BESS)",
    ],
    engineeringScope: [
      "Facility load profile review and electrical distribution equipment sizing",
      "Behind-the-meter solar and BESS integration with existing switchboards",
      "Industrial protection coordination, earthing, and surge protection",
      "Equipment procurement staging aligned with plant shutdown schedules",
    ],
    relatedCategorySlugs: [
      "power-infrastructure-equipment",
      "electrical-protection-switchgear",
      "transformers",
      "bess",
      "solar-pv-modules",
    ],
  },
];

export function getSolutionBySlug(slug: string): SolutionItem | undefined {
  return SOLUTIONS.find((s) => s.slug === slug);
}
