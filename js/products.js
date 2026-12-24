/* Maharashtra Tube Corporation — Complete Product, Category & Industry Catalog */
/* Data extracted accurately from mtc.mp4 walkthrough + technical specifications */

const MTC_COMPANY = {
  name: "Maharashtra Tube Corporation",
  shortName: "MTC",
  founded: "2005",
  founder: "Qamruddin Faizi",
  proprietor: "Arif Faizi",
  supportedBy: "Jabir Faizi",
  gstin: "27AAJPF0239K1ZR",
  udyam: "UDYAM-MH-33-0000805",
  phonePrimary: "+91 9324246319",
  phonePrimaryDisplay: "+91 932 424 6319",
  phonePrimaryRaw: "919324246319",
  phoneGodown: "+91 989 244 6319",
  phoneGodownRaw: "919892446319",
  email: "mahatubecorp@gmail.com",
  officeAddress: "02, Mokashi Pada, Post Dahisar, Mumbra Panvel Road, Khot Bunglow Bus Stop, Thane - 400612, Maharashtra",
  regdAddress: "3rd Floor, A/2, 302, Jilani Park, Talao Pali Road, Kausa, Thane - 400612",
  godownAddress: "At National Weigh Bridge, Village Bhandarli, Khot Bunglow, Mumbra Panvel Road, Dist. Thane - 400612",
  websiteUrl: "https://www.mahatubecorp.com",
  mapQuery: "Talao+Pali+Road+Jilani+Park+Road+Kausa+Mumbra+Thane+400612+Maharashtra+India"
};

const MTC_CATEGORIES = [
  {
    id: "ms-pipes",
    name: "MS Pipes",
    shortLabel: "MS Pipes",
    countLabel: "10 Products",
    image: "assets/images/cat_ms_pipes.jpg",
    description: "Comprehensive range of Black, ERW, Seamless, Galvanized, DI, HSAW, LSAW, Spiral Welded, Rectangular, and Square steel pipes engineered for industrial and infrastructure reliability."
  },
  {
    id: "ms-plates-and-coils",
    name: "MS Plates & Coils",
    shortLabel: "MS Plates and Coils",
    countLabel: "5 Products",
    image: "assets/images/cat_ms_plates.jpg",
    description: "Precision-rolled carbon steel plates, mild steel plates, checkered plates, and hot/cold rolled coils for fabrication, heavy engineering, and structural projects."
  },
  {
    id: "structural-materials",
    name: "Structural Materials",
    shortLabel: "Structural Materials",
    countLabel: "6 Products",
    image: "assets/images/cat_structural.jpg",
    description: "High-strength MS angles, I/H-beams, channels, flats, round bars, and square bars supplying construction frameworks, bridges, and industrial fabrication."
  },
  {
    id: "valves",
    name: "Valves",
    shortLabel: "Valves",
    countLabel: "11 Products",
    image: "assets/images/cat_valves.jpg",
    description: "Industrial-grade bolted-bonnet, double block & bleed, elastomer lined, floating ball, gate/globe/check, knife gate, piston, triple-offset butterfly, and small-bore valves."
  }
];

const MTC_HERO_SLIDES = [
  {
    eyebrow: "Est. 2005 • Thane, Maharashtra",
    title: "Exact and Trusted MS Plates",
    subtitle: "Our MS plates are crafted to meet the highest standards of precision and quality. Perfect for your structural and manufacturing projects where performance matters.",
    ctaText: "Discover Products",
    action: "category",
    target: "ms-plates-and-coils",
    image: "assets/images/hero_plates_hq.jpg"
  },
  {
    eyebrow: "Trusted Industrial Stockist • Pan-India Supply",
    title: "We Make Your Business Better Than Others",
    subtitle: "Since 2005, we've been delivering top-quality pipes, combining innovation and reliability to meet your toughest demands.",
    ctaText: "Explore Our Journey",
    action: "journey",
    target: "",
    image: "assets/images/hero_pipes_hq.jpg"
  },
  {
    eyebrow: "Flow Control & Heavy Piping Solutions",
    title: "Valves You Can Count On",
    subtitle: "Choose from our range of reliable valves, engineered for accurate control and robust performance in any application. Trust us for dependable solutions that work.",
    ctaText: "Discover Valves",
    action: "category",
    target: "valves",
    image: "assets/images/hero_valves_hq.jpg"
  }
];

const MTC_INDUSTRIES = [
  { name: "Water Pipelines", image: "assets/images/ind_water_pipelines.jpg", desc: "Potable water transmission, municipal supply lines, and pumping networks." },
  { name: "Acid & Chemical Sector", image: "assets/images/ind_acid_chemical.jpg", desc: "Corrosion-resistant valves and process piping for chemical plants." },
  { name: "Power Sector", image: "assets/images/ind_power_sector.jpg", desc: "High-temperature, high-pressure boiler lines and structural steel." },
  { name: "Aeronautical Sector", image: "assets/images/ind_aeronautical.jpg", desc: "Precision-grade tubes, plates, and flow control assemblies." },
  { name: "Automobile Sector", image: "assets/images/ind_automobile.jpg", desc: "CR/HR coils, structural sections, and engineered steel bars." },
  { name: "Oil & Gas Sector", image: "assets/images/ind_oil_gas.jpg", desc: "API 5L line pipes and heavy-duty isolation valves." },
  { name: "Paper & Pulp Sector", image: "assets/images/ind_paper_pulp.jpg", desc: "Knife gate valves and durable process piping systems." },
  { name: "Oil & Gas Pipelines", image: "assets/images/ind_oil_gas_pipelines.jpg", desc: "Long-distance HSAW/LSAW welded pipes for hydrocarbons." }
];

