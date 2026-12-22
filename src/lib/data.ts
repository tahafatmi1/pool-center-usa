export type Category = {
  slug: string;
  name: string;
  description: string;
  image: string;
  icon: string;
  tagline: string;
};

export type Product = {
  slug: string;
  categorySlug: string;
  name: string;
  brand: string;
  shortDescription: string;
  description: string;
  details: string[];
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  badge?: string;
  featured?: boolean;
  bestseller?: boolean;
};

export const CATEGORIES: Category[] = [
  {
    slug: "pool-chemicals",
    name: "Pool Chemicals",
    description: "Chlorine tablets, shock, balancers, algaecides & specialty water care — everything to keep water crystal-clear and safe.",
    image: "https://images.pexels.com/photos/9399997/pexels-photo-9399997.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    icon: "🧪",
    tagline: "Chlorine • Shock • Balancers",
  },
  {
    slug: "pool-equipment",
    name: "Equipment",
    description: "Energy-efficient variable-speed pumps, sand & cartridge filters, heaters, salt systems and automation.",
    image: "https://images.pexels.com/photos/16495857/pexels-photo-16495857.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    icon: "⚙️",
    tagline: "Pumps • Filters • Heaters",
  },
  {
    slug: "pool-cleaners",
    name: "Automatic Cleaners",
    description: "Robotic, suction-side and pressure-side cleaners that scrub floors, walls and waterline for you.",
    image: "https://images.pexels.com/photos/9043974/pexels-photo-9043974.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    icon: "🤖",
    tagline: "Robotic • Suction • Pressure",
  },
  {
    slug: "pool-covers",
    name: "Covers & Reels",
    description: "Solar covers, winter covers, safety covers and reels — protect your pool and cut heating costs up to 70%.",
    image: "https://images.pexels.com/photos/6952877/pexels-photo-6952877.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    icon: "🛡️",
    tagline: "Solar • Winter • Safety",
  },
  {
    slug: "maintenance",
    name: "Cleaning & Maintenance",
    description: "Poles, nets, brushes, vacuums, test kits and water testing — pro-grade tools for weekly care.",
    image: "https://images.pexels.com/photos/30546817/pexels-photo-30546817.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    icon: "🧹",
    tagline: "Nets • Brushes • Test Kits",
  },
  {
    slug: "floats-toys",
    name: "Floats, Toys & Games",
    description: "Loungers, inflatables, volleyball, basketball and dive toys — make every swim day unforgettable.",
    image: "https://images.pexels.com/photos/7294555/pexels-photo-7294555.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    icon: "🦩",
    tagline: "Loungers • Games • Inflatables",
  },
  {
    slug: "spas-hot-tubs",
    name: "Spa & Hot Tub",
    description: "Spa sanitizers, shock, fragrances, covers and accessories for hot tubs and swim spas.",
    image: "https://images.pexels.com/photos/19075377/pexels-photo-19075377.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    icon: "♨️",
    tagline: "Spa Care • Covers • Jets",
  },
  {
    slug: "above-ground",
    name: "Above-Ground Pools",
    description: "Complete above-ground pool kits, liners, ladders, pumps and winterizing essentials.",
    image: "https://images.pexels.com/photos/29702280/pexels-photo-29702280.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    icon: "🏊",
    tagline: "Kits • Liners • Ladders",
  },
];

