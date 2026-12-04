export const FALLBACK_TEAM_MEMBERS = [
  {
    id: "team-ganesh",
    name: "Ganeshkumar P",
    designation: "Managing Partner – Digital Operations & Administration",
    bio: "Responsible for digital business operations, documentation, official records, digital signatures, technology, administration and business coordination.",
    teamGroup: "LEADERSHIP",
    email: "ganesh21906@gmail.com",
    phone: "+91 93456 32056",
    photoUrl: null,
    showPublicEmail: true,
    showPublicPhone: true,
  },
  {
    id: "team-mohan",
    name: "Mohan K",
    designation: "Partner – Sourcing & Manufacturing Operations",
    bio: "Responsible for manufacturer identification, supplier relationships, product sourcing, ground-level coordination and manufacturing-related operations.",
    teamGroup: "LEADERSHIP",
    email: "karuppasamyannamalai81@gmail.com",
    phone: "+91 70105 32409",
    photoUrl: null,
    showPublicEmail: true,
    showPublicPhone: true,
  },
  {
    id: "team-barath",
    name: "Barathselvam M",
    designation: "Logistics & Ground Operations Coordinator",
    bio: "Responsible for transportation coordination, warehouse-to-port movement, local logistics and ground-level operational support.",
    teamGroup: "OPERATIONAL",
    email: "saibarath896@gmail.com",
    phone: "+91 97906 35963",
    photoUrl: null,
    showPublicEmail: true,
    showPublicPhone: true,
  },
  {
    id: "team-avinash",
    name: "Avinash R",
    designation: "Digital Marketing & Communications Coordinator",
    bio: "Responsible for company social media management, digital promotion, advertising, brand awareness and online communications.",
    teamGroup: "OPERATIONAL",
    email: "Avis200624@gmail.com",
    phone: "+91 74182 86098",
    photoUrl: null,
    showPublicEmail: true,
    showPublicPhone: true,
  },
];

export const FALLBACK_CATEGORIES = [
  {
    id: "cat-safety-matches",
    name: "Safety Matches",
    slug: "safety-matches",
    _count: { products: 3 },
  },
];

export const FALLBACK_PRODUCTS = [
  {
    id: "prod-wooden",
    name: "Wooden Safety Matches (Export Grade)",
    slug: "wooden-safety-matches-export-grade",
    shortSummary:
      "Precision-cut wooden splint safety matches with moisture-resistant striking strips, sourced from Kovilpatti, Tamil Nadu.",
    images: JSON.stringify(["/images/safety-matches-wooden.jpg"]),
    packagingInfo:
      "10 boxes per shrink-wrapped/paper packet; 100 packets (1,000 boxes) per 5-ply corrugated export master carton.",
    moq: "Upon confirmation (20ft / 40ft FCL or LCL trial)",
    hsnCode: null,
    origin: "Kovilpatti, Tamil Nadu, India",
    category: { name: "Safety Matches", slug: "safety-matches" },
  },
  {
    id: "prod-cardboard",
    name: "Cardboard & Wax Safety Matches",
    slug: "cardboard-wax-safety-matches",
    shortSummary:
      "Moisture-tolerant waxed cardboard splint safety matches designed for humid tropical and coastal import markets.",
    images: JSON.stringify(["/images/safety-matches-cardboard.jpg"]),
    packagingInfo:
      "Packed in moisture-barrier poly-lined inner packs and heavy-duty corrugated export cartons.",
    moq: "Upon confirmation",
    hsnCode: null,
    origin: "Kovilpatti, Tamil Nadu, India",
    category: { name: "Safety Matches", slug: "safety-matches" },
  },
  {
    id: "prod-kitchen",
    name: "Long & Kitchen Safety Matches",
    slug: "long-kitchen-safety-matches",
    shortSummary:
      "Extended-length wooden safety matches suited for kitchen, stove, candle, and hospitality applications.",
    images: JSON.stringify(["/images/safety-matches-wooden.jpg"]),
    packagingInfo:
      "Reinforced rigid boxes packed in 5-ply export master cartons with palletization available upon request.",
    moq: "Upon confirmation",
    hsnCode: null,
    origin: "Tamil Nadu, India",
    category: { name: "Safety Matches", slug: "safety-matches" },
  },
];