const MTC_PRODUCTS = [
  /* ---------- MS PIPES (10) ---------- */
  {
    id: "black-pipes",
    name: "Black Pipes",
    categoryId: "ms-pipes",
    categoryName: "MS Pipes",
    image: "assets/images/prod_black_pipes.jpg",
    summary: "Black pipes are steel pipes with a black oxide coating or natural finish. This coating provides mild corrosion resistance and is commonly used for transporting oil, gas, and other fluids. The \"black\" appearance comes from the uncoated steel or the blackening process during manufacturing.",
    grades: [
      { standard: "IS 1239", detail: "Grade A, Grade B: Standard grades for black pipes in India." },
      { standard: "ASTM A53", detail: "Grade B: Used for general purpose and high-pressure applications." },
      { standard: "API 5L", detail: "Grades B, X42, X46: Suitable for oil and gas pipelines." }
    ],
    sizes: [
      { label: "Nominal Pipe Size (NPS)", value: "Typically ranges from 1/2 inch to 24 inches" },
      { label: "Wall Thickness", value: "Specified in schedules (SCH) or as a specific dimension" }
    ],
    applications: [
      { title: "Oil and Gas", detail: "Used for transporting hydrocarbons and other fluids in pipelines." },
      { title: "Construction", detail: "Employed in structural applications and frameworks." },
      { title: "Water Supply", detail: "Suitable for plumbing systems and industrial water applications." }
    ],
    closingNote: "Black pipes are valued for their strength, ease of fabrication, and cost-effectiveness, making them a popular choice for various industrial and commercial applications."
  },
  {
    id: "di-pipes",
    name: "DI Pipes (Ductile Iron Pipes)",
    categoryId: "ms-pipes",
    categoryName: "MS Pipes",
    image: "assets/images/prod_di_pipes.jpg",
    summary: "Ductile iron (DI) pipes are made from ductile iron, a material known for its strength, flexibility, and resistance to corrosion. They are commonly used in water and sewage systems due to their durability and performance.",
    grades: [
      { standard: "ISO 2531", detail: "K9, K12, K14: Various classes indicating the pipe's pressure rating and wall thickness." },
      { standard: "ASTM A536", detail: "Grade 60-42-10: Standard grade for ductile iron pipes, providing high strength and toughness." },
      { standard: "EN 545", detail: "Class 2, Class 3: Used for water supply and sewage systems." }
    ],
    sizes: [
      { label: "Nominal Pipe Size (NPS)", value: "Typically ranges from 80 mm to 1200 mm" },
      { label: "Wall Thickness", value: "Varies based on pipe diameter and pressure class" }
    ],
    applications: [
      { title: "Water Supply", detail: "Used for potable water distribution systems due to their corrosion resistance and durability." },
      { title: "Sewage and Wastewater", detail: "Employed in sewage and drainage systems for their strength and resistance to abrasion." },
      { title: "Fire Protection", detail: "Suitable for fire hydrant and sprinkler systems, providing reliable and durable performance." }
    ],
    closingNote: "DI pipes combine high tensile strength with excellent impact resistance for long-lasting municipal and industrial water infrastructure."
  },
  {
    id: "erw-pipes",
    name: "ERW (Electric Resistance Welded) Pipes",
    categoryId: "ms-pipes",
    categoryName: "MS Pipes",
    image: "assets/images/prod_erw_pipes.jpg",
    summary: "ERW (Electric Resistance Welded) pipes are manufactured by rolling steel coil into a cylindrical shape and welding the longitudinal seam using electric resistance without filler metal. They offer uniform wall thickness and crisp dimensional accuracy.",
    grades: [
      { standard: "IS 1239 / IS 3589", detail: "Fe 330, Fe 410: Widely used for water, gas, and structural steel pipelines in India." },
      { standard: "ASTM A53", detail: "Grade A & Grade B: Standard carbon steel welded pipe specification." },
      { standard: "API 5L", detail: "Grade B, X42, X52: Used in petroleum and natural gas transport." }
    ],
    sizes: [
      { label: "Nominal Pipe Size (NPS)", value: "Typically ranges from 1/2 inch to 24 inches" },
      { label: "Wall Thickness", value: "Light, Medium, Heavy class or SCH 10 to SCH 80" }
    ],
    applications: [
      { title: "Water & Gas Distribution", detail: "Ideal for municipal pipelines, borewells, and HVAC lines." },
      { title: "Structural & Scaffolding", detail: "Used in construction, sheds, fencing, and fabrication." },
      { title: "Industrial Process", detail: "Reliable for low- to medium-pressure fluid conveyance." }
    ],
    closingNote: "ERW pipes provide an ideal balance of strength, dimensional consistency, and economical project cost."
  },
  {
    id: "galvanized-pipes",
    name: "Galvanized Pipes",
    categoryId: "ms-pipes",
    categoryName: "MS Pipes",
    image: "assets/images/prod_galvanized_pipes.jpg",
    summary: "Galvanized Iron (GI) / Galvanized steel pipes are coated with a protective layer of zinc via hot-dip galvanizing to prevent rust and corrosion, extending service life in outdoor and moisture-rich environments.",
    grades: [
      { standard: "IS 1239 (Part 1)", detail: "Light, Medium, and Heavy class galvanized mild steel tubes." },
      { standard: "ASTM A53", detail: "Hot-dipped zinc-coated welded and seamless steel pipe." },
      { standard: "BS 1387", detail: "Standard specification for screwed and socketed steel tubes." }
    ],
    sizes: [
      { label: "Nominal Bore (NB)", value: "15 mm (1/2 inch) to 150 mm (6 inches) and up" },
      { label: "Coating Thickness", value: "Hot-dip zinc coating per IS 4736 standards" }
    ],
    applications: [
      { title: "Potable Water Plumbing", detail: "Corrosion-protected distribution in residential and commercial buildings." },
      { title: "Agriculture & Irrigation", detail: "Exposed field irrigation and pumping networks." },
      { title: "Outdoor Structures", detail: "Handrails, street lighting poles, and protective fencing." }
    ],
    closingNote: "Galvanized pipes deliver decades of maintenance-free corrosion protection in humid and coastal climates."
  },
  {
    id: "hsaw-pipes",
    name: "HSAW Pipes",
    categoryId: "ms-pipes",
    categoryName: "MS Pipes",
    image: "assets/images/prod_hsaw_pipes.jpg",
    summary: "HSAW (Helically Submerged Arc Welded) pipes are formed by spiraling hot-rolled steel coil at an angle and welding both inside and outside seams using the submerged arc welding process for large-diameter transmission.",
    grades: [
      { standard: "IS 3589", detail: "Fe 330, Fe 410, Fe 450: Large-diameter steel pipes for water and sewage." },
      { standard: "API 5L", detail: "Grades B, X42, X52, X60, X70: Oil and gas line pipe standards." },
      { standard: "AWWA C200", detail: "Water transmission pipe standard." }
    ],
    sizes: [
      { label: "Outside Diameter", value: "Typically ranges from 219 mm (8 inches) to 3000 mm (120 inches)" },
      { label: "Wall Thickness", value: "6 mm to 25 mm depending on pressure class" }
    ],
    applications: [
      { title: "Long-Distance Water Mains", detail: "High-volume water supply, lift irrigation, and hydro projects." },
      { title: "Piling & Foundations", detail: "Marine jetties, bridges, and deep foundation piling." },
      { title: "Oil & Gas Transmission", detail: "Reliable large-diameter hydrocarbon lines." }
    ],
    closingNote: "HSAW pipes offer unmatched flexibility in diameter manufacturing with high structural rigidity."
  },
  {
    id: "lsaw-pipes",
    name: "LSAW (Longitudinal Submerged Arc Welded)",
    categoryId: "ms-pipes",
    categoryName: "MS Pipes",
    image: "assets/images/prod_lsaw_pipes.jpg",
    summary: "LSAW pipes are produced by forming hot-rolled steel plates into a cylindrical shape and welding them along the length with submerged arc welding processes. This method provides strong, high-quality welds ideal for high-pressure and large-diameter applications.",
    grades: [
      { standard: "API 5L", detail: "Grades X42, X46, X52, X56, X60, X65: Used for pipelines in the oil and gas industry." },
      { standard: "ASTM A252", detail: "Grades 1, 2, 3: Suitable for piling applications." },
      { standard: "ISO 3183", detail: "L245, L290, L360, L415: For natural gas and petroleum pipelines." }
    ],
    sizes: [
      { label: "Nominal Pipe Size (NPS)", value: "Typically ranges from 16 inches to 60 inches" },
      { label: "Wall Thickness", value: "Varies according to pipe diameter and application requirements" }
    ],
    applications: [
      { title: "Oil and Gas Transmission", detail: "Ideal for long-distance pipelines due to their strength and durability." },
      { title: "Water Supply", detail: "Used in large-diameter water mains and distribution systems." },
      { title: "Structural Applications", detail: "Employed in piling, foundation work, and other structural supports." }
    ],
    closingNote: "LSAW pipes are valued for their strength, ability to handle high pressures, and suitability for large-diameter applications, making them essential for major infrastructure projects and industrial applications."
  },
  {
    id: "rectangular-pipes",
    name: "Rectangular Pipes",
    categoryId: "ms-pipes",
    categoryName: "MS Pipes",
    image: "assets/images/prod_rectangular_pipes.jpg",
    summary: "Rectangular Hollow Sections (RHS) provide high bending strength along the major axis, clean flat surfaces for easy fabrication, and modern aesthetics for structural frameworks and architectural builds.",
    grades: [
      { standard: "IS 4923", detail: "YST 210, YST 240, YST 310: Hollow steel sections for structural use." },
      { standard: "ASTM A500", detail: "Grade B & C: Cold-formed welded structural tubing." },
      { standard: "EN 10219", detail: "S235, S275, S355 structural hollow sections." }
    ],
    sizes: [
      { label: "Section Dimensions", value: "Typically 40×20 mm up to 300×200 mm" },
      { label: "Wall Thickness", value: "1.6 mm to 10 mm depending on load rating" }
    ],
    applications: [
      { title: "Industrial Warehouses", detail: "Trusses, purlins, mezzanines, and steel building frames." },
      { title: "Machinery & Frames", detail: "Equipment chassis, conveyors, and heavy trailers." },
      { title: "Architecture & Solar", detail: "Canopies, pergolas, and solar mounting structures." }
    ],
    closingNote: "Rectangular pipes combine superior load-to-weight efficiency with sleek visual finish."
  },
  {
    id: "seamless-pipes",
    name: "Seamless Pipes",
    categoryId: "ms-pipes",
    categoryName: "MS Pipes",
    image: "assets/images/prod_seamless_pipes.jpg",
    summary: "Seamless carbon steel pipes are manufactured from solid steel billets without any welded seam, delivering superior pressure containment, uniformity, and safety in critical high-temperature industrial service.",
    grades: [
      { standard: "ASTM A106", detail: "Grade B & C: High-temperature service seamless carbon steel pipes." },
      { standard: "ASTM A53 / API 5L", detail: "Grade B, X42–X65: Line pipe and general industrial pressure service." },
      { standard: "DIN 17175 / IS 1239", detail: "Boiler tubes and high-pressure hydraulic tubing." }
    ],
    sizes: [
      { label: "Nominal Pipe Size (NPS)", value: "1/2 inch to 24 inches (SCH 20 to SCH XXS)" },
      { label: "Length", value: "Single Random (SRL) & Double Random (DRL) or cut-to-length" }
    ],
    applications: [
      { title: "Power Plants & Boilers", detail: "High-pressure steam lines and heat exchanger tubing." },
      { title: "Refineries & Petrochemicals", detail: "Critical process lines carrying volatile fluids." },
      { title: "Hydraulic & Mechanical", detail: "Cylinders, bearings, and precision engineering assemblies." }
    ],
    closingNote: "With no longitudinal weld seam, seamless pipes offer the highest margin of safety under extreme stress."
  },
  {
    id: "spiral-welded-pipes",
    name: "Spiral Welded Pipes",
    categoryId: "ms-pipes",
    categoryName: "MS Pipes",
    image: "assets/images/prod_spiral_welded_pipes.jpg",
    summary: "Spiral welded pipes are engineered by helically winding steel strip and applying double-sided submerged arc welds, providing exceptional strength-to-cost ratio for large-diameter utility and piling installations.",
    grades: [
      { standard: "IS 3589", detail: "Fe 330, Fe 410: Water transmission and industrial piping." },
      { standard: "API 5L", detail: "Grade B to X70: Oil and gas pipeline service." },
      { standard: "ASTM A252", detail: "Grades 1, 2, 3: Structural steel pipe piles." }
    ],
    sizes: [
      { label: "Outside Diameter", value: "219 mm to 2500 mm and above" },
      { label: "Wall Thickness", value: "5 mm to 25 mm" }
    ],
    applications: [
      { title: "Municipal Water & Sewage", detail: "Trunk mains and storm-water drainage lines." },
      { title: "Civil Piling", detail: "Bridges, flyovers, and marine foundation support." },
      { title: "Dredging & Slurry", detail: "Abrasion-resistant bulk material transfer." }
    ],
    closingNote: "Spiral welded pipes offer custom lengths and large diameters with dependable weld integrity."
  },
  {
    id: "square-pipes",
    name: "Square Pipes",
    categoryId: "ms-pipes",
    categoryName: "MS Pipes",
    image: "assets/images/prod_square_pipes.jpg",
    summary: "Square pipes (SHS — Square Hollow Sections) deliver symmetrical structural strength, easy welding on flat faces, and clean modern geometry for construction, manufacturing, and other sectors where uniform strength and rigidity are required.",
    grades: [
      { standard: "IS 4923", detail: "YST 210, YST 240: Standard grades for square pipes in India." },
      { standard: "ASTM A500", detail: "Grade B: Commonly used for structural purposes and provides good weldability." },
      { standard: "BS 4848", detail: "Part 1: Specifies requirements for square hollow sections used in construction." }
    ],
    sizes: [
      { label: "Side Length", value: "Typically ranges from 20 mm to 300 mm" },
      { label: "Wall Thickness", value: "Usually ranges from 2 mm to 10 mm, depending on the size and application" }
    ],
    applications: [
      { title: "Construction", detail: "Used in structural frameworks, columns, and beams for buildings and infrastructure projects." },
      { title: "Manufacturing", detail: "Employed in the production of machinery, equipment, and supports." },
      { title: "Automotive", detail: "Suitable for parts and components in automotive and transportation industries." }
    ],
    closingNote: "Square pipes are valued for their strength, versatility, and ease of fabrication, making them suitable for a wide range of structural and industrial applications."
  },

  /* ---------- MS PLATES & COILS (5) ---------- */
  {
    id: "carbon-steel-plates",
    name: "Carbon Steel Plates",
    categoryId: "ms-plates-and-coils",
    categoryName: "MS Plates & Coils",
    image: "assets/images/prod_carbon_steel_plates.jpg",
    summary: "Heavy-duty carbon steel plates engineered for high strength, weldability, and load-bearing durability across pressure vessels, bridges, shipyards, and industrial storage tanks.",
    grades: [
      { standard: "ASTM A36 / A516", detail: "Grade 60, 65, 70: Structural and boiler/pressure vessel quality plates." },
      { standard: "IS 2062", detail: "E250, E350: Indian standard hot-rolled medium and high tensile steel." },
      { standard: "SA 516 Gr.70", detail: "Moderate and lower-temperature pressure vessel service." }
    ],
    sizes: [
      { label: "Thickness", value: "5 mm to 150 mm (custom plates available)" },
      { label: "Standard Dimensions", value: "1500×6000 mm, 2000×6000 mm, 2500×12000 mm" }
    ],
    applications: [
      { title: "Pressure Vessels & Boilers", detail: "Refinery vessels, heat exchangers, and storage spheres." },
      { title: "Heavy Fabrication", detail: "Crane booms, base plates, and bridge girders." },
      { title: "Shipbuilding & Offshore", detail: "Hulls, decks, and marine structural platforms." }
    ],
    closingNote: "Carbon steel plates are supplied with mill test certificates ensuring chemical and mechanical compliance."
  },
  {
    id: "checkered-plates",
    name: "Checkered Plates",
    categoryId: "ms-plates-and-coils",
    categoryName: "MS Plates & Coils",
    image: "assets/images/prod_checkered_plates.jpg",
    summary: "MS checkered (tear-drop / diamond) plates feature raised anti-slip patterns rolled onto one side, providing dependable grip, wear resistance, and load capacity for industrial flooring and walkways.",
    grades: [
      { standard: "IS 3502", detail: "Standard specification for steel checkered plates in India." },
      { standard: "IS 2062", detail: "E250A / E250BR structural base grades." },
      { standard: "ASTM A786", detail: "Rolled steel floor plates." }
    ],
    sizes: [
      { label: "Thickness", value: "3 mm to 12 mm (base plate thickness)" },
      { label: "Standard Sizes", value: "1250×2500 mm, 1500×6000 mm" }
    ],
    applications: [
      { title: "Industrial Walkways & Stairs", detail: "Catwalks, mezzanine decking, and staircase treads." },
      { title: "Transport & Logistics", detail: "Truck beds, loading ramps, and trailer flooring." },
      { title: "Factory Platforms", detail: "Oil-resistant anti-slip machine platforms." }
    ],
    closingNote: "Checkered plates maximize workplace safety without sacrificing structural strength."
  },
  {
    id: "cold-rolled-coils",
    name: "Cold Rolled Plates & Coils",
    categoryId: "ms-plates-and-coils",
    categoryName: "MS Plates & Coils",
    image: "assets/images/prod_cold_rolled_coils.jpg",
    summary: "Cold Rolled (CR) steel plates and coils undergo room-temperature rolling after hot rolling, delivering ultra-smooth surface finish, tight dimensional tolerances, and excellent formability for precision manufacturing.",
    grades: [
      { standard: "IS 513", detail: "O, D, DD, EDD grades for drawing and deep-drawing applications." },
      { standard: "ASTM A1008", detail: "Commercial Steel (CS), Drawing Steel (DS)." },
      { standard: "JIS G3141", detail: "SPCC, SPCD, SPCE cold-reduced steel sheets." }
    ],
    sizes: [
      { label: "Thickness", value: "0.3 mm to 3.0 mm" },
      { label: "Width", value: "900 mm to 1525 mm (sheets or slit coils)" }
    ],
    applications: [
      { title: "Automotive Panels", detail: "Precision body panels, brackets, and stamped enclosures." },
      { title: "Electrical & Appliances", detail: "Switchgear cabinets, control panels, and white goods." },
      { title: "Steel Furniture & Drums", detail: "Racks, lockers, and high-finish industrial containers." }
    ],
    closingNote: "Cold rolled coils deliver superior paintability and repeatable press-shop precision."
  },
  {
    id: "hot-rolled-coils",
    name: "Hot Rolled Plates & Coils",
    categoryId: "ms-plates-and-coils",
    categoryName: "MS Plates & Coils",
    image: "assets/images/prod_hot_rolled_coils.jpg",
    summary: "Hot Rolled (HR) plates and coils are rolled above recrystallization temperature for superior malleability and toughness, making them the foundational material for pipe manufacturing, heavy fabrication, and civil infrastructure.",
    grades: [
      { standard: "IS 2062", detail: "E250, E350 structural hot-rolled steel." },
      { standard: "IS 1079", detail: "Hot-rolled carbon steel sheets and strips." },
      { standard: "ASTM A1011 / A36", detail: "Commercial and structural hot-rolled coils." }
    ],
    sizes: [
      { label: "Thickness", value: "1.6 mm to 25 mm (coils) / up to 120 mm (plates)" },
      { label: "Width", value: "1000 mm to 2500 mm" }
    ],
    applications: [
      { title: "Pipe & Tube Mills", detail: "Primary feedstock for ERW, HSAW, and hollow sections." },
      { title: "Heavy Engineering", detail: "Frames, railway wagons, silos, and PEB columns." },
      { title: "General Construction", detail: "Gusset plates, base plates, and welded assemblies." }
    ],
    closingNote: "HR coils and plates combine high weldability with competitive large-volume pricing."
  },
  {
    id: "mild-steel-plates",
    name: "Mild Steel Plates",
    categoryId: "ms-plates-and-coils",
    categoryName: "MS Plates & Coils",
    image: "assets/images/prod_mild_steel_plates.jpg",
    summary: "Versatile low-carbon Mild Steel (MS) plates crafted to meet high standards of precision and quality. Easy to cut, bend, drill, and weld for everyday structural and manufacturing projects.",
    grades: [
      { standard: "IS 2062", detail: "E250 A / B / BR / C: Standard Indian mild steel structural grade." },
      { standard: "ASTM A36", detail: "Widely used carbon structural steel plate." },
      { standard: "EN 10025", detail: "S235JR, S275JR structural steel plates." }
    ],
    sizes: [
      { label: "Thickness", value: "3 mm to 100 mm" },
      { label: "Standard Sheet Sizes", value: "1250×2500 mm, 1500×6000 mm, 2000×6000 mm" }
    ],
    applications: [
      { title: "Structural & PEB", detail: "Base plates, built-up columns, and industrial sheds." },
      { title: "Tanks & Ducting", detail: "Water storage tanks, hoppers, and air ducts." },
      { title: "General Fabrication", detail: "Machinery bases, brackets, and repair works." }
    ],
    closingNote: "Stocked in full range of thicknesses with prompt cutting and dispatch support from our Thane godown."
  },

  /* ---------- STRUCTURAL MATERIALS (6) ---------- */
  {
    id: "ms-angles",
    name: "MS Angles",
    categoryId: "structural-materials",
    categoryName: "Structural Materials",
    image: "assets/images/prod_ms_angles.jpg",
    summary: "Hot-rolled Mild Steel equal and unequal L-shaped angle sections providing reliable corner rigidity, bracing strength, and ease of bolting or welding across industrial structures.",
    grades: [
      { standard: "IS 2062", detail: "E250A, E250B, E350 structural angle grades." },
      { standard: "IS 808", detail: "Dimensional standard for hot-rolled steel angle sections." },
      { standard: "ASTM A36", detail: "Structural carbon steel angles." }
    ],
    sizes: [
      { label: "Equal Angles", value: "25×25×3 mm up to 200×200×25 mm" },
      { label: "Standard Length", value: "6 meters and 12 meters" }
    ],
    applications: [
      { title: "Transmission Towers", detail: "Power grid towers, telecom masts, and substation structures." },
      { title: "Industrial Sheds", detail: "Roof trusses, bracing members, and stair supports." },
      { title: "Shelving & Racks", detail: "Heavy-duty warehouse storage frames and cable trays." }
    ],
    closingNote: "MS angles are available in both black and hot-dip galvanized finishes."
  },
  {
    id: "ms-beams",
    name: "MS Beams (I-beams and H-beams)",
    categoryId: "structural-materials",
    categoryName: "Structural Materials",
    image: "assets/images/prod_ms_beams.jpg",
    summary: "High-load structural MS I-beams (ISMB) and wide-flange H-beams (ISHB/NPB) engineered to carry heavy vertical and bending loads in commercial buildings, factories, and bridges.",
    grades: [
      { standard: "IS 2062", detail: "E250 & E350 structural beam grades." },
      { standard: "IS 808", detail: "ISMB, ISLB, ISHB, and ISWB sections." },
      { standard: "ASTM A36 / A992", detail: "Wide-flange beams for heavy structural engineering." }
    ],
    sizes: [
      { label: "Section Depth", value: "100 mm (ISMB 100) to 600 mm (ISMB 600)" },
      { label: "Standard Length", value: "6 meters, 9 meters, 12 meters" }
    ],
    applications: [
      { title: "Multi-Story Buildings", detail: "Primary columns, floor girders, and steel decks." },
      { title: "Factory Crane Girders", detail: "Overhead EOT crane runways and industrial mezzanines." },
      { title: "Bridges & Flyovers", detail: "High-span highway and railway bridge superstructures." }
    ],
    closingNote: "Supplied straight, certified, and ready for heavy fabrication yards."
  },
  {
    id: "ms-channels",
    name: "MS Channels",
    categoryId: "structural-materials",
    categoryName: "Structural Materials",
    image: "assets/images/prod_ms_channels.jpg",
    summary: "Hot-rolled C-shaped Mild Steel channels (ISMC) featuring high flexural strength and convenient flat flanges for bolting in framing, chassis, and industrial support systems.",
    grades: [
      { standard: "IS 2062", detail: "E250 & E350 structural quality steel." },
      { standard: "IS 808", detail: "Standard dimensions for ISMC / ISLC channels." },
      { standard: "ASTM A36", detail: "Structural C-channel specification." }
    ],
    sizes: [
      { label: "Section Depth", value: "75×40 mm (ISMC 75) to 400×100 mm (ISMC 400)" },
      { label: "Standard Length", value: "6 meters and 12 meters" }
    ],
    applications: [
      { title: "Vehicle Chassis & Trailers", detail: "Commercial truck beds, frames, and rail wagons." },
      { title: "PEB & Purlins", detail: "Roofing supports, wall girts, and pipe racks." },
      { title: "Equipment Frames", detail: "Skid bases for pumps, generators, and compressors." }
    ],
    closingNote: "MS channels offer reliable structural strength across commercial and industrial construction."
  },
  {
    id: "ms-flats",
    name: "MS Flats",
    categoryId: "structural-materials",
    categoryName: "Structural Materials",
    image: "assets/images/prod_ms_flats.jpg",
    summary: "Mild Steel flat bars with uniform rectangular cross-section, ideal for earthing strips, gratings, structural stiffeners, brackets, and architectural metalwork.",
    grades: [
      { standard: "IS 2062", detail: "E250A / E250BR structural flat bars." },
      { standard: "IS 1730", detail: "Dimensions for steel flats for structural and general engineering." },
      { standard: "ASTM A36", detail: "General purpose hot-rolled flat bar." }
    ],
    sizes: [
      { label: "Width × Thickness", value: "20×3 mm up to 200×25 mm" },
      { label: "Standard Length", value: "6 meters (cut lengths available)" }
    ],
    applications: [
      { title: "Earthing & Electrical", detail: "GI/MS earthing strips and cable tray supports." },
      { title: "Fabrication & Gratings", detail: "Floor gratings, base strips, and door/window grills." },
      { title: "Industrial Clamps", detail: "Pipe hangers, stiffener plates, and brackets." }
    ],
    closingNote: "MS flats deliver clean edges and smooth weldability for rapid workshop processing."
  },
  {
    id: "ms-round-bar",
    name: "MS Round Bar",
    categoryId: "structural-materials",
    categoryName: "Structural Materials",
    image: "assets/images/prod_ms_round_bar.jpg",
    summary: "Solid cylindrical Mild Steel round bars featuring excellent machinability, ductility, and uniform metallurgical structure for shafts, fasteners, anchor bolts, and general engineering.",
    grades: [
      { standard: "IS 2062", detail: "E250 / E350 hot-rolled steel round bars." },
      { standard: "EN 8 / EN 1A", detail: "Machinable and medium-carbon engineering grades." },
      { standard: "ASTM A36", detail: "Structural carbon steel round bars." }
    ],
    sizes: [
      { label: "Diameter", value: "6 mm to 200 mm (hot rolled & bright drawn)" },
      { label: "Standard Length", value: "6 meters" }
    ],
    applications: [
      { title: "Foundation Anchor Bolts", detail: "Heavy J-bolts, L-bolts, and structural tie rods." },
      { title: "Machine Components", detail: "Shafts, pins, axles, bushes, and couplings." },
      { title: "General Engineering", detail: "Forgings, grills, and industrial fabrication." }
    ],
    closingNote: "Supplied in hot-rolled black finish or precision bright bar finish on request."
  },
  {
    id: "ms-square-bar",
    name: "MS Square Bar",
    categoryId: "structural-materials",
    categoryName: "Structural Materials",
    image: "assets/images/prod_ms_square_bar.jpg",
    summary: "Solid square-section Mild Steel bars engineered for high torsional resistance, clean corner geometry, and effortless cutting or machining in heavy machinery and decorative/structural frameworks.",
    grades: [
      { standard: "IS 2062", detail: "E250A / E250B structural steel bars." },
      { standard: "IS 1732", detail: "Steel bars for structural and general engineering." },
      { standard: "ASTM A36", detail: "Carbon steel square bars." }
    ],
    sizes: [
      { label: "Side Width", value: "8 mm to 150 mm square" },
      { label: "Standard Length", value: "6 meters" }
    ],
    applications: [
      { title: "Machine Tools & Keys", detail: "Parallel keys, tooling rails, and heavy guides." },
      { title: "Architectural Metalwork", detail: "Heavy gates, security grilles, and railings." },
      { title: "Industrial Frames", detail: "High-strength brackets, base frames, and spacers." }
    ],
    closingNote: "MS square bars deliver dependable strength and clean aesthetic finish across fabrication tasks."
  },

  /* ---------- VALVES (11) ---------- */
  {
    id: "bolted-bonnet-valves",
    name: "Bolted-bonnet Valves",
    categoryId: "valves",
    categoryName: "Valves",
    image: "assets/images/prod_bolted_bonnet_valves.jpg",
    summary: "Bolted-bonnet valves are characterized by their removable bonnet, which is secured to the valve body with bolts. This design allows for easier maintenance and repair of the valve internals without removing the entire valve from the pipeline.",
    grades: [
      { standard: "Carbon Steel", detail: "A105, A216 WCB: Suitable for general service, providing good strength and durability." },
      { standard: "Stainless Steel", detail: "304, 316: Offers enhanced corrosion resistance and high-temperature performance." },
      { standard: "Alloy Steel", detail: "A182 F11, F22: For high-pressure and high-temperature applications." }
    ],
    sizes: [
      { label: "Diameter", value: "Typically ranges from 2 inches to 48 inches" },
      { label: "Pressure Rating", value: "ASME Class 150, 300, 600, 900, 1500, 2500" }
    ],
    applications: [
      { title: "Oil and Gas", detail: "Used in pipelines and facilities requiring reliable isolation and ease of maintenance." },
      { title: "Chemical Processing", detail: "Ideal for handling various chemicals with the benefit of easy internal access for maintenance." },
      { title: "Water Treatment", detail: "Provides reliable shut-off and control in water and wastewater systems, with the advantage of simple repair and maintenance." }
    ],
    closingNote: "These valves are valued for their robust construction and convenience in maintenance, making them suitable for demanding applications where accessibility and reliability are critical."
  },
  {
    id: "cast-fabricated-steel-valves",
    name: "Cast & Fabricated Steel Valves",
    categoryId: "valves",
    categoryName: "Valves",
    image: "assets/images/prod_cast_steel_valves.jpg",
    summary: "Heavy-duty cast and fabricated steel industrial valves engineered for large-diameter isolation, high-pressure regulation, and long-term mechanical reliability in demanding plants.",
    grades: [
      { standard: "Carbon Steel", detail: "ASTM A216 WCB / WCC for general industrial and steam service." },
      { standard: "Low Temp & Alloy Steel", detail: "A352 LCB, A217 WC6 / WC9." },
      { standard: "Stainless Steel", detail: "A351 CF8 / CF8M for corrosive service." }
    ],
    sizes: [
      { label: "Diameter", value: "2 inches to 80 inches (fabricated custom sizes available)" },
      { label: "Design Standard", value: "API 600, API 609, ASME B16.34" }
    ],
    applications: [
      { title: "Power Generation", detail: "Cooling water isolation, steam headers, and turbine lines." },
      { title: "Refineries & Petrochemicals", detail: "High-flow process manifolds and tank farms." },
      { title: "Steel & Mining Plants", detail: "Heavy utility and exhaust gas isolation." }
    ],
    closingNote: "Built for extreme operating cycles with precision-machined seating surfaces."
  },
  {
    id: "double-block-bleed-valves",
    name: "Double Block & Bleed Valves",
    categoryId: "valves",
    categoryName: "Valves",
    image: "assets/images/prod_double_block_bleed_valves.jpg",
    summary: "Double Block & Bleed (DBB) valves integrate two independent isolation barriers with a central bleed/vent cavity in one compact body, ensuring zero-leakage safety during pipeline maintenance.",
    grades: [
      { standard: "Carbon & Alloy Steel", detail: "ASTM A216 WCB, A105, A350 LF2." },
      { standard: "Stainless & Duplex", detail: "316, F51, F53 for offshore and sour gas environments." }
    ],
    sizes: [
      { label: "Diameter", value: "1/2 inch to 36 inches" },
      { label: "Pressure Class", value: "ASME Class 150 to 2500" }
    ],
    applications: [
      { title: "Oil & Gas Safety Isolation", detail: "Zero-leakage positive isolation for upstream and downstream lines." },
      { title: "Chemical Sampling", detail: "Safe draining, venting, and pressure gauge hook-ups." },
      { title: "Tank Farm Manifolds", detail: "Prevents cross-contamination between product headers." }
    ],
    closingNote: "DBB valves reduce flange leak points, installation weight, and maintenance downtime."
  },
  {
    id: "elastomer-lined-valves",
    name: "Elastomer Lined Valves",
    categoryId: "valves",
    categoryName: "Valves",
    image: "assets/images/prod_elastomer_lined_valves.jpg",
    summary: "Industrial valves internally lined with resilient EPDM, NBR, Viton, or PTFE elastomers to isolate metal bodies from aggressive acids, alkalis, brines, and abrasive slurries.",
    grades: [
      { standard: "Body Material", detail: "Ductile Iron (GGG40), Cast Steel WCB, SS 304/316." },
      { standard: "Lining Options", detail: "EPDM, NBR, Neoprene, Hypalon, Viton, PTFE." }
    ],
    sizes: [
      { label: "Diameter", value: "40 mm (1.5 inch) to 1200 mm (48 inches)" },
      { label: "Operation", value: "Lever, worm gear, pneumatic, or electric actuator" }
    ],
    applications: [
      { title: "Acid & Chemical Plants", detail: "Bubble-tight shut-off for corrosive media." },
      { title: "Water Desalination & ETP", detail: "Seawater, brine, and effluent treatment systems." },
      { title: "Slurry Handling", detail: "Abrasion resistance in mining and mineral processing." }
    ],
    closingNote: "Elastomer linings extend valve lifespan dramatically while reducing alloy body costs."
  },
  {
    id: "floating-ball-valves",
    name: "Floating Ball Valves",
    categoryId: "valves",
    categoryName: "Valves",
    image: "assets/images/prod_floating_ball_valves.jpg",
    summary: "Quarter-turn floating ball valves where upstream line pressure pushes the precision-ground sphere tightly against the downstream PTFE seat, providing reliable bi-directional bubble-tight shut-off.",
    grades: [
      { standard: "Body Grades", detail: "ASTM A216 WCB, A351 CF8 (304), CF8M (316), A105." },
      { standard: "Design Standard", detail: "API 6D, BS 5351, Fire-Safe API 607." }
    ],
    sizes: [
      { label: "Diameter", value: "1/2 inch to 10 inches (full bore & reduced bore)" },
      { label: "End Connections", value: "Flanged (ASME B16.5), Screwed, Socket Weld" }
    ],
    applications: [
      { title: "Oil & Gas Skid Piping", detail: "Compact quick-acting on/off shut-off." },
      { title: "Pharmaceutical & Food", detail: "Clean stainless steel fluid isolation." },
      { title: "HVAC & Utility Lines", detail: "Low pressure-drop water, air, and steam control." }
    ],
    closingNote: "Available with anti-static devices, blow-out proof stems, and locking levers."
  },
  {
    id: "gate-globe-check-valves",
    name: "Gate, Globe, Check, Ball & Butterfly Valves",
    categoryId: "valves",
    categoryName: "Valves",
    image: "assets/images/prod_gate_globe_check_valves.jpg",
    summary: "Complete suite of core industrial flow control valves — Gate (full-flow isolation), Globe (throttling), Check (non-return), Ball (quick shut-off), and Butterfly (compact large-bore control).",
    grades: [
      { standard: "Carbon & Forged Steel", detail: "ASTM A216 WCB, A105, A352 LCB." },
      { standard: "Stainless & Alloy Steel", detail: "CF8, CF8M, F11, F22, Duplex." },
      { standard: "Compliance", detail: "API 600, API 602, BS 1873, BS 1868, API 594." }
    ],
    sizes: [
      { label: "Diameter", value: "1/2 inch to 48 inches" },
      { label: "Pressure Rating", value: "Class 150 to Class 2500 / PN10 to PN40" }
    ],
    applications: [
      { title: "Refineries & Petrochemical", detail: "Complete project valve packages under one roof." },
      { title: "Power & Boilers", detail: "Feedwater, condensate, and steam isolation." },
      { title: "Water & Fire Fighting", detail: "Pumping stations and industrial hydrants." }
    ],
    closingNote: "One-stop sourcing simplifies QA documentation, inspection, and site delivery."
  },
  {
    id: "globe-butterfly-segmented-ball-valves",
    name: "Globe, Butterfly & Segmented Ball Valves",
    categoryId: "valves",
    categoryName: "Valves",
    image: "assets/images/prod_globe_butterfly_segmented_valves.jpg",
    summary: "Precision automated control valves including pneumatic globe, eccentric butterfly, and V-port segmented ball valves designed for accurate flow modulation, pressure regulation, and automated process loops.",
    grades: [
      { standard: "Body Materials", detail: "WCB, WC6, CF8M, Alloy 20, Hastelloy options." },
      { standard: "Actuation", detail: "Pneumatic diaphragm/cylinder, electro-hydraulic, smart positioners." }
    ],
    sizes: [
      { label: "Diameter", value: "1 inch to 36 inches" },
      { label: "Leakage Class", value: "FCI 70-2 Class IV, Class V, Class VI" }
    ],
    applications: [
      { title: "Chemical Dosing & Control", detail: "High-accuracy automated flow modulation." },
      { title: "Power & Process Steam", detail: "Pressure-reducing and desuperheating loops." },
      { title: "Paper & Pulp Stock", detail: "Shear-cutting V-port segmented ball control." }
    ],
    closingNote: "Engineered for repeatable control accuracy and seamless DCS/PLC integration."
  },
  {
    id: "knife-gate-valves",
    name: "Knife Gate Valves",
    categoryId: "valves",
    categoryName: "Valves",
    image: "assets/images/prod_knife_gate_valves.jpg",
    summary: "Sharp-beveled stainless steel blade gate valves built specifically to slice through thick fluids, fibrous pulp, dry powders, and abrasive slurries without clogging.",
    grades: [
      { standard: "Body & Gate", detail: "CI / DI / WCB body with SS 304 / SS 316 knife gate." },
      { standard: "Seating", detail: "Metal-to-metal, EPDM, NBR, PTFE resilient seats." }
    ],
    sizes: [
      { label: "Diameter", value: "50 mm (2 inches) to 1200 mm (48 inches)" },
      { label: "Design Style", value: "Wafer, lugged, unidirectional & bi-directional" }
    ],
    applications: [
      { title: "Paper & Pulp Mills", detail: "Stock lines, black liquor, and fiber isolation." },
      { title: "Wastewater & ETP", detail: "Sludge handling and grit chamber isolation." },
      { title: "Cement & Mining", detail: "Fly ash, coal slurry, and bulk dry solids." }
    ],
    closingNote: "Compact wafer face-to-face dimensions make installation quick in tight pipe racks."
  },
  {
    id: "piston-valves",
    name: "Piston Valves",
    categoryId: "valves",
    categoryName: "Valves",
    image: "assets/images/prod_piston_valves.jpg",
    summary: "Glandless seatless piston valves utilizing a polished stainless steel piston sliding between compressed graphite/PTFE sealing rings for leak-free steam and thermal-oil service.",
    grades: [
      { standard: "Body Grades", detail: "Forged Steel A105, Cast Steel WCB, SG Iron, SS 316." },
      { standard: "Sealing Rings", detail: "Flexible graphite / stainless steel laminated rings." }
    ],
    sizes: [
      { label: "Diameter", value: "15 mm (1/2 inch) to 200 mm (8 inches)" },
      { label: "End Connections", value: "Flanged (PN16/PN40/Class 150/300), Screwed, SW" }
    ],
    applications: [
      { title: "Steam Systems", detail: "Zero stem leakage saves significant steam energy costs." },
      { title: "Thermic Fluid / Hot Oil", detail: "Safe sealing at elevated operating temperatures." },
      { title: "Process Condensate", detail: "Long service intervals with replaceable sealing rings." }
    ],
    closingNote: "Maintenance-friendly ring replacement restores like-new bubble-tight shut-off in minutes."
  },
  {
    id: "triple-offset-butterfly-valves",
    name: "Triple-offset Butterfly Valves",
    categoryId: "valves",
    categoryName: "Valves",
    image: "assets/images/prod_triple_offset_butterfly_valves.jpg",
    summary: "Metal-seated zero-leakage triple-offset butterfly valves (TOV) with non-rubbing cam action geometry, combining lightweight quarter-turn efficiency with severe-service fire-safe performance.",
    grades: [
      { standard: "Body & Disc", detail: "WCB, LCB, CF8M, Duplex with Stellite hard-faced seat." },
      { standard: "Standards", detail: "API 609 Category B, Fire-Safe API 607, ISO 5208 Rate A." }
    ],
    sizes: [
      { label: "Diameter", value: "3 inches to 60 inches" },
      { label: "Pressure Rating", value: "ASME Class 150, 300, 600" }
    ],
    applications: [
      { title: "LNG & Cryogenics", detail: "Metal-to-metal sealing from -196°C to +600°C." },
      { title: "Refineries & Power", detail: "High-temperature superheated steam and flare gas." },
      { title: "District Energy", detail: "Compact low-torque alternative to bulky gate valves." }
    ],
    closingNote: "Friction-free seating delivers dramatically lower operating torque and extended cycle life."
  },
  {
    id: "small-bore-valves",
    name: "Small-bore Valves",
    categoryId: "valves",
    categoryName: "Valves",
    image: "assets/images/prod_small_bore_valves.jpg",
    summary: "Forged steel high-pressure small-bore gate, globe, and check valves crafted for instrumentation, steam traps, drains, vents, and compact utility piping.",
    grades: [
      { standard: "Forged Carbon Steel", detail: "ASTM A105, A350 LF2." },
      { standard: "Alloy & Stainless", detail: "A182 F11, F22, F304, F316." },
      { standard: "Standards", detail: "API 602, BS 5352, ASME B16.34." }
    ],
    sizes: [
      { label: "Diameter", value: "1/4 inch to 2 inches (DN8 to DN50)" },
      { label: "Pressure Class", value: "Class 800, 1500, 2500" }
    ],
    applications: [
      { title: "Boiler Drains & Vents", detail: "High-pressure blowdown and instrument isolation." },
      { title: "Petrochemical Sampling", detail: "Compact robust forged bodies for tight spaces." },
      { title: "Hydraulic Power Units", detail: "Leak-free high-pressure control." }
    ],
    closingNote: "Precision forged grain structure delivers superior resistance to fatigue and thermal shock."
  }
];