export const PRODUCTS: Product[] = [
  {
    slug: "pureblue-3in-chlorine-tabs-50lb",
    categorySlug: "pool-chemicals",
    name: "PureBlue 3\" Chlorine Tabs — 50 lb Bucket (4-in-1 Sanitizer)",
    brand: "Pool Center USA Pro",
    shortDescription: "Slow-dissolving 4-in-1 tabs sanitize, clarify, protect & soften. 99% Trichlor, 90% available chlorine.",
    description:
      "Our best-selling sanitizer. PureBlue 3-inch tablets deliver consistent chlorination for up to a full week per dose, with built-in clarifier, scale inhibitor and UV protection. Individually wrapped tabs dissolve slowly and evenly — no cloudy water, no strong odor. Safe for all pool surfaces including vinyl, fiberglass, plaster and salt pools. For use in floaters, feeders or skimmers.",
    details: ["99% Trichloro-s-Triazinetrione • 90% available chlorine", "Dosage: 1 tab per 10,000 gallons per week", "4-in-1: sanitizer + clarifier + algaecide booster + scale control", "Sun-protected stabilized chlorine — lasts 3–5x longer outdoors", "Bucket includes child-safety lid, 50 lb ≈ 110 tabs"],
    price: 219.99,
    compareAtPrice: 279.99,
    rating: 4.9,
    reviewsCount: 8412,
    image: "https://images.pexels.com/photos/9399997/pexels-photo-9399997.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: "Best Seller",
    featured: true,
    bestseller: true,
  },
  {
    slug: "shockwave-power-powder-73-12pk",
    categorySlug: "pool-chemicals",
    name: "ShockWave Power Powder 73% Cal-Hypo Shock — 12 × 1 lb Bags",
    brand: "Pool Center USA Pro",
    shortDescription: "73% calcium hypochlorite — our strongest shock. Kills algae & bacteria fast, swim in hours.",
    description:
      "When water turns dull, green or cloudy, ShockWave fixes it fast. Each 1 lb bag super-chlorinates up to 10,000 gallons with 70% available chlorine. Fastest-dissolving cal-hypo on the market — broadcast directly, no pre-mixing. Ideal for weekly shocking, algae blooms, heavy bather loads and pool openings.",
    details: ["73% Calcium Hypochlorite • 70% available chlorine", "Dosage: 1 lb per 10,000 gallons for weekly shock", "Kills green, mustard & black algae with double dose", "Adds calcium — great for low-hardness / soft water pools", "12-pack value bundle, resealable bags"],
    price: 89.99,
    compareAtPrice: 119.99,
    rating: 4.8,
    reviewsCount: 6230,
    image: "https://images.pexels.com/photos/33653803/pexels-photo-33653803.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: "Save $30",
    featured: true,
    bestseller: true,
  },
  {
    slug: "chlorbrite-dichlor-shock-12pk",
    categorySlug: "pool-chemicals",
    name: "ChlorBrite Dichlor Granular Shock — 12 × 1 lb Bags",
    brand: "Pool Center USA",
    shortDescription: "Fast-dissolving stabilized shock with near-neutral pH. Perfect for salt & vinyl pools + spas.",
    description:
      "The gentle-but-powerful weekly shock for sensitive pools. Sodium dichlor dissolves instantly, won't cloud water and won't bleach vinyl liners. Stabilized with CYA for sun protection. Also doubles as a daily sanitizer for spas and small pools.",
    details: ["99% Sodium Dichlor • 55% available chlorine", "pH 6.5–7.0 — near neutral, liner-safe", "Routine: 3 oz per 10,000 gal • Shock: 11 oz per 10,000 gal", "Ideal for salt pools, vinyl, fiberglass & spas", "No residue, no bleaching"],
    price: 94.99,
    compareAtPrice: 114.99,
    rating: 4.8,
    reviewsCount: 4102,
    image: "https://images.pexels.com/photos/37073596/pexels-photo-37073596.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: "Pool Pro Pick",
    featured: true,
    bestseller: true,
  },
  {
    slug: "fresh-clear-non-chlorine-shock-12pk",
    categorySlug: "pool-chemicals",
    name: "Fresh 'N Clear Non-Chlorine Oxidizing Shock — 12 × 1 lb Bags",
    brand: "Pool Center USA",
    shortDescription: "Swim in 15 minutes! Chlorine-free oxidizer destroys chloramines & refreshes water.",
    description:
      "No chlorine smell, no waiting. Fresh 'N Clear uses active oxygen (MPS) to burn out sweat, sunscreen, lotions and chloramines that make eyes sting. Use weekly to free up your chlorine to sanitize. Swim just 15 minutes after dosing — perfect for swim parties and daily spa use.",
    details: ["Potassium monopersulfate (MPS) oxygen shock", "Weekly dose: 1 lb per 10,000 gallons", "Swim in 15 minutes — no chlorine added", "Eliminates combined chlorine & foul odors", "Safe for all surfaces, bromine & salt compatible"],
    price: 99.99,
    compareAtPrice: 129.99,
    rating: 4.7,
    reviewsCount: 2988,
    image: "https://images.pexels.com/photos/9043974/pexels-photo-9043974.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    featured: true,
  },
  {
    slug: "algae-guard-60-plus-quart",
    categorySlug: "pool-chemicals",
    name: "AlgaeGuard 60 Plus Algaecide — 1 Quart (Polyquat 60)",
    brand: "Pool Center USA Pro",
    shortDescription: "Non-foaming, non-staining 60% polyquat. Prevents all algae types for pools & spas.",
    description:
      "The insurance policy against green water. Concentrated 60% polymer formula prevents green, mustard and black algae without foaming, staining or affecting pH. Works with chlorine, bromine and salt systems. One quart treats up to 20,000 gallons for months.",
    details: ["60% Poly [oxyethylene (dimethyliminio)] — strongest non-metal algaecide", "Non-foaming, non-copper — won't stain plaster or blonde hair", "Initial: 6 oz per 10,000 gal • Weekly: 2 oz per 10,000 gal", "Compatible with salt, ozone & UV systems"],
    price: 29.99,
    compareAtPrice: 39.99,
    rating: 4.8,
    reviewsCount: 5120,
    image: "https://images.pexels.com/photos/8028684/pexels-photo-8028684.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "Top Rated",
    bestseller: true,
  },
  {
    slug: "ph-balance-kit",
    categorySlug: "pool-chemicals",
    name: "Perfect Balance Water Care Kit — pH Up, pH Down, Alkalinity & Calcium",
    brand: "Pool Center USA",
    shortDescription: "4-pack balancer kit: pH Up (4 lb), pH Down (4 lb), Alkalinity Up (4 lb), Calcium Up (4 lb).",
    description:
      "Balanced water feels silky, protects equipment and makes chlorine work 3x better. This complete kit includes everything to dial in Total Alkalinity (80–120 ppm), pH (7.4–7.6) and Calcium Hardness (200–400 ppm). Includes easy dosing chart and test strips.",
    details: ["4 × 4 lb professional-grade balancers", "Prevents etching, scaling, corrosion & eye irritation", "Includes laminated dosing guide + 10 test strips", "Works in pools & spas, chlorine or salt"],
    price: 59.99,
    compareAtPrice: 79.99,
    rating: 4.7,
    reviewsCount: 1840,
    image: "https://images.pexels.com/photos/8028662/pexels-photo-8028662.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    slug: "salt-cell-chlorinator-40k",
    categorySlug: "pool-equipment",
    name: "SaltPure 40K Salt Chlorine Generator System — Up to 40,000 Gallons",
    brand: "AquaFlow",
    shortDescription: "Silky soft salt water, self-cleaning cell, 5-year warranty. Cuts chlorine costs 70%.",
    description:
      "Never buy chlorine again. SaltPure converts ordinary pool salt into pure chlorine automatically — softer on skin, eyes and swimsuits with zero chlorine smell. Self-cleaning reverse-polarity cell lasts 10,000+ hours. Digital display shows salt level, flow and diagnostics. Fits new or existing pools in under an hour.",
    details: ["For inground pools up to 40,000 gallons", "Self-cleaning turbo cell • 10,000 hr lifespan", "Digital control + 8 sanitizing levels", "Includes  plumbing kit & 5-yr warranty", "Saves ~$600/yr vs. chlorine tabs"],
    price: 899.99,
    compareAtPrice: 1199.99,
    rating: 4.9,
    reviewsCount: 2310,
    image: "https://images.pexels.com/photos/16495857/pexels-photo-16495857.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "Save $300",
    featured: true,
    bestseller: true,
  },
  {
    slug: "variable-speed-pump-2hp",
    categorySlug: "pool-equipment",
    name: "HydroForce 2.0 HP Variable-Speed Pool Pump — ENERGY STAR® Certified",
    brand: "AquaFlow",
    shortDescription: "Save up to 80% on energy. Whisper-quiet 45 dB, 8 speeds, 3-yr warranty.",
    description:
      "The #1 upgrade for inground pools. Variable-speed technology slashes electric bills by up to $1,500/year vs. single-speed pumps while running whisper-quiet. 8 programmable speeds, freeze protection, built-in timer. Drop-in replacement for Hayward, Pentair & Jandy plumbing.",
    details: ["2.0 HP • 115/230V • ENERGY STAR certified", "80% energy savings • Qualifies for utility rebates", "Only 45 dB on low — quieter than conversation", "2\" unions included • Self-priming", "3-year bumper-to-bumper warranty"],
    price: 749.99,
    compareAtPrice: 999.99,
    rating: 4.8,
    reviewsCount: 1875,
    image: "https://images.pexels.com/photos/19073665/pexels-photo-19073665.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "Energy Saver",
    featured: true,
  },
  {
    slug: "cartridge-filter-150sqft",
    categorySlug: "pool-equipment",
    name: "CrystalClear 150 Sq. Ft. Cartridge Filter System",
    brand: "AquaFlow",
    shortDescription: "No backwashing! Captures particles down to 10 microns. For pools up to 30,000 gal.",
    description:
      "Sparkling water with half the maintenance. Oversized 150 sq. ft. cartridge captures debris 2x finer than sand filters — no backwashing, no wasted water. Quick-lock lid, pressure gauge and drain port make cleaning a 10-minute job twice a season.",
    details: ["150 sq. ft. antimicrobial cartridge included", "Flow rate 150 GPM • 2\" ports", "No backwash valve — saves 5,000+ gal water/yr", "Corrosion-proof tank • 3-yr warranty"],
    price: 549.99,
    compareAtPrice: 699.99,
    rating: 4.7,
    reviewsCount: 940,
    image: "https://images.pexels.com/photos/37132198/pexels-photo-37132198.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    slug: "heatpro-110k-btu-heater",
    categorySlug: "pool-equipment",
    name: "HeatPro 110K BTU Electric Heat Pump — Cools + Heats",
    brand: "AquaFlow",
    shortDescription: "Extend swim season 3 months! Heats & chills, titanium exchanger, WiFi app.",
    description:
      "Swim from March to November. HeatPro pulls free heat from the air (COP 6.1) to warm pools up to 20,000 gallons for pennies a day — plus active cooling for scorching August days. Ultra-quiet 55 dB, WiFi control from your phone, titanium heat exchanger warranted for salt pools.",
    details: ["110,000 BTU • 230V • COP up to 6.1", "Heats to 104°F + chills to 60°F", "WiFi + touch panel • Alexa compatible", "Titanium exchanger — salt & ozone safe", "5-yr parts + 2-yr labor warranty"],
    price: 2899.99,
    compareAtPrice: 3499.99,
    rating: 4.8,
    reviewsCount: 420,
    image: "https://images.pexels.com/photos/29702280/pexels-photo-29702280.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: "Free Install Quote",
  },
  {
    slug: "tornado-robotic-cleaner",
    categorySlug: "pool-cleaners",
    name: "Tornado Pro Robotic Pool Cleaner — Wall-Climbing + WiFi + Caddy",
    brand: "AquaBot",
    shortDescription: "Cleans floor, walls & waterline in 2 hrs. Dual brushes, top-load basket, app control.",
    description:
      "Set it and forget it. Tornado Pro scrubs floors, climbs walls and scours the waterline with dual active brushes, then traps leaves, sand and algae in a top-access XXL basket. Gyro navigation covers every inch without tangling. Control schedules from your phone and pull it out with the included caddy.",
    details: ["For inground pools up to 50 ft", "2-hr quick clean + deep scrub modes", "Dual PVC brushes for tile & pebble", "60-ft anti-tangle cable + caddy included", "3-yr warranty • Free cleaner tune-ups in-store"],
    price: 799.99,
    compareAtPrice: 1099.99,
    rating: 4.9,
    reviewsCount: 3560,
    image: "https://images.pexels.com/photos/6952877/pexels-photo-6952877.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: "Best Seller",
    featured: true,
    bestseller: true,
  },
  {
    slug: "stingray-suction-cleaner",
    categorySlug: "pool-cleaners",
    name: "StingRay Suction-Side Pool Cleaner with 32 ft Hose",
    brand: "Pool Center USA",
    shortDescription: "No electricity needed! Uses your pump to vacuum automatically. Under $300.",
    description:
      "The budget-friendly automatic cleaner trusted for 20 years. Plugs into your skimmer or dedicated suction line and methodically vacuums dirt, leaves and sand using your existing pump. Programmed steering, wide vacuum mouth and 32 ft of hose cover pools up to 20×40 ft. No booster pump, no power cord.",
    details: ["Fits all pool surfaces & shapes", "32 ft twist-lock hose + regulator included", "No booster pump or electricity required", "Installs in 10 minutes, no tools", "2-yr warranty + free in-store hose check"],
    price: 249.99,
    compareAtPrice: 329.99,
    rating: 4.6,
    reviewsCount: 5210,
    image: "https://images.pexels.com/photos/19075377/pexels-photo-19075377.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    slug: "solar-cover-16x32-blue",
    categorySlug: "pool-covers",
    name: "SunTrap 16'×32' Blue Solar Cover — 12-Mil + Free Storage Bag",
    brand: "Pool Center USA",
    shortDescription: "Heats water up to 15°F free from the sun. Cuts evaporation 95% & chemicals 50%.",
    description:
      "Free heat from the sun. 12-mil UV-stabilized bubbles trap solar warmth, raising water temperature up to 15°F while slashing evaporation, heat loss and chemical use. Cut-to-fit rectangular blank fits kidney & oval pools. Includes storage bag and patch kit.",
    details: ["12-mil thick • 16 ft × 32 ft rectangle", "+10–15°F warming • 95% less evaporation", "Trim-to-fit with scissors • 5-yr warranty", "Free storage bag + patch kit included"],
    price: 189.99,
    compareAtPrice: 259.99,
    rating: 4.6,
    reviewsCount: 2140,
    image: "https://images.pexels.com/photos/29702280/pexels-photo-29702280.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: "Summer Essential",
  },
  {
    slug: "safety-cover-mesh-20x40",
    categorySlug: "pool-covers",
    name: "Guardian Mesh Safety Cover 20'×40' — Custom Colors, 12-Yr Warranty",
    brand: "Guardian",
    shortDescription: "ASTM-certified child & pet protection. Holds 4,000 lbs, drains rain automatically.",
    description:
      "Sleep better knowing your pool is protected. Guardian mesh covers exceed ASTM F1346 safety standards, supporting 4,000+ lbs while letting rain drain through — no pump needed. Double-stitched straps, stainless springs and brass anchors. Free custom measuring at any Pool Center USA store.",
    details: ["ASTM F1346 certified • Holds elephant-weight loads", "Mesh drains rain, blocks 98% sunlight (no algae)", "Includes brass anchors, springs & install tool", "12-yr warranty • Free measuring service"],
    price: 1299.99,
    compareAtPrice: 1699.99,
    rating: 4.9,
    reviewsCount: 380,
    image: "https://images.pexels.com/photos/29851842/pexels-photo-29851842.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    slug: "pro-clean-maintenance-kit",
    categorySlug: "maintenance",
    name: "ProClean 12-Piece Pool Maintenance Kit — Pole, Net, Brush & Vacuum",
    brand: "Pool Center USA",
    shortDescription: "Everything for weekly cleaning: 16 ft pole, leaf rake, brush, vacuum + hose.",
    description:
      "The complete weekly-cleaning arsenal in one box. Telescoping 16 ft aluminum pole, deep-bag leaf rake, 18\" nylon wall brush, weighted vacuum head with 30 ft hose, thermometer, test strips and skimmer socks. Commercial-grade — the same kit our service techs use on 200+ pools a week.",
    details: ["12 pieces incl. 16 ft telescopic pole", "Deep leaf rake + fine-mesh skimmer net", "18\" brush safe for vinyl & plaster", "Vacuum head + 30 ft hose", "Bonus: 25 test strips + 3 skimmer socks"],
    price: 129.99,
    compareAtPrice: 189.99,
    rating: 4.7,
    reviewsCount: 3320,
    image: "https://images.pexels.com/photos/30546817/pexels-photo-30546817.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "Value Pack",
    featured: true,
  },
  {
    slug: "accu-dip-7way-test-strips-100ct",
    categorySlug: "maintenance",
    name: "AccuDip 7-Way Test Strips — 100 Count + Free App Analysis",
    brand: "Pool Center USA",
    shortDescription: "Lab-accurate 7-way strips: chlorine, pH, alkalinity, hardness, CYA, bromine + salt.",
    description:
      "Know your water in 15 seconds. Dip, wait, match — get chlorine, bromine, pH, alkalinity, hardness, CYA and salt readings. Includes free app: snap a photo for instant dosing instructions. 100 strips + waterproof color chart. Bring any strip to our stores for free AccuBlue computer verification.",
    details: ["100 strips • 7 tests per strip", "Free Pool Center app photo analysis", "Tests salt 0–7,000 ppm", "Includes dosing guide • 2-yr shelf life"],
    price: 24.99,
    compareAtPrice: 34.99,
    rating: 4.6,
    reviewsCount: 7890,
    image: "https://images.pexels.com/photos/8028684/pexels-photo-8028684.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    bestseller: true,
  },
  {
    slug: "flamingo-lounger-2pk",
    categorySlug: "floats-toys",
    name: "Paradise Flamingo Lounge Floats — 2 Pack, Cup Holders, 250 lb Capacity",
    brand: "SunSplash",
    shortDescription: "Giant 70\" flocked loungers with backrest, cup holder & footrest. 2-pack party bundle.",
    description:
      "Instagram-worthy comfort. Oversized flocked flamingos with upright backrest, wrap-around footrest and built-in cup holder. Heavy-duty 0.3mm PVC holds up to 250 lbs each. Two-pack means you + your bestie float in style. Inflates in 3 minutes, patch kit included.",
    details: ["2 × 70\" flamingo loungers", "Flocked soft-touch top • Cup holder", "250 lb capacity each • Repairs kit", "Folds to tote-bag size"],
    price: 39.99,
    compareAtPrice: 59.99,
    rating: 4.7,
    reviewsCount: 1560,
    image: "https://images.pexels.com/photos/12261095/pexels-photo-12261095.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "2-Pack Deal",
  },
  {
    slug: "volleyball-net-game-set",
    categorySlug: "floats-toys",
    name: "SplashNet Pool Volleyball + Basketball Combo Set",
    brand: "SunSplash",
    shortDescription: "Poolside volleyball net (16 ft) + inflatable basketball hoops. Family tournament kit.",
    description:
      "Turn your pool into a water park. 16 ft adjustable volleyball net with weighted bases (no drilling) plus 2 floating basketball hoops, volleyball, basketball and pump. UV-resistant, sets up in 15 minutes and stores in the included mesh bag.",
    details: ["16 ft net • 2 hoops • 2 balls • pump", "Weighted bases — no deck damage", "Fits pools 12–20 ft wide", "Carry bag included"],
    price: 89.99,
    compareAtPrice: 129.99,
    rating: 4.6,
    reviewsCount: 890,
    image: "https://images.pexels.com/photos/7294677/pexels-photo-7294677.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    slug: "spa-bromine-tabs-2lb",
    categorySlug: "spas-hot-tubs",
    name: "SpaPure Bromine Tabs 2 lb — Hot Tub Sanitizer + Dispenser",
    brand: "Pool Center USA",
    shortDescription: "1\" bromine tabs for hot water. No chlorine odor, stable at 104°F. + floater included.",
    description:
      "Hot tubs need bromine — it stays effective in 104°F water where chlorine burns off fast. SpaPure 1\" tabs dissolve steadily, kill bacteria and stay gentle on covers and pillows. Includes free adjustable floater + 25 spa test strips. For 200–500 gallon spas.",
    details: ["2 lb • 1\" tabs • 61% available bromine", "Free mini floater + 25 test strips", "Low odor • pH balanced", "For hot tubs & swim spas"],
    price: 34.99,
    compareAtPrice: 44.99,
    rating: 4.7,
    reviewsCount: 2410,
    image: "https://images.pexels.com/photos/19075377/pexels-photo-19075377.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    slug: "above-ground-pool-24ft-kit",
    categorySlug: "above-ground",
    name: "Summit 24' Round Above-Ground Pool Complete Kit — Liner, Pump, Ladder",
    brand: "Summit",
    shortDescription: "52\" steel-wall pool + liner + sand filter + ladder + cover. Install in a weekend.",
    description:
      "Backyard resort in a box. 24 ft × 52\" galvanized steel pool with 25-yr warranty liner, 1 HP sand filter system, A-frame ladder, skimmer and winter cover. Holds 13,500 gallons. Free installation videos + phone support from Pool Center USA pros. Financing from $89/mo.",
    details: ["24' round × 52\" deep • 13,500 gal", "Steel wall • Resin top rails • 25-yr liner", "1 HP pump + 16\" sand filter + ladder", "Winter cover + maintenance kit included", "Free install support • Financing available"],
    price: 2499.99,
    compareAtPrice: 3299.99,
    rating: 4.8,
    reviewsCount: 310,
    image: "https://images.pexels.com/photos/7294558/pexels-photo-7294558.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "Free Delivery",
    featured: true,
  },
  {
    slug: "liquid-chlorine-4pk",
    categorySlug: "pool-chemicals",
    name: "Liquid Chlorine 10% — 4 × 1 Gallon Jugs (Pool Shock + Sanitizer)",
    brand: "Pool Center USA",
    shortDescription: "Fresh 10% sodium hypochlorite. No CYA buildup, no residue. Same-day store pickup.",
    description:
      "The pro's secret for salt pools and CYA-locked pools. Adds pure chlorine with zero stabilizer or calcium — perfect when CYA is high. Each gallon adds 10 ppm per 10,000 gallons. Fresh-dated weekly, in-store pickup only for maximum strength. Limit 8 jugs per order (hazmat).",
    details: ["4 × 1 gal • 10% sodium hypochlorite", "No CYA, no calcium — prevents over-stabilization", "Fresh-packed weekly • Dated jugs", "In-store pickup recommended"],
    price: 24.99,
    rating: 4.8,
    reviewsCount: 6540,
    image: "https://images.pexels.com/photos/37073596/pexels-photo-37073596.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    bestseller: true,
  },
  {
    slug: "pool-school-test-kit-pro",
    categorySlug: "maintenance",
    name: "ProLab 5-Way Liquid Test Kit — Chlorine, pH, Acid & Base Demand",
    brand: "Pool Center USA Pro",
    shortDescription: "Pro-grade drop test: FAS-DPD chlorine to 10 ppm, pH, acid/base demand. 100+ tests.",
    description:
      "The kit our water lab uses. FAS-DPD powder + drops measure Free & Combined Chlorine precisely to 10 ppm (no bleaching like strips). Tests pH, acid demand, base demand. Enough reagents for 100+ full tests. Includes waterproof logbook and dosing wheel.",
    details: ["FAS-DPD 0.2–10 ppm precision", "pH 6.8–8.2 + acid/base demand", "100+ tests per kit • Refills available", "Waterproof case + logbook"],
    price: 79.99,
    compareAtPrice: 99.99,
    rating: 4.9,
    reviewsCount: 1120,
    image: "https://images.pexels.com/photos/8028684/pexels-photo-8028684.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    slug: "enzyme-clarifier-quart",
    categorySlug: "pool-chemicals",
    name: "Crystal Enzyme + Clarifier 2-in-1 — 1 Quart (Scum & Oil Destroyer)",
    brand: "Pool Center USA",
    shortDescription: "Eats sunscreen, oils & scumline. Sparkle + less filter cleaning + no waterline ring.",
    description:
      "Oily scumline gone in 24 hours. Natural enzymes digest suntan oil, pollen and body lotions while clarifier clumps micro-particles for the filter. Reduces filter cleaning 50%, prevents waterline rings and boosts chlorine efficiency. Weekly capful keeps water glass-clear.",
    details: ["32 oz treats 20,000 gal for 2 months", "Prevents scumline + filter clogging", "All-natural • Salt & ozone safe", "Weekly: 1 oz per 10,000 gal"],
    price: 22.99,
    compareAtPrice: 29.99,
    rating: 4.7,
    reviewsCount: 1980,
    image: "https://images.pexels.com/photos/33653803/pexels-photo-33653803.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    slug: "led-pool-light-color",
    categorySlug: "pool-equipment",
    name: "LumaGlow Color-Changing LED Pool Light — 120V, Remote + App",
    brand: "AquaFlow",
    shortDescription: "10 colors + light shows, 50,000-hr LEDs. Fits Hayward/Pentair niches. Save 90% power.",
    description:
      "Resort nights at home. 45W LED replaces 500W incandescent — 7 fixed colors + 5 light shows, controlled by remote or phone. Fits standard niches, installs in 20 minutes. 50,000-hour lifespan (15+ years), 5-yr warranty, UL-listed for safety.",
    details: ["120V • 45W = 500W brightness", "10 colors + shows • Remote + app", "Fits Hayward, Pentair, Jandy niches", "50,000 hr • UL listed • 5-yr warranty"],
    price: 399.99,
    compareAtPrice: 549.99,
    rating: 4.7,
    reviewsCount: 760,
    image: "https://images.pexels.com/photos/29851842/pexels-photo-29851842.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: "New",
  },
];

