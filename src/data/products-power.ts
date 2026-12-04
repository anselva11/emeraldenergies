import { Product } from "./types";

export const POWER_AND_RENEWABLE_PRODUCTS: Product[] = [
  // CATEGORY F — TRANSFORMERS
  {
    slug: "distribution-transformers",
    name: "Distribution Transformers",
    categorySlug: "transformers",
    productType: "Distribution Transformer",
    shortDescription:
      "Step-down and step-up distribution transformers engineered for utility networks, commercial campuses, and industrial substations.",
    description:
      "Distribution Transformers provide reliable voltage transformation between medium-voltage distribution feeders and low-voltage utilization networks across industrial, commercial, and utility installations.",
    image: "/images/products/power-transformer.jpg",
    applications: ["Substations & Grid", "Commercial & Industrial", "Utility-Scale"],
    voltageClass: "Medium Voltage (MV)",
    isFeatured: true,
    keyFeatures: [
      "Available in pole-mounted, ground-mounted, and substation configurations",
      "High-efficiency core designs minimizing no-load and load losses",
      "Off-circuit or on-load tap changer options",
      "Copper or aluminum winding configurations per project specification",
    ],
    specifications: [
      { label: "Rated Capacity", value: "[Pending Manufacturer Datasheet — kVA Class]" },
      { label: "Voltage Ratio", value: "[Pending Project Spec — e.g., 11/0.4 kV, 20/0.4 kV, 33/0.4 kV]" },
      { label: "Cooling Method", value: "[ONAN / AN / AF per Selected Type]" },
      { label: "Frequency", value: "[50 Hz / 60 Hz]" },
      { label: "Impedance", value: "[Pending Manufacturer Datasheet — % Uk]" },
      { label: "Applicable Standards", value: "[Per Confirmed Manufacturer Compliance — IEC 60076 / IEEE C57]" },
    ],
    availableConfigurations: [
      "Conservator or hermetically sealed tank designs",
      "Cable box or bare outdoor porcelain bushing terminations",
    ],
    documentationNote: "Routine test reports and outline drawings supplied per unit rating.",
  },
  {
    slug: "power-transformers",
    name: "Power Transformers",
    categorySlug: "transformers",
    productType: "Utility Power Transformer",
    shortDescription:
      "High-capacity substation power transformers engineered for transmission tie-ins, utility substations, and renewable collector stations.",
    description:
      "Power Transformers handle high-voltage bulk energy transformation for utility transmission substations, large solar/wind collector yards, and heavy industrial main receiving stations.",
    image: "/images/segments/power-infrastructure.jpg",
    applications: ["Substations & Grid", "Utility-Scale"],
    voltageClass: "High Voltage (HV)",
    keyFeatures: [
      "Heavy-duty substation construction for continuous utility loading",
      "On-Load Tap Changer (OLTC) voltage regulation capability",
      "Comprehensive Buchholz, winding temperature, and pressure relief protection",
      "Multi-stage radiator cooling (ONAN/ONAF/OFAF)",
    ],
    specifications: [
      { label: "Rated Capacity", value: "[Pending Manufacturer Datasheet — MVA Class]" },
      { label: "Voltage Ratio", value: "[Pending Project Spec — HV/MV Voltage Ratio]" },
      { label: "Cooling Method", value: "[ONAN / ONAF / OFAF]" },
      { label: "Frequency", value: "[50 Hz / 60 Hz]" },
      { label: "Impedance", value: "[Pending Manufacturer Datasheet — % Uk]" },
      { label: "Applicable Standards", value: "[Per Confirmed Manufacturer Compliance — IEC 60076 / IEEE]" },
    ],
    availableConfigurations: [
      "Two-winding or three-winding transformer designs",
      "Mineral oil or natural/synthetic ester insulating fluid options",
    ],
    documentationNote: "Factory Acceptance Test (FAT) schedule coordinated with project engineering.",
  },
  {
    slug: "dry-type-transformers",
    name: "Dry-Type Transformers",
    categorySlug: "transformers",
    productType: "Cast Resin Dry-Type Transformer",
    shortDescription:
      "Oil-free cast resin and VPI dry-type transformers designed for indoor commercial buildings, hospitals, data centers, and industrial plants.",
    description:
      "Dry-Type Transformers eliminate flammable insulating liquids, offering a low-maintenance, fire-safe transformation solution for indoor electrical rooms and commercial developments.",
    image: "/images/products/power-transformer.jpg",
    applications: ["Commercial & Industrial", "Substations & Grid"],
    voltageClass: "Medium Voltage (MV)",
    keyFeatures: [
      "Cast-resin epoxy encapsulation resisting moisture and industrial dust",
      "Self-extinguishing, oil-free design for indoor placement near load centers",
      "Low acoustic noise levels suitable for occupied commercial buildings",
      "Optional IP20/IP23/IP31 ventilated protective enclosures",
    ],
    specifications: [
      { label: "Rated Capacity", value: "[Pending Manufacturer Datasheet — kVA Class]" },
      { label: "Voltage Ratio", value: "[Pending Project Spec — MV to LV Ratio]" },
      { label: "Cooling Method", value: "AN (Air Natural) / AF (Air Forced)" },
      { label: "Frequency", value: "[50 Hz / 60 Hz]" },
      { label: "Impedance", value: "[Pending Manufacturer Datasheet — % Uk]" },
      { label: "Applicable Standards", value: "[Per Confirmed Manufacturer Compliance — IEC 60076-11]" },
    ],
    availableConfigurations: [
      "Open IP00 core-and-coil or enclosed IP21/IP31 cabinets",
      "PT100 thermal monitoring and forced cooling fan kits",
    ],
    documentationNote: "Technical datasheet placeholder ready for manufacturer specification attachment.",
  },
  {
    slug: "oil-immersed-transformers",
    name: "Oil-Immersed Transformers",
    categorySlug: "transformers",
    productType: "Oil-Immersed Transformer",
    shortDescription:
      "Hermetically sealed and conservator-type oil-immersed transformers built for outdoor substation and industrial duty.",
    description:
      "Oil-Immersed Transformers provide high thermal overload resilience and long service life for outdoor utility distribution networks, solar fields, and industrial substations.",
    image: "/images/products/power-transformer.jpg",
    applications: ["Utility-Scale", "Substations & Grid", "Commercial & Industrial"],
    voltageClass: "Medium Voltage (MV)",
    keyFeatures: [
      "High dielectric strength mineral oil or biodegradable ester fluid",
      "Corrugated fin or detachable radiator cooling tanks",
      "Hermetically sealed zero-maintenance or conservator breathers",
      "Integrated oil level, temperature, and pressure protection gauges",
    ],
    specifications: [
      { label: "Rated Capacity", value: "[Pending Manufacturer Datasheet — kVA / MVA Class]" },
      { label: "Voltage Ratio", value: "[Pending Project Spec — Primary / Secondary kV]" },
      { label: "Cooling Method", value: "ONAN / ONAF (Oil Natural / Air Forced)" },
      { label: "Frequency", value: "[50 Hz / 60 Hz]" },
      { label: "Impedance", value: "[Pending Manufacturer Datasheet — % Uk]" },
      { label: "Applicable Standards", value: "[Per Confirmed Manufacturer Compliance — IEC 60076]" },
    ],
    availableConfigurations: [
      "Standard mineral oil or high-flashpoint ester oil fill",
      "Oil containment bund accessories for environmental protection",
    ],
    documentationNote: "Technical datasheet placeholder ready for manufacturer specification attachment.",
  },
  {
    slug: "solar-power-transformers",
    name: "Solar Power Transformers",
    categorySlug: "transformers",
    productType: "Inverter Duty Step-Up Transformer",
    shortDescription:
      "Multi-winding inverter-duty step-up transformers engineered specifically for utility solar PV and BESS inverter harmonics.",
    description:
      "Solar Power Transformers step up inverter output voltages to medium-voltage collector networks while accommodating DC-offset, cyclic daytime loading, and inverter switching harmonics.",
    image: "/images/products/power-transformer.jpg",
    applications: ["Utility-Scale", "Substations & Grid", "Energy Storage"],
    voltageClass: "Medium Voltage (MV)",
    keyFeatures: [
      "Dual or multi-LV winding options to pair with multiple solar inverters",
      "Electrostatic shield between primary and secondary windings",
      "Engineered for daily cyclic PV loading and harmonic thermal loads",
      "Skid-ready integration with RMU switchgear and inverter stations",
    ],
    specifications: [
      { label: "Rated Capacity", value: "[Pending Manufacturer Datasheet — 1 MVA to 10+ MVA]" },
      { label: "Voltage Ratio", value: "[Pending Project Spec — e.g., 0.8 kV / 33 kV Step-Up]" },
      { label: "Cooling Method", value: "[ONAN / KNAN / ONAF]" },
      { label: "Frequency", value: "[50 Hz / 60 Hz]" },
      { label: "Impedance", value: "[Pending Manufacturer Datasheet — Dual-Winding Impedance]" },
      { label: "Applicable Standards", value: "[Per Confirmed Manufacturer Compliance — IEC 60076 / IEEE C57.159]" },
    ],
    availableConfigurations: [
      "Split-winding (LV1 + LV2) inverter duty transformers",
      "Turnkey MV skid with integrated RMU and auxiliary LV panel",
    ],
    documentationNote: "Matched to inverter output voltage and plant collector MV level.",
  },
  {
    slug: "pad-mounted-transformers",
    name: "Pad-Mounted Transformers",
    categorySlug: "transformers",
    productType: "Tamper-Resistant Pad-Mounted Transformer",
    shortDescription:
      "Compact, tamper-resistant ground-pad transformers integrating MV loop/radial switches and LV compartments for outdoor sites.",
    description:
      "Pad-Mounted Transformers combine the transformer tank with lockable dead-front MV and LV cable compartments, ideal for solar farms, commercial campuses, and mining sites without fenced substation buildings.",
    image: "/images/products/power-transformer.jpg",
    applications: ["Utility-Scale", "Commercial & Industrial", "Substations & Grid"],
    voltageClass: "Medium Voltage (MV)",
    keyFeatures: [
      "Tamper-resistant lockable outdoor steel cabinet construction",
      "Dead-front elbow-connector MV compartment with load-break switches",
      "Integrated bay-o-net and current-limiting fusing options",
      "Eliminates exposed live parts for compact ground installation",
    ],
    specifications: [
      { label: "Rated Capacity", value: "[Pending Manufacturer Datasheet — kVA / MVA Class]" },
      { label: "Voltage Ratio", value: "[Pending Project Spec — MV Loop/Radial to LV]" },
      { label: "Cooling Method", value: "ONAN / KNAN" },
      { label: "Frequency", value: "[50 Hz / 60 Hz]" },
      { label: "Impedance", value: "[Pending Manufacturer Datasheet — % Uk]" },
      { label: "Applicable Standards", value: "[Per Confirmed Manufacturer Compliance — IEEE C57.12.34 / IEC]" },
    ],
    availableConfigurations: [
      "Loop-feed or radial-feed MV configurations",
      "Stainless steel coastal-grade enclosure options",
    ],
    documentationNote: "Technical datasheet placeholder ready for manufacturer specification attachment.",
  },

  // CATEGORY G — ELECTRICAL PROTECTION & SWITCHGEAR
  {
    slug: "circuit-breakers",
    name: "Circuit Breakers",
    categorySlug: "electrical-protection-switchgear",
    productType: "ACB, MCCB, MCB & VCB Breakers",
    shortDescription:
      "Low-voltage air/molded-case circuit breakers and medium-voltage vacuum circuit breakers for reliable fault interruption.",
    description:
      "Circuit Breakers protect electrical feeders, transformers, and generation equipment by rapidly interrupting short-circuit and overload currents across AC and DC systems.",
    image: "/images/products/mv-switchgear.jpg",
    applications: ["Substations & Grid", "Commercial & Industrial", "Utility-Scale"],
    voltageClass: "Medium Voltage (MV)",
    keyFeatures: [
      "Comprehensive range covering MCB, MCCB, ACB, and MV Vacuum Circuit Breakers",
      "Electronic trip units with adjustable thermal-magnetic and LSI/LSIG curves",
      "High short-circuit breaking capacity (Icu/Ics)",
      "Fixed and withdrawable cassette mounting options",
    ],
    specifications: [
      { label: "Voltage Class", value: "[LV up to 690V/1000V AC, DC 1500V, or MV 12–36 kV]" },
      { label: "Current Rating", value: "[Pending Manufacturer Datasheet — Ampacity Class]" },
      { label: "Breaking Capacity", value: "[Pending Manufacturer Datasheet — kA Rating]" },
      { label: "Protection Functions", value: "[Overload, Short-Circuit, Ground Fault, Shunt/Undervoltage Trip]" },
      { label: "Technical Documentation", value: "[Time-Current Curves & Datasheet Available on Request]" },
    ],
    availableConfigurations: [
      "Motorized remote-operation and auxiliary contact kits",
      "3-pole and 4-pole breaker assemblies",
    ],
    documentationNote: "Matched to system prospective fault current and selectivity study.",
  },
  {
    slug: "disconnect-switches",
    name: "Disconnect Switches",
    categorySlug: "electrical-protection-switchgear",
    productType: "AC & DC Load-Break Isolators",
    shortDescription:
      "Manual and motorized AC/DC isolator and load-break switches providing visible safe circuit isolation for maintenance and switching.",
    description:
      "Disconnect Switches enable safe de-energization and isolation of photovoltaic arrays, battery racks, transformers, and distribution switchboards.",
    image: "/images/products/mv-switchgear.jpg",
    applications: ["Utility-Scale", "Commercial & Industrial", "Substations & Grid"],
    voltageClass: "Medium Voltage (MV)",
    keyFeatures: [
      "Positive contact position indication and padlockable handles",
      "High-voltage DC disconnect options for 1500V PV and BESS strings",
      "MV air-break and SF6/vacuum load-break switch options",
      "DIN-rail, panel-door, and outdoor IP65 enclosed formats",
    ],
    specifications: [
      { label: "Voltage Class", value: "[DC up to 1500V / LV AC 690V / MV up to 36 kV]" },
      { label: "Current Rating", value: "[Pending Manufacturer Datasheet — Ampacity Class]" },
      { label: "Breaking Capacity", value: "[Load-Break AC-21/22/23 or DC-PV2 Utilization Category]" },
      { label: "Protection Functions", value: "[Safe Circuit Isolation & Padlock Interlocking]" },
      { label: "Technical Documentation", value: "[Pending Supplier Datasheet]" },
    ],
    availableConfigurations: [
      "Fused and non-fused switch-disconnector versions",
      "Transfer switch (manual/automatic) assemblies",
    ],
    documentationNote: "Technical datasheet placeholder ready for manufacturer specification attachment.",
  },
  {
    slug: "surge-protection-devices",
    name: "Surge Protection Devices",
    categorySlug: "electrical-protection-switchgear",
    productType: "Type I, II & III AC/DC SPD",
    shortDescription:
      "AC and DC surge arresters safeguarding solar arrays, inverters, BESS cabinets, and switchgear against lightning and switching transients.",
    description:
      "Surge Protection Devices divert transient overvoltages caused by lightning strikes or grid switching events safely to earth before damaging sensitive power electronics.",
    image: "/images/products/combiner-box.jpg",
    applications: ["Utility-Scale", "Commercial & Industrial", "Substations & Grid"],
    voltageClass: "DC Photovoltaic",
    keyFeatures: [
      "Dedicated PV DC SPDs (1000V / 1500V DC) and AC Type I/II/III units",
      "Pluggable varistor/spark-gap cartridges with visual status indicator",
      "Remote dry-contact failure signaling for SCADA integration",
      "High discharge current capacity (In / Imax / Iimp)",
    ],
    specifications: [
      { label: "Voltage Class", value: "[1000V/1500V DC PV or 230V–800V AC / MV Arrester]" },
      { label: "Current Rating", value: "[Pending Manufacturer Datasheet — In / Imax / Iimp kA]" },
      { label: "Breaking Capacity", value: "[Integrated Thermal Disconnector / Backup Fuse Spec]" },
      { label: "Protection Functions", value: "[Transient Overvoltage Clamping & Surge Diversion]" },
      { label: "Technical Documentation", value: "[IEC 61643-11 / EN 50539-11 Datasheet Pending]" },
    ],
    availableConfigurations: [
      "DIN-rail modular SPDs for combiner boxes and LV panels",
      "MV station-class surge arresters for substation protection",
    ],
    documentationNote: "Technical datasheet placeholder ready for manufacturer specification attachment.",
  },
  {
    slug: "fuses",
    name: "Fuses",
    categorySlug: "electrical-protection-switchgear",
    productType: "gPV, NH & MV High-Voltage Fuses",
    shortDescription:
      "Photovoltaic gPV string fuses, NH blade fuses, semiconductor BESS fuses, and medium-voltage current-limiting fuses.",
    description:
      "Fuses provide fast, predictable overcurrent and short-circuit clearing across DC solar strings, battery racks, inverter DC links, and medium-voltage transformer feeders.",
    image: "/images/products/combiner-box.jpg",
    applications: ["Utility-Scale", "Commercial & Industrial", "Energy Storage"],
    voltageClass: "DC Photovoltaic",
    keyFeatures: [
      "10x38 mm and 10x85 mm 1000V/1500V gPV solar string fuses",
      "High-speed semiconductor fuses for BESS racks and PCS protection",
      "NH00–NH3 industrial LV HRC fuses and bases",
      "Medium-voltage DIN current-limiting backup fuses",
    ],
    specifications: [
      { label: "Voltage Class", value: "[1000V–1500V DC, 500V–690V AC, or MV 12–36 kV]" },
      { label: "Current Rating", value: "[Pending Manufacturer Datasheet — 2 A to 1000+ A]" },
      { label: "Breaking Capacity", value: "[High Interrupting Rating per IEC 60269-6 / IEC 60282]" },
      { label: "Protection Functions", value: "[Overcurrent & High-Speed Short-Circuit Clearing]" },
      { label: "Technical Documentation", value: "[I²t Curves & Datasheet Available on Request]" },
    ],
    availableConfigurations: [
      "Touch-safe DIN-rail fuse holders and inline holders",
      "Blown-fuse microswitch indicator accessories",
    ],
    documentationNote: "Fuse time-current curves matched to string Isc and battery fault current.",
  },
  {
    slug: "protection-relays",
    name: "Protection Relays",
    categorySlug: "electrical-protection-switchgear",
    productType: "Numerical Microprocessor Relay",
    shortDescription:
      "Digital multifunction protection relays for feeder, transformer, generator, and renewable grid-interconnection protection.",
    description:
      "Protection Relays continuously monitor current, voltage, and frequency waveforms to detect electrical faults and issue precise trip commands to medium- and high-voltage circuit breakers.",
    image: "/images/products/mv-switchgear.jpg",
    applications: ["Substations & Grid", "Utility-Scale", "Commercial & Industrial"],
    voltageClass: "Medium Voltage (MV)",
    keyFeatures: [
      "Overcurrent (50/51), earth fault (50N/51N), and directional protection",
      "Voltage, frequency, synchro-check, and anti-islanding functions (27/59/81/25)",
      "Transformer differential (87T) and motor protection options",
      "IEC 61850, Modbus, and DNP3 substation communication protocols",
    ],
    specifications: [
      { label: "Voltage Class", value: "[Secondary CT/VT Inputs for MV & HV Substations]" },
      { label: "Current Rating", value: "[1 A / 5 A Selectable CT Secondary Inputs]" },
      { label: "Breaking Capacity", value: "[Relay Trip Output Contacts Rated per Breaker Coil Duty]" },
      { label: "Protection Functions", value: "[Multifunction ANSI Protection Codes per Application]" },
      { label: "Technical Documentation", value: "[Relay Manual & Logic Matrix Available on Request]" },
    ],
    availableConfigurations: [
      "Flush panel-mounted draw-out numerical relays",
      "Pre-configured relay schemes for solar/BESS grid tie-ins",
    ],
    documentationNote: "Protection coordination settings configured per utility interconnection study.",
  },
  {
    slug: "medium-voltage-switchgear",
    name: "Medium Voltage Switchgear",
    categorySlug: "electrical-protection-switchgear",
    productType: "Metal-Enclosed MV Switchgear (11–36 kV)",
    shortDescription:
      "Air-insulated (AIS) and gas-insulated (GIS) medium-voltage switchgear panels engineered for substations and industrial distribution.",
    description:
      "Medium Voltage Switchgear provides centralized switching, metering, and fault protection for 11 kV to 36 kV collector substations, utility grids, and major industrial facilities.",
    image: "/images/products/mv-switchgear.jpg",
    applications: ["Substations & Grid", "Utility-Scale", "Commercial & Industrial"],
    voltageClass: "Medium Voltage (MV)",
    isFeatured: true,
    keyFeatures: [
      "Metal-clad withdrawable vacuum circuit breaker (VCB) compartments",
      "Internal arc fault containment design for operator safety",
      "Mechanical and electrical interlocking preventing unsafe switching",
      "Modular bay extensibility (incoming, feeder, transformer, bus coupler)",
    ],
    specifications: [
      { label: "Voltage Class", value: "[12 kV / 17.5 kV / 24 kV / 36 kV / 40.5 kV]" },
      { label: "Current Rating", value: "[Pending Manufacturer Datasheet — 630 A to 4000 A]" },
      { label: "Breaking Capacity", value: "[Pending Manufacturer Datasheet — 20 kA to 50 kA]" },
      { label: "Protection Functions", value: "[Integrated Numerical Relays, Arc Flash & Interlocking]" },
      { label: "Technical Documentation", value: "[GA Drawings, Schematics & Type-Test Summaries]" },
    ],
    availableConfigurations: [
      "Indoor AIS metal-clad panels or compact GIS lineups",
      "Prefabricated E-house / containerized MV substation skids",
    ],
    documentationNote: "Configured per project single-line diagram and short-circuit fault study.",
  },
  {
    slug: "low-voltage-switchgear",
    name: "Low Voltage Switchgear",
    categorySlug: "electrical-protection-switchgear",
    productType: "Main LV Switchboard (PCC / MCC)",
    shortDescription:
      "Type-tested low-voltage power control centers (PCC) and motor control centers (MCC) for industrial and commercial facilities.",
    description:
      "Low Voltage Switchgear assemblies distribute bulk AC power safely from step-down transformers to industrial machinery, commercial building risers, and inverter AC collection feeders.",
    image: "/images/products/mv-switchgear.jpg",
    applications: ["Commercial & Industrial", "Substations & Grid"],
    voltageClass: "Low Voltage (LV)",
    keyFeatures: [
      "Form 2 / Form 3 / Form 4 internal separation configurations",
      "Fixed or withdrawable ACB and MCCB feeder drawers",
      "Copper or aluminum main horizontal and vertical busbars",
      "Integrated power quality metering and harmonic filtering options",
    ],
    specifications: [
      { label: "Voltage Class", value: "[400V / 480V / 690V / 800V AC]" },
      { label: "Current Rating", value: "[Pending Manufacturer Datasheet — Up to 6300 A]" },
      { label: "Breaking Capacity", value: "[Pending Manufacturer Datasheet — Up to 100 kA]" },
      { label: "Protection Functions", value: "[Main ACB, Feeder MCCB, Earth Leakage & Metering]" },
      { label: "Technical Documentation", value: "[IEC 61439 Compliant Assembly Documentation]" },
    ],
    availableConfigurations: [
      "Front-access or rear-access indoor/outdoor IP54 cabinets",
      "Automatic Mains Failure (AMF) & synchronizer panels",
    ],
    documentationNote: "Manufactured to approved project single-line diagrams and busbar schedules.",
  },
  {
    slug: "distribution-panels",
    name: "Distribution Panels",
    categorySlug: "electrical-protection-switchgear",
    productType: "LV Sub-Distribution Panel",
    shortDescription:
      "Wall-mounted and floor-standing sub-distribution boards for commercial floors, industrial workshops, and auxiliary power systems.",
    description:
      "Distribution Panels provide organized branch circuit protection, sub-metering, and local isolation across commercial real estate, industrial plants, and substation auxiliary rooms.",
    image: "/images/products/combiner-box.jpg",
    applications: ["Commercial & Industrial", "Residential"],
    voltageClass: "Low Voltage (LV)",
    keyFeatures: [
      "Clean internal busbar chassis accepting MCB, RCCB, RCBO, and MCCB breakers",
      "Powder-coated sheet steel enclosures with neutral and earth bars",
      "Top/bottom cable gland entry plates for neat field termination",
      "Available for AC auxiliary and DC control power distribution",
    ],
    specifications: [
      { label: "Voltage Class", value: "[230V / 400V / 480V AC or 110V/220V DC Aux]" },
      { label: "Current Rating", value: "[63 A to 800 A Main Incomer Configurations]" },
      { label: "Breaking Capacity", value: "[6 kA to 50 kA Depending on Breaker Selection]" },
      { label: "Protection Functions", value: "[Branch Overload, Short-Circuit, Residual Current & SPD]" },
      { label: "Technical Documentation", value: "[Panel Schedule & Wiring Diagram Provided]" },
    ],
    availableConfigurations: [
      "Flush-mounted commercial boards and IP65 industrial boards",
      "Substation AC/DC auxiliary distribution boards",
    ],
    documentationNote: "Configured per circuit schedule and enclosure ingress protection requirement.",
  },
  {
    slug: "ring-main-units",
    name: "Ring Main Units",
    categorySlug: "electrical-protection-switchgear",
    productType: "Compact MV Ring Main Unit (RMU)",
    shortDescription:
      "Compact sealed medium-voltage Ring Main Units for loop distribution networks, solar skids, and industrial substations.",
    description:
      "Ring Main Units (RMUs) combine load-break switches, vacuum circuit breakers, and earthing switches inside a compact sealed tank for reliable MV loop switching and transformer protection.",
    image: "/images/products/mv-switchgear.jpg",
    applications: ["Substations & Grid", "Utility-Scale", "Commercial & Industrial"],
    voltageClass: "Medium Voltage (MV)",
    keyFeatures: [
      "Compact footprint suitable for packaged substations and solar skids",
      "SF6-insulated or SF6-free clean-air/solid-dielectric tank options",
      "2-way to 6-way extensible or non-extensible configurations",
      "Integrated self-powered protection relays and fault passage indicators",
    ],
    specifications: [
      { label: "Voltage Class", value: "[12 kV / 24 kV / 36 kV]" },
      { label: "Current Rating", value: "[630 A Ring Busbar; 200 A / 630 A Tee-Off]" },
      { label: "Breaking Capacity", value: "[20 kA to 25 kA Short-Time Withstand]" },
      { label: "Protection Functions", value: "[Switch-Fuse or VCB Relay Tee-Off Transformer Protection]" },
      { label: "Technical Documentation", value: "[RMU Configurator & Type-Test Summary Available]" },
    ],
    availableConfigurations: [
      "Motorized RTU-ready remote SCADA control packages",
      "Outdoor weatherproof kiosk-housed RMU assemblies",
    ],
    documentationNote: "Specify loop configuration (e.g., C+C+V or C+C+F) upon inquiry.",
  },

  // CATEGORY I — POWER INFRASTRUCTURE EQUIPMENT
  {
    slug: "infra-power-transformers",
    name: "Power Transformers (Substation Infrastructure)",
    categorySlug: "power-infrastructure-equipment",
    productType: "Grid & Substation Power Transformer",
    shortDescription:
      "Substation-grade power transformers engineered for utility transmission corridors, bulk industrial feeds, and grid tie-ins.",
    description:
      "Substation-grade Power Transformers deliver high-capacity voltage transformation between transmission and primary distribution networks with customized cooling and OLTC regulation.",
    image: "/images/segments/power-infrastructure.jpg",
    applications: ["Substations & Grid", "Utility-Scale"],
    voltageClass: "High Voltage (HV)",
    keyFeatures: [
      "Engineered for utility transmission and primary substation duty",
      "On-load tap changer (OLTC) with automatic voltage regulating relay",
      "Low-loss grain-oriented electrical steel core assembly",
    ],
    specifications: [
      { label: "Voltage Class", value: "[33 kV to 220+ kV HV/MV Substation Class]" },
      { label: "Rated Capacity", value: "[Pending Project Specification — MVA Rating]" },
      { label: "Cooling Method", value: "[ONAN / ONAF / OFAF]" },
      { label: "Applicable Standards", value: "[Per Confirmed Manufacturer Compliance — IEC 60076 / IEEE]" },
    ],
    availableConfigurations: ["Custom substation bushing, neutral earthing, and marshalling kiosk packages"],
    documentationNote: "Project-specific engineering specifications prepared upon single-line submittal.",
  },
  {
    slug: "infra-distribution-transformers",
    name: "Distribution Transformers (Infrastructure Series)",
    categorySlug: "power-infrastructure-equipment",
    productType: "Infrastructure Distribution Transformer",
    shortDescription:
      "Utility and municipal distribution transformers designed for feeder networks, industrial parks, and infrastructure developments.",
    description:
      "Infrastructure-series Distribution Transformers support secondary grid expansion, commercial districts, and facility substations with durable oil-immersed or dry-type builds.",
    image: "/images/products/power-transformer.jpg",
    applications: ["Substations & Grid", "Commercial & Industrial"],
    voltageClass: "Medium Voltage (MV)",
    keyFeatures: [
      "Available in hermetically sealed oil or cast-resin dry-type builds",
      "Low no-load loss core geometry",
      "Built for continuous utility and infrastructure duty cycles",
    ],
    specifications: [
      { label: "Voltage Class", value: "[6.6 kV to 36 kV Primary / 400–690V Secondary]" },
      { label: "Rated Capacity", value: "[50 kVA to 3150 kVA Range]" },
      { label: "Cooling Method", value: "[ONAN / AN / AF]" },
      { label: "Applicable Standards", value: "[Per Confirmed Manufacturer Compliance — IEC 60076]" },
    ],
    availableConfigurations: ["Pole-mounted, plinth-mounted, and indoor substation formats"],
    documentationNote: "Technical datasheet placeholder ready for manufacturer specification attachment.",
  },
  {
    slug: "infra-mv-switchgear",
    name: "Medium Voltage Switchgear (Infrastructure Series)",
    categorySlug: "power-infrastructure-equipment",
    productType: "Substation MV Switchgear",
    shortDescription:
      "Primary and secondary medium-voltage switchgear lineups built for utility substations and heavy industrial power corridors.",
    description:
      "Substation Medium Voltage Switchgear combines vacuum circuit breakers, dual-bus or single-bus compartments, and digital protection relays for mission-critical infrastructure.",
    image: "/images/products/mv-switchgear.jpg",
    applications: ["Substations & Grid", "Commercial & Industrial"],
    voltageClass: "Medium Voltage (MV)",
    keyFeatures: [
      "Withdrawable VCB trucks with interlocked earthing switches",
      "Internal arc classification for substation personnel safety",
      "SCADA-ready numerical protection and metering bay modules",
    ],
    specifications: [
      { label: "Voltage Class", value: "[12 kV / 24 kV / 36 kV]" },
      { label: "Current Rating", value: "[Up to 4000 A Busbar]" },
      { label: "Breaking Capacity", value: "[Up to 50 kA]" },
      { label: "Applicable Standards", value: "[Per Confirmed Manufacturer Compliance — IEC 62271-200]" },
    ],
    availableConfigurations: ["Single-busbar, double-busbar, and prefabricated E-house lineups"],
    documentationNote: "Configured per approved substation single-line diagram.",
  },
  {
    slug: "infra-lv-switchgear",
    name: "Low Voltage Switchgear (Industrial Distribution)",
    categorySlug: "power-infrastructure-equipment",
    productType: "Industrial LV Switchgear",
    shortDescription:
      "High-ampacity low-voltage main switchboards engineered for industrial manufacturing lines, water plants, and infrastructure hubs.",
    description:
      "Industrial Low Voltage Switchgear assemblies provide compartmentalized, high-fault-withstand power distribution for continuous-duty infrastructure operations.",
    image: "/images/products/mv-switchgear.jpg",
    applications: ["Commercial & Industrial", "Substations & Grid"],
    voltageClass: "Low Voltage (LV)",
    keyFeatures: [
      "Type-tested modular steel enclosures up to Form 4b",
      "High short-time withstand current (Icw) copper busbar systems",
      "Integrated harmonic mitigation and power factor correction bays",
    ],
    specifications: [
      { label: "Voltage Class", value: "[Up to 690V AC]" },
      { label: "Current Rating", value: "[Up to 6300 A]" },
      { label: "Enclosure Rating", value: "[IP31 / IP42 / IP54]" },
      { label: "Applicable Standards", value: "[Per Confirmed Manufacturer Compliance — IEC 61439-1/2]" },
    ],
    availableConfigurations: ["Fixed, plug-in, and fully withdrawable MCC drawers"],
    documentationNote: "Engineered per facility load schedule.",
  },
  {
    slug: "busbar-systems",
    name: "Busbar Systems",
    categorySlug: "power-infrastructure-equipment",
    productType: "Sandwich & Compact Busway",
    shortDescription:
      "High-current sandwich busduct and copper/aluminum busbar trunking systems for industrial facilities, high-rises, and substations.",
    description:
      "Busbar Systems provide compact, low-impedance bulk power transmission between transformers, switchgear rooms, and vertical or horizontal industrial distribution runs.",
    image: "/images/products/mv-switchgear.jpg",
    applications: ["Commercial & Industrial", "Substations & Grid"],
    voltageClass: "Low Voltage (LV)",
    keyFeatures: [
      "High-conductivity electrolytic copper or aluminum conductors",
      "Compact sandwich insulation reducing voltage drop and footprint",
      "Plug-in tap-off boxes for flexible industrial machine feeds",
      "Fire-barrier and IP54/IP65/IP66 cast-resin options",
    ],
    specifications: [
      { label: "Voltage Class", value: "[LV 690V / 1000V or MV Isolated-Phase Busduct]" },
      { label: "Current Rating", value: "[400 A to 6300 A]" },
      { label: "Enclosure Rating", value: "[IP54 / IP65 / IP68 Cast-Resin Outdoor]" },
      { label: "Applicable Standards", value: "[Per Confirmed Manufacturer Compliance — IEC 61439-6]" },
    ],
    availableConfigurations: ["Straight lengths, elbows, flanged transformer throats, and tap-off boxes"],
    documentationNote: "Site route laser-measurement check recommended prior to fabrication.",
  },
  {
    slug: "circuit-protection-equipment",
    name: "Circuit Protection Equipment",
    categorySlug: "power-infrastructure-equipment",
    productType: "Industrial Protection Apparatus",
    shortDescription:
      "Coordinated circuit protection hardware including relays, breakers, current/voltage transformers, and arc-flash mitigation units.",
    description:
      "Circuit Protection Equipment safeguards power infrastructure assets through fast fault detection, current limiting, and selective tripping across generation and distribution feeders.",
    image: "/images/products/mv-switchgear.jpg",
    applications: ["Substations & Grid", "Commercial & Industrial"],
    voltageClass: "Medium Voltage (MV)",
    keyFeatures: [
      "Coordinated protection across LV, MV, and HV voltage tiers",
      "Instrument transformers (CT/VT) for metering and relay accuracy",
      "Arc-flash detection and rapid fault-clearing modules",
    ],
    specifications: [
      { label: "Voltage Class", value: "[LV / MV / HV Coordinated Protection]" },
      { label: "Protection Functions", value: "[Overcurrent, Differential, Distance, Arc-Flash, Surge]" },
      { label: "Applicable Standards", value: "[Per Confirmed Manufacturer Compliance — IEC / IEEE]" },
    ],
    availableConfigurations: ["Retrofit protection upgrade kits and panel-ready components"],
    documentationNote: "Matched to facility protection coordination study.",
  },
  {
    slug: "power-distribution-panels",
    name: "Power Distribution Panels",
    categorySlug: "power-infrastructure-equipment",
    productType: "Industrial Power Distribution Panel",
    shortDescription:
      "Floor-standing and wall-mounted power distribution panels engineered for industrial plants, commercial complexes, and utility buildings.",
    description:
      "Power Distribution Panels route metered electrical feeders to building systems, process loads, HVAC plants, and site lighting with full breaker protection.",
    image: "/images/products/combiner-box.jpg",
    applications: ["Commercial & Industrial", "Substations & Grid"],
    voltageClass: "Low Voltage (LV)",
    keyFeatures: [
      "Heavy-gauge powder-coated steel enclosures",
      "MCCB and MCB branch feeder layouts with surge suppression",
      "Integrated digital energy metering and status indicators",
    ],
    specifications: [
      { label: "Voltage Class", value: "[400V / 480V AC Three-Phase]" },
      { label: "Current Rating", value: "[100 A to 1600 A Main Busbar]" },
      { label: "Enclosure Rating", value: "[IP42 Indoor / IP65 Outdoor]" },
    ],
    availableConfigurations: ["Custom panel schedules, dual-feed ATS panels, and sub-metering racks"],
    documentationNote: "As-built wiring schematic supplied with every panel.",
  },
  {
    slug: "electrical-control-panels",
    name: "Electrical Control Panels",
    categorySlug: "power-infrastructure-equipment",
    productType: "PLC / SCADA & Marshalling Control Panel",
    shortDescription:
      "Custom automation, SCADA marshalling, synchronization, and relay control panels for substations and renewable energy plants.",
    description:
      "Electrical Control Panels house PLC/RTU controllers, HMI interfaces, protection relays, and marshalling terminals to monitor and command energy infrastructure assets.",
    image: "/images/products/mv-switchgear.jpg",
    applications: ["Substations & Grid", "Utility-Scale", "Commercial & Industrial"],
    voltageClass: "Low Voltage (LV)",
    keyFeatures: [
      "Structured terminal blocks, wireways, and ferruled control wiring",
      "Integration of RTU, PLC, Ethernet switches, and DC UPS supplies",
      "Factory functional simulation and point-to-point verification",
    ],
    specifications: [
      { label: "Control Supply", value: "[24V DC / 48V DC / 110V DC / 230V AC]" },
      { label: "Communication", value: "[Modbus TCP/RTU, IEC 61850, DNP3, Profinet]" },
      { label: "Enclosure Rating", value: "[IP54 Indoor Control Room / IP65 Field Kiosk]" },
    ],
    availableConfigurations: ["Substation relay & control cubicles, solar PPC cabinets, and ATS panels"],
    documentationNote: "Built to approved I/O list and control philosophy.",
  },
  {
    slug: "transmission-distribution-cables",
    name: "Transmission & Distribution Cables",
    categorySlug: "power-infrastructure-equipment",
    productType: "MV & HV XLPE Power Cable",
    shortDescription:
      "Medium-voltage and high-voltage XLPE insulated underground and aerial cables engineered for grid distribution and collector lines.",
    description:
      "Transmission & Distribution Cables carry bulk electrical power across utility distribution networks, renewable collector trenches, and industrial plant corridors.",
    image: "/images/products/solar-cables.jpg",
    applications: ["Substations & Grid", "Utility-Scale"],
    voltageClass: "High Voltage (HV)",
    keyFeatures: [
      "Triple-extruded XLPE insulation with metallic copper tape/wire screen",
      "Water-blocking swellable tape for underground moisture protection",
      "Copper or aluminum stranded circular compacted conductors",
    ],
    specifications: [
      { label: "Voltage Class", value: "[11 kV / 22 kV / 33 kV / 66 kV / 132 kV]" },
      { label: "Conductor Size", value: "[50 mm² to 1000+ mm²]" },
      { label: "Applicable Standards", value: "[Per Confirmed Manufacturer Compliance — IEC 60502-2 / IEC 60840]" },
    ],
    availableConfigurations: ["Single-core and three-core armored/unarmored constructions"],
    documentationNote: "Drum lengths engineered to minimize underground jointing.",
  },
  {
    slug: "substation-equipment",
    name: "Substation Equipment",
    categorySlug: "power-infrastructure-equipment",
    productType: "AIS / Outdoor Substation Apparatus",
    shortDescription:
      "High-voltage circuit breakers, disconnectors, instrument transformers (CT/VT), surge arresters, and post insulators for outdoor substations.",
    description:
      "Substation Equipment provides the primary switching, measurement, and insulation components required to construct and expand medium- and high-voltage electrical switchyards.",
    image: "/images/segments/power-infrastructure.jpg",
    applications: ["Substations & Grid", "Utility-Scale"],
    voltageClass: "High Voltage (HV)",
    keyFeatures: [
      "Outdoor HV circuit breakers and center-break / pantograph disconnectors",
      "Oil-immersed or SF6/dry instrument current and voltage transformers",
      "Polymer and porcelain post insulators and station-class surge arresters",
    ],
    specifications: [
      { label: "Voltage Class", value: "[33 kV to 245+ kV Outdoor Switchyard Class]" },
      { label: "Creepage Distance", value: "[Configured for Pollution Severity Class]" },
      { label: "Applicable Standards", value: "[Per Confirmed Manufacturer Compliance — IEC 62271 / IEC 61869]" },
    ],
    availableConfigurations: ["Complete bay equipment packages including steel support structures"],
    documentationNote: "Switchyard layout clearance verification recommended.",
  },
  {
    slug: "grounding-earthing-systems",
    name: "Grounding & Earthing Systems",
    categorySlug: "power-infrastructure-equipment",
    productType: "Substation & Plant Earthing Grid",
    shortDescription:
      "Copper-bonded earth rods, bare copper conductors, exothermic weld kits, earth bars, and soil-conditioning compounds.",
    description:
      "Grounding & Earthing Systems establish safe, low-impedance fault current dissipation paths to maintain step-and-touch voltage limits across substations, solar plants, and industrial facilities.",
    image: "/images/segments/power-infrastructure.jpg",
    applications: ["Substations & Grid", "Utility-Scale", "Commercial & Industrial"],
    voltageClass: "Not Applicable / Structural",
    keyFeatures: [
      "Copper-bonded steel earth rods and solid copper earth electrodes",
      "Exothermic welding molds and powder for permanent molecular joints",
      "Inspection earth pits, copper equipotential bars, and test links",
    ],
    specifications: [
      { label: "Material", value: "Electrolytic Copper / Copper-Bonded Steel / Galvanized Tape" },
      { label: "Target Resistance", value: "[Engineered per Site Soil Resistivity & IEEE 80 / BS 7430]" },
      { label: "Applicable Standards", value: "[Per Confirmed Manufacturer Compliance]" },
    ],
    availableConfigurations: ["Substation buried mesh kits and solar array equipotential bonding kits"],
    documentationNote: "Sized using site soil resistivity measurements (Wenner 4-pin test).",
  },
  {
    slug: "lightning-protection-systems",
    name: "Lightning Protection Systems",
    categorySlug: "power-infrastructure-equipment",
    productType: "External Structural Lightning Protection",
    shortDescription:
      "Air terminals, lightning masts, down-conductors, and structural bonding hardware protecting substations, solar parks, and buildings.",
    description:
      "Lightning Protection Systems intercept direct lightning strikes and safely route surge currents to the earthing grid, protecting personnel, solar arrays, BESS containers, and substation structures.",
    image: "/images/segments/power-infrastructure.jpg",
    applications: ["Substations & Grid", "Utility-Scale", "Commercial & Industrial"],
    voltageClass: "Not Applicable / Structural",
    keyFeatures: [
      "Conventional Franklin rods, Early Streamer Emission (ESE) terminals, and masts",
      "Aluminum, copper, and stainless steel roof/mast down-conductors",
      "Lightning strike counters and disconnect test clamps",
    ],
    specifications: [
      { label: "Protection Level", value: "[LPL I / II / III / IV per IEC 62305 Risk Assessment]" },
      { label: "Material", value: "Copper / Aluminum / Stainless Steel" },
      { label: "Applicable Standards", value: "[Per Confirmed Manufacturer Compliance — IEC 62305 / NFPA 780]" },
    ],
    availableConfigurations: ["Free-standing substation lightning masts and rooftop Faraday cages"],
    documentationNote: "Rolling-sphere protection radius modeled per site layout.",
  },

  // CATEGORY J — RENEWABLE ENERGY EQUIPMENT
  {
    slug: "wind-turbines",
    name: "Wind Turbines",
    categorySlug: "renewable-energy-equipment",
    productType: "Onshore & Distributed Wind Turbine",
    shortDescription:
      "Wind turbine generation packages engineered for utility wind parks, industrial self-generation, and hybrid wind-solar installations.",
    description:
      "Wind Turbines convert aerodynamic wind energy into clean electrical power, available across commercial-industrial and utility-scale rotor and hub-height configurations.",
    image: "/images/products/wind-renewable.jpg",
    applications: ["Utility-Scale", "Commercial & Industrial"],
    voltageClass: "Medium Voltage (MV)",
    keyFeatures: [
      "Variable-speed pitch-controlled rotor architecture",
      "Tubular steel tower options matched to site wind resource class",
      "Grid-code compliant reactive power and low-voltage ride-through",
    ],
    specifications: [
      { label: "Rated Capacity", value: "[Pending Manufacturer Datasheet — kW / MW Class]" },
      { label: "Wind Class", value: "[IEC Class I / II / III — Site Wind Study Dependent]" },
      { label: "Output Voltage", value: "[LV / MV Step-Up Integration]" },
      { label: "Documentation", value: "[Power Curve & Foundation Load Datasheet on Request]" },
    ],
    availableConfigurations: ["Commercial distributed wind units and utility wind turbine packages"],
    documentationNote: "Site wind-resource assessment required for energy yield and class verification.",
  },
  {
    slug: "wind-power-generators",
    name: "Wind Power Generators",
    categorySlug: "renewable-energy-equipment",
    productType: "PMSG & DFIG Wind Generator",
    shortDescription:
      "Permanent magnet synchronous (PMSG) and doubly-fed induction generators (DFIG) for wind turbine drivetrains and repowering.",
    description:
      "Wind Power Generators provide reliable electromechanical conversion within wind turbine nacelles, engineered for variable-speed efficiency and high grid compatibility.",
    image: "/images/products/wind-renewable.jpg",
    applications: ["Utility-Scale", "Commercial & Industrial"],
    voltageClass: "Medium Voltage (MV)",
    keyFeatures: [
      "Direct-drive or geared PMSG and DFIG architectures",
      "High-insulation-class stator windings for variable converter duty",
      "Air-to-air or liquid-cooled thermal management configurations",
    ],
    specifications: [
      { label: "Rated Power", value: "[Pending Manufacturer Datasheet — kW / MW]" },
      { label: "Generator Type", value: "[PMSG / DFIG]" },
      { label: "Rated Voltage", value: "[690V AC / MV Custom Winding]" },
    ],
    availableConfigurations: ["Replacement nacelle generators and OEM turbine integration units"],
    documentationNote: "Technical datasheet placeholder ready for manufacturer specification attachment.",
  },
  {
    slug: "hydropower-turbines",
    name: "Hydropower Turbines",
    categorySlug: "renewable-energy-equipment",
    productType: "Micro, Small & Medium Hydro Turbine",
    shortDescription:
      "Pelton, Francis, and Kaplan hydro turbine-generator packages engineered for run-of-river and canal renewable power projects.",
    description:
      "Hydropower Turbines harness water head and flow across micro-hydro, small-hydro, and regional utility installations to deliver continuous, dispatchable renewable electricity.",
    image: "/images/segments/renewable-integration.jpg",
    applications: ["Utility-Scale", "Commercial & Industrial"],
    voltageClass: "Medium Voltage (MV)",
    keyFeatures: [
      "Pelton (high head), Francis (medium head), and Kaplan (low head) runners",
      "Integrated governor, inlet valve, and synchronous/induction generator",
      "Corrosion-resistant stainless steel runner castings",
    ],
    specifications: [
      { label: "Head & Flow Range", value: "[Configured per Site Hydrological Survey]" },
      { label: "Rated Output", value: "[Pending Project Specification — kW to Multi-MW]" },
      { label: "Output Voltage", value: "[400V / 690V / 6.6–11 kV]" },
    ],
    availableConfigurations: ["Complete water-to-wire electromechanical packages"],
    documentationNote: "Requires site net head, design flow rate, and grid connection voltage.",
  },
  {
    slug: "biomass-boilers",
    name: "Biomass Boilers",
    categorySlug: "renewable-energy-equipment",
    productType: "Industrial Biomass Thermal & CHP Boiler",
    shortDescription:
      "Industrial biomass steam and hot-water boilers supporting combined heat and power (CHP) and agricultural-residue energy plants.",
    description:
      "Biomass Boilers convert sustainable agricultural, forestry, and organic residues into process steam or turbine-ready thermal energy for industrial facilities and renewable power plants.",
    image: "/images/industries/manufacturing.jpg",
    applications: ["Commercial & Industrial", "Utility-Scale"],
    voltageClass: "Not Applicable / Structural",
    keyFeatures: [
      "Moving-grate, fluidized-bed, or fixed-grate combustion options",
      "Multi-fuel tolerance for wood chips, husks, pellets, and agri-waste",
      "Integrated flue-gas treatment and ash-handling subsystems",
    ],
    specifications: [
      { label: "Thermal / Steam Capacity", value: "[Pending Manufacturer Datasheet — TPH / MWth]" },
      { label: "Operating Pressure", value: "[Configured for Process Heat or Steam Turbine CHP]" },
      { label: "Emission Control", value: "[Cyclone / Bag Filter / ESP per Local Environmental Code]" },
    ],
    availableConfigurations: ["Process steam boilers and turnkey biomass CHP packages"],
    documentationNote: "Fuel proximate/ultimate analysis required for boiler sizing.",
  },
  {
    slug: "geothermal-equipment",
    name: "Geothermal Equipment",
    categorySlug: "renewable-energy-equipment",
    productType: "Geothermal Power & Heat Exchange Systems",
    shortDescription:
      "Binary ORC turbine modules, geothermal heat exchangers, and wellhead auxiliary electrical equipment for baseload renewable plants.",
    description:
      "Geothermal Equipment supports baseload renewable electricity generation and industrial geothermal heat extraction through corrosion-resistant heat exchangers and organic Rankine cycle (ORC) modules.",
    image: "/images/segments/renewable-integration.jpg",
    applications: ["Utility-Scale", "Commercial & Industrial"],
    voltageClass: "Medium Voltage (MV)",
    keyFeatures: [
      "Binary Organic Rankine Cycle (ORC) power generation modules",
      "Titanium and high-alloy brine heat exchangers resisting scaling",
      "Generator switchgear and step-up interconnection integration",
    ],
    specifications: [
      { label: "Resource Temperature", value: "[Configured per Geothermal Brine Profile]" },
      { label: "Rated Output", value: "[Pending Manufacturer Datasheet — kW / MW]" },
      { label: "Grid Voltage", value: "[LV / MV Step-Up]" },
    ],
    availableConfigurations: ["Modular skid-mounted binary ORC units and electrical BOP packages"],
    documentationNote: "Resource brine temperature, flow rate, and chemistry needed for scoping.",
  },
  {
    slug: "renewable-energy-control-systems",
    name: "Renewable Energy Control Systems",
    categorySlug: "renewable-energy-equipment",
    productType: "Power Plant Controller (PPC) & SCADA",
    shortDescription:
      "Plant-level SCADA, Power Plant Controllers (PPC), and hybrid dispatch hardware coordinating solar, wind, hydro, and BESS assets.",
    description:
      "Renewable Energy Control Systems provide closed-loop active/reactive power control, grid-code compliance, and multi-source telemetry across renewable generation facilities.",
    image: "/images/segments/engineering-epc.jpg",
    applications: ["Utility-Scale", "Substations & Grid", "Energy Storage"],
    voltageClass: "Low Voltage (LV)",
    keyFeatures: [
      "Closed-loop active power curtailment, ramp-rate, and voltage/VAR control",
      "Unified telemetry across solar inverters, wind turbines, BESS EMS, and MV meters",
      "Weather station (pyranometer, anemometer) data logging integration",
      "Utility SCADA gateway protocols (IEC 60870-5-104, DNP3, IEC 61850)",
    ],
    specifications: [
      { label: "Controller Platform", value: "[Industrial PLC / RTU Hardened Hardware]" },
      { label: "Protocols", value: "[Modbus TCP, IEC 61850, DNP3, IEC 104, SunSpec]" },
      { label: "Response Time", value: "[Sub-Second Grid Regulation Loop per Utility Code]" },
    ],
    availableConfigurations: ["Redundant dual-controller racks and local operator HMI workstations"],
    documentationNote: "Control architecture customized to utility grid interconnection agreement.",
  },
];