function mtcWhatsappUrl(message) {
  return `https://wa.me/${MTC_COMPANY.phonePrimaryRaw}?text=${encodeURIComponent(message)}`;
}

/* ---------- Leadership & Core Team (About Page Flip Cards) ---------- */
const MTC_TEAM = [
  {
    id: "qamruddin-faizi",
    row: 1,
    name: "Mr. Qamruddin Faizi",
    designation: "Founder & Chairman",
    subline: "Since 2005",
    image: "assets/images/team_qamruddin_faizi.jpg",
    photoBg: "#D1D5DB",
    summary: "Visionary founder who established Maharashtra Tube Corporation in 2005, laying the foundation of trust, quality, and long-term industrial partnerships.",
    responsibilities: [
      "Long-term strategic vision and core values of the organisation",
      "Guiding leadership on ethics, integrity, and customer trust",
      "Mentoring business continuity and multi-generational growth",
      "Advising on major industrial milestones and reputation"
    ]
  },
  {
    id: "arif-faizi",
    row: 1,
    name: "Mr. Arif Faizi",
    designation: "Proprietor & CEO",
    subline: "Executive Leadership",
    image: "assets/images/team_arif_faizi.jpg",
    photoBg: "#FFFFFF",
    summary: "Hands-on proprietor and CEO steering Maharashtra Tube Corporation from regional trading to nationwide supply and upcoming global expansion.",
    responsibilities: [
      "Overall business leadership, growth strategy, and decision-making",
      "Key client relationships across Oil & Gas, Water, and Infrastructure",
      "Commercial discipline, supplier alliances, and quality benchmarks",
      "Leading future initiatives: Surat Plant & Middle East expansion"
    ]
  },
  {
    id: "jabir-faizi",
    row: 2,
    name: "Mr. Jabir Faizi",
    designation: "Business Development Executive",
    subline: "Growth & Outreach",
    image: "assets/images/team_jabir_faizi.jpg",
    photoBg: "#FFFFFF",
    summary: "Drives market expansion, new client acquisition, and strategic outreach across industrial and infrastructure sectors nationwide.",
    responsibilities: [
      "Identifying new B2B clients, tenders, and project opportunities",
      "Coordinating custom quotations and rapid client follow-ups",
      "Building strong pipelines across regional and pan-India markets",
      "Strengthening digital visibility and customer communication"
    ]
  },
  {
    id: "khalid-khan",
    row: 2,
    name: "Mr. Khalid Khan",
    designation: "Business Associate",
    subline: "Operations & Client Support",
    image: "assets/images/team_khalid_khan.jpg",
    photoBg: "#FFFFFF",
    summary: "Supports day-to-day commercial coordination, vendor liaison, and seamless execution of customer orders from enquiry to dispatch.",
    responsibilities: [
      "Assisting in order coordination, sourcing, and dispatch follow-up",
      "Maintaining smooth communication with suppliers and clients",
      "Supporting documentation, quotation prep, and market research",
      "Ensuring timely, reliable service for recurring accounts"
    ]
  },
  {
    id: "abdul-halim",
    row: 2,
    name: "Mr. Abdul Halim Siddique",
    designation: "Chartered Accountant (ACA)",
    subline: "B.Com. | ICAI Membership No.: 149412",
    image: "assets/images/team_abdul_halim.jpg",
    photoBg: "#FFFFFF",
    summary: "Dedicated Chartered Accountant advising Maharashtra Tube Corporation on financial governance, taxation, statutory compliance, and sustainable fiscal growth.",
    responsibilities: [
      "Financial planning, budgeting, and fiscal discipline advisory",
      "GST, direct taxation, and statutory regulatory compliance",
      "Audit oversight, reporting accuracy, and internal controls",
      "Strategic financial structuring for expansion initiatives"
    ]
  }
];
