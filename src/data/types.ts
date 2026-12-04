export type CategorySlug =
  | "solar-pv-modules"
  | "solar-inverters"
  | "solar-mounting-structures"
  | "combiner-junction-boxes"
  | "solar-cables-connectors"
  | "transformers"
  | "electrical-protection-switchgear"
  | "bess"
  | "power-infrastructure-equipment"
  | "renewable-energy-equipment";

export type VoltageClass =
  | "Low Voltage (LV)"
  | "Medium Voltage (MV)"
  | "High Voltage (HV)"
  | "DC Photovoltaic"
  | "Not Applicable / Structural";

export type ApplicationScope =
  | "Utility-Scale"
  | "Commercial & Industrial"
  | "Residential"
  | "Substations & Grid"
  | "Energy Storage";

export interface ProductCategory {
  code: string;
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  image: string;
  featuredOrder?: number;
}

export interface SpecificationItem {
  label: string;
  value: string;
  note?: string;
}

export interface Product {
  slug: string;
  name: string;
  categorySlug: CategorySlug;
  productType: string;
  shortDescription: string;
  description: string;
  image: string;
  applications: ApplicationScope[];
  voltageClass: VoltageClass;
  manufacturer?: string;
  isFeatured?: boolean;
  bessClassification?: "Integrated BESS Solution" | "Individual Component";
  keyFeatures: string[];
  specifications: SpecificationItem[];
  availableConfigurations: string[];
  documentationNote: string;
}

export interface SolutionItem {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  overview: string;
  applications: string[];
  keyComponents: string[];
  engineeringScope: string[];
  relatedCategorySlugs: CategorySlug[];
}

export interface IndustryItem {
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  typicalSystems: string[];
  solutionsFocus: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  classification: "Product Supply & Procurement" | "Engineering, Project Delivery & Lifecycle Services";
  summary: string;
  description: string;
  scopeItems: string[];
  availabilityNote: string;
}

export interface InsightArticle {
  slug: string;
  title: string;
  category:
    | "Renewable Energy Insights"
    | "Solar Industry Updates"
    | "Power Infrastructure"
    | "Battery Energy Storage"
    | "Industry Developments"
    | "Company Announcements";
  publishedDate: string;
  isDraft: boolean;
  summary: string;
  image: string;
  content: string[];
}
