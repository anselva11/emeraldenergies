import { ServiceItem } from "./types";

export const SERVICES: ServiceItem[] = [
  {
    id: "product-supply-distribution",
    title: "Product Supply & Distribution",
    classification: "Product Supply & Procurement",
    summary:
      "Direct supply of solar, battery energy storage, and electrical power infrastructure equipment for projects and distributors.",
    description:
      "Structured supply and distribution of photovoltaic modules, inverters, mounting structures, transformers, switchgear, cables, and BESS hardware sourced to project specifications.",
    scopeItems: [
      "Bill-of-materials consolidation across multiple electrical and solar product lines",
      "Standard and project-configured equipment supply from verified manufacturers",
      "Coordination of technical datasheets and compliance documentation prior to dispatch",
    ],
    availabilityNote: "Core Product Supply Offering — Contact our commercial team for specification matching and availability.",
  },
  {
    id: "international-procurement",
    title: "International Procurement",
    classification: "Product Supply & Procurement",
    summary:
      "Cross-border sourcing, manufacturer coordination, and export-ready logistics preparation for energy infrastructure equipment.",
    description:
      "Dedicated international sourcing connecting industrial and utility buyers with qualified global equipment manufacturers across solar, BESS, and power infrastructure categories.",
    scopeItems: [
      "Supplier qualification alignment and factory specification verification",
      "Multi-vendor consolidation for export packaging and freight scheduling",
      "Commercial documentation and incoterm-aligned delivery coordination",
    ],
    availabilityNote: "Available Procurement Service — Scope tailored to destination country and project schedule.",
  },
  {
    id: "project-procurement",
    title: "Project Procurement",
    classification: "Product Supply & Procurement",
    summary:
      "Phased procurement planning and equipment staging aligned with construction and installation milestones.",
    description:
      "End-to-end procurement management designed for EPC contractors, developers, and industrial buyers executing multi-package energy infrastructure builds.",
    scopeItems: [
      "Long-lead equipment scheduling for transformers, switchgear, and BESS",
      "Sequenced delivery coordination matched to civil and electrical site readiness",
      "Technical submittal packages for owner and consultant approval",
    ],
    availabilityNote: "Available Procurement Service — Managed per project bill of materials and timeline.",
  },
  {
    id: "engineering-design",
    title: "Engineering & Design",
    classification: "Engineering, Project Delivery & Lifecycle Services",
    summary:
      "Electrical system architecture, equipment sizing, and technical specification engineering for solar, storage, and distribution projects.",
    description:
      "Engineering-oriented technical support covering system configuration, equipment compatibility analysis, electrical single-line alignment, and balance-of-system specification.",
    scopeItems: [
      "Solar PV array, inverter, and string protection configuration design",
      "BESS capacity, PCS, transformer, and switchgear interface engineering",
      "Electrical load, voltage-level, and protection coordination specification",
    ],
    availabilityNote: "Qualified Engineering Scope — Delivered in coordination with licensed project engineering partners where required by local jurisdiction.",
  },
  {
    id: "epc",
    title: "Engineering, Procurement & Construction (EPC)",
    classification: "Engineering, Project Delivery & Lifecycle Services",
    summary:
      "Integrated turnkey delivery encompassing engineering, equipment procurement, and site construction coordination.",
    description:
      "Coordinated EPC execution models combining Emerald Energies Infrastructure equipment supply with structured engineering and construction management for commercial, industrial, and utility energy projects.",
    scopeItems: [
      "Single-point accountability across engineering, equipment supply, and construction",
      "Site civil, structural mounting, and electrical balance-of-plant coordination",
      "Quality assurance, schedule tracking, and handover documentation",
    ],
    availabilityNote: "Project-Qualified Delivery — Subject to project location, scale, and technical scope review.",
  },
  {
    id: "electrical-installation",
    title: "Electrical Installation",
    classification: "Engineering, Project Delivery & Lifecycle Services",
    summary:
      "Qualified installation of photovoltaic arrays, inverters, switchgear, transformers, cabling, and energy storage systems.",
    description:
      "Site electrical installation services executed by qualified electrical crews following applicable safety codes, manufacturer installation guidelines, and project specifications.",
    scopeItems: [
      "DC/AC cabling, combiner box mounting, and inverter installation",
      "Transformer placement, MV/LV switchgear erection, and busbar termination",
      "Grounding, earthing, and lightning protection installation",
    ],
    availabilityNote: "Field Delivery Service — Subject to regional licensing and qualified site team deployment.",
  },
  {
    id: "system-integration",
    title: "System Integration",
    classification: "Engineering, Project Delivery & Lifecycle Services",
    summary:
      "Harmonized electrical, protection, and control integration across solar generation, battery storage, and grid infrastructure.",
    description:
      "Technical integration of disparate power generation, conversion, storage, and protection subsystems into a unified, controllable energy asset.",
    scopeItems: [
      "BESS BMS, PCS, and EMS communication and dispatch integration",
      "Solar-plus-storage hybrid plant control and grid-interconnection alignment",
      "Protection relay coordination across generation and distribution switchgear",
    ],
    availabilityNote: "Qualified Technical Service — Available for Emerald Energies supplied systems and multi-vendor architectures.",
  },
  {
    id: "testing-commissioning",
    title: "Testing & Commissioning",
    classification: "Engineering, Project Delivery & Lifecycle Services",
    summary:
      "Pre-energization verification, functional testing, and structured commissioning protocols prior to commercial operation.",
    description:
      "Systematic inspection and electrical testing conducted to confirm safe installation, protection operation, and system readiness before grid synchronization or facility energization.",
    scopeItems: [
      "Insulation resistance, continuity, polarity, and earthing verification",
      "Switchgear trip-testing, relay setting validation, and inverter startup checks",
      "BESS functional charge/discharge and safety interlock commissioning",
    ],
    availabilityNote: "Qualified Commissioning Scope — Executed according to project test protocols and applicable standards.",
  },
  {
    id: "operation-maintenance",
    title: "Operation & Maintenance",
    classification: "Engineering, Project Delivery & Lifecycle Services",
    summary:
      "Preventive inspection, equipment servicing, and spare-parts support to sustain long-term energy system availability.",
    description:
      "Ongoing operational support programs focused on maintaining electrical safety, preventive maintenance schedules, and timely replacement component supply across solar, BESS, and power infrastructure assets.",
    scopeItems: [
      "Scheduled preventive maintenance inspections for electrical and solar hardware",
      "Thermal inspection, switchgear servicing, and transformer condition checks",
      "Critical spare-parts planning and replacement equipment supply",
    ],
    availabilityNote: "Lifecycle Support Service — Structured via tailored service agreements post-commissioning.",
  },
];