export const BLOG_POSTS = [
  {
    slug: "how-much-chlorine-pool",
    title: "How Much Chlorine Does Your Pool Really Need? (2026 Dosage Chart)",
    excerpt: "Free chlorine 2–4 ppm is the sweet spot. Learn exact tablet, shock & liquid dosing for any pool size — plus the CYA rule most owners miss.",
    image: "https://images.pexels.com/photos/9399997/pexels-photo-9399997.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "Water Chemistry",
    readMinutes: 8,
    content: `Keeping chlorine in the 2–4 ppm range is the single most important job in pool care. Too little and algae blooms overnight; too much and eyes sting and liners fade.

**The 3 sanitizer options compared:**
- **3\" Tabs (Trichlor):** 1 tab per 10,000 gallons per week. Best daily sanitizer. Adds CYA, so monitor stabilizer yearly.
- **Cal-Hypo Shock (Power Powder 73%):** 1 lb per 10,000 gallons weekly. No CYA, adds calcium. Best for green pools.
- **Dichlor (ChlorBrite):** 3 oz per 10,000 gallons daily or 11 oz to shock. Near-neutral pH, liner-safe.
- **Liquid Chlorine 10%:** 1 gallon per 10,000 gallons adds ~10 ppm. Zero CYA — perfect when CYA exceeds 50 ppm.

**The CYA rule:** Keep Cyanuric Acid 30–50 ppm. Above 80 ppm, chlorine gets "locked" — drain 20% and refill, then switch to liquid or cal-hypo until balanced.

**Weekly routine (10,000-gal pool):** Test Sunday → adjust pH to 7.4–7.6 → shock if combined chlorine >0.5 → add tabs → brush + empty skimmers. Bring a sample to Pool Center USA monthly for free AccuBlue computer testing.`,
  },
  {
    slug: "green-pool-to-clear-24-hours",
    title: "Green Pool to Crystal Clear in 24 Hours: The 5-Step SLAM Method",
    excerpt: "Don't drain! Shock, brush, filter & vacuum your way from swamp-green to swim-ready in a day with our pro SLAM playbook.",
    image: "https://images.pexels.com/photos/9043974/pexels-photo-9043974.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "Troubleshooting",
    readMinutes: 7,
    content: `A green pool is an algae bloom — and it's fixable without draining in most cases.

**Step 1 — Test & prep:** Test pH (lower to 7.2), brush walls, remove leaves, clean filter, run pump 24/7.
**Step 2 — Shock hard:** Add 2 lb ShockWave Power Powder per 10,000 gallons at dusk (double dose for dark green). Keep filter running.
**Step 3 — Algaecide:** After 4 hours, add AlgaeGuard 60 Plus (6 oz per 10,000 gal) to prevent regrowth.
**Step 4 — Clarify & vacuum:** Next morning add enzyme clarifier, vacuum dead algae to waste, backwash/clean filter.
**Step 5 — Retest & balance:** Test chlorine (2–4 ppm), pH (7.4–7.6), brush once more. Swim when clear + chlorine <5 ppm.

**Pro tips:** Never mix chemicals. Shock at dusk (sun burns 90% of unstabilized chlorine). If CYA >100 ppm or water has metals, visit us for a free water test before shocking.`,
  },
  {
    slug: "salt-vs-chlorine-pool-pros-cons",
    title: "Salt vs. Chlorine Pool: Honest Pros, Cons & Real Costs (2026)",
    excerpt: "Salt pools ARE chlorine pools — just made differently. We break down feel, cost ($600/yr savings), maintenance & myths.",
    image: "https://images.pexels.com/photos/16495857/pexels-photo-16495857.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    category: "Equipment Guides",
    readMinutes: 9,
    content: `Myth: salt pools are chlorine-free. Truth: a salt cell converts salt into chlorine automatically — softer feel, same sanitizing power.

**Salt pros:** Silky water, no chlorine smell, no daily tabs, ~$600/yr chemical savings, gentler on eyes.
**Salt cons:** $900–$1,400 upfront, cell replacement every 5–7 years ($400–$600), salt can corrode cheap rails/ladders (use sacrificial anode).
**Chlorine-tab pros:** Lowest upfront cost, simple, works everywhere.
**Chlorine cons:** Weekly buying/hauling, CYA creep, stronger odor.

**Verdict:** If you swim 3+ months/year, salt pays for itself in ~2 seasons and feels dramatically better. Pool Center USA installs SaltPure systems in under 2 hours with free first-year cell check.`,
  },
  {
    slug: "pool-opening-checklist-spring",
    title: "Pool Opening Checklist: 12 Steps to Swim-Ready Water This Spring",
    excerpt: "From cover removal to first shock — the exact order pros open inground & above-ground pools without cloudy water.",
    image: "https://images.pexels.com/photos/29702280/pexels-photo-29702280.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "Seasonal Care",
    readMinutes: 6,
    content: `Open in the right order and you'll swim in days, not weeks.

1. Remove, clean & store cover. 2. Remove plugs, reinstall jets/ladders. 3. Fill to mid-skimmer. 4. Prime pump, start filter. 5. Test everything (pump, heater, lights). 6. Brush + vacuum. 7. Test water (or bring sample for free AccuBlue test). 8. Balance alkalinity → pH → calcium. 9. Shock with 1 lb per 10,000 gal. 10. Add algaecide 24 hrs later. 11. Add sanitizer (tabs/salt). 12. Run 24 hrs, retest, swim!

Book a Pool Center USA opening service from $249 — includes equipment check, vacuum, water balance and filter clean.`,
  },
  {
    slug: "robotic-vs-suction-cleaner",
    title: "Robotic vs. Suction vs. Pressure Pool Cleaners: Which Saves You Most?",
    excerpt: "Robots clean best but cost most. Suction cleaners cost least. Our head-to-head on cleaning power, energy & 5-yr cost.",
    image: "https://images.pexels.com/photos/6952877/pexels-photo-6952877.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "Equipment Guides",
    readMinutes: 7,
    content: `**Robotic (Tornado Pro $799):** Scrubs floors/walls/waterline independently, filters to 2 microns, uses $15/yr electricity. Best clean, zero pump wear. Pays back vs. weekly service ($200/mo) in 4 months.
**Suction (StingRay $249):** Uses your pump, vacuums well, misses waterline brushing. Adds ~$150/yr pump energy.
**Pressure:** Needs booster pump (+$400 + energy), great for large leaf loads.

**Recommendation:** Heavy trees → pressure. Budget + small pool → suction. Best clean + lowest effort → robotic. All three get free in-store repairs at Pool Center USA.`,
  },
  {
    slug: "pool-water-testing-guide",
    title: "Free Water Testing: What Your 10-Point Analysis Actually Means",
    excerpt: "Chlorine, pH, alkalinity, CYA, phosphates & more — decode your AccuBlue printout and fix water like a pro.",
    image: "https://images.pexels.com/photos/8028684/pexels-photo-8028684.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    category: "Water Chemistry",
    readMinutes: 6,
    content: `Bring a water sample to any Pool Center USA store for a free 10-point computer test. Here's what we check:

- **Free Chlorine 2–4 ppm / Combined <0.5:** Sanitizer power. High combined = shock needed.
- **pH 7.4–7.6:** Comfort + chlorine efficiency. Low = corrosive; high = cloudy + scale.
- **Total Alkalinity 80–120:** pH buffer. Adjust FIRST before pH.
- **Calcium Hardness 200–400:** Too low etches plaster; too high scales heaters.
- **CYA 30–50:** Sunscreen for chlorine. High = drain & dilute.
- **Phosphates <200 ppb:** Algae food. High + chlorine lapse = bloom.
- **Salt, TDS, metals:** For salt pools & staining issues.

You get a printed step-by-step dosing plan. No appointment needed — test takes 60 seconds.`,
  },
];

export const STORES = [
  { name: "Phoenix — Camelback (Flagship)", address: "4210 E Camelback Rd", city: "Phoenix", state: "AZ", zip: "85018", phone: "(602) 555-0140", hours: "Mon–Sat 9AM–7PM • Sun 10AM–5PM", services: "Water Lab • Equipment Install • Repairs" },
  { name: "Dallas — Preston Rd", address: "14920 Preston Rd, Ste 200", city: "Dallas", state: "TX", zip: "75254", phone: "(214) 555-0193", hours: "Mon–Sat 9AM–7PM • Sun 10AM–5PM", services: "Water Lab • Pool Openings • Green-to-Clean" },
  { name: "Houston — Westheimer", address: "10200 Westheimer Rd", city: "Houston", state: "TX", zip: "77042", phone: "(713) 555-0117", hours: "Mon–Sat 9AM–7PM • Sun 10AM–5PM", services: "Water Lab • Salt Installs • Leak Detection" },
  { name: "Orlando — International Dr", address: "7800 International Dr", city: "Orlando", state: "FL", zip: "32819", phone: "(407) 555-0162", hours: "Mon–Sat 9AM–8PM • Sun 10AM–6PM", services: "Water Lab • Weekly Service • Heater Repair" },
  { name: "Tampa — Dale Mabry", address: "3801 N Dale Mabry Hwy", city: "Tampa", state: "FL", zip: "33607", phone: "(813) 555-0138", hours: "Mon–Sat 9AM–7PM • Sun 10AM–5PM", services: "Water Lab • Screen Enclosures • Resurfacing Quotes" },
  { name: "Los Angeles — Ventura Blvd", address: "15340 Ventura Blvd", city: "Sherman Oaks", state: "CA", zip: "91403", phone: "(818) 555-0175", hours: "Mon–Sat 9AM–7PM • Sun 10AM–5PM", services: "Water Lab • Equipment Upgrades • Automation" },
  { name: "Atlanta — Peachtree Rd", address: "3200 Peachtree Rd NE", city: "Atlanta", state: "GA", zip: "30305", phone: "(404) 555-0129", hours: "Mon–Sat 9AM–7PM • Sun 11AM–5PM", services: "Water Lab • Closings • Safety Covers" },
  { name: "Denver — Colorado Blvd", address: "2450 S Colorado Blvd", city: "Denver", state: "CO", zip: "80222", phone: "(303) 555-0151", hours: "Mon–Sat 9AM–6PM • Sun Closed", services: "Water Lab • Freeze Protection • Openings" },
];

export const TESTIMONIALS = [
  { name: "Sarah Mitchell", location: "Phoenix, AZ", rating: 5, text: "Green-to-clear in ONE day! Their free water test told me exactly what to buy — nothing extra. My pool has never looked this blue.", service: "Free Water Test" },
  { name: "James Rodriguez", location: "Dallas, TX", rating: 5, text: "Switched to their SaltPure system and cut my chemical bill by two-thirds. Install crew was on time, clean, and explained everything.", service: "Salt System Install" },
  { name: "Emily Chen", location: "Orlando, FL", rating: 5, text: "The Tornado robot is worth every penny. I haven't vacuumed in 3 months. And their in-store cleaner repair is actually free — amazing.", service: "Robotic Cleaner" },
  { name: "Michael Thompson", location: "Houston, TX", rating: 5, text: "Pump died on a Friday night before a pool party. They had the variable-speed pump in stock, price-matched, and had me running Saturday morning.", service: "Emergency Equipment" },
];

export function formatPrice(n: number) {
  return `$${n.toFixed(2)}`;
}
