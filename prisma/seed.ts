import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding GRANDMERIC EXIM database...");

  // 1. Site Settings
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {
      companyName: "GRANDMERIC EXIM LLP",
      contactEmail: "grandmericexim@gmail.com",
      contactPhone: "+91 93456 32056 / +91 70105 32409",
      whatsappNumber: "+91 93456 32056",
      officeAddress:
        "73/10, 2nd Street, Sangarlingapuram, Kovilpatti - 628502, Tamil Nadu, India",
    },
    create: {
      id: "default",
      companyName: "GRANDMERIC EXIM LLP",
      tagline: "Connecting Indian Products to Global Markets.",
      heroSubtitle:
        "Your trusted connection to Indian sourcing, international trade and global business opportunities.",
      aboutIntro:
        "GRANDMERIC EXIM LLP is an India-based merchant exporting and international sourcing enterprise headquartered in Kovilpatti, Tamil Nadu. We connect established Indian manufacturers—beginning with the renowned safety matches cluster of Kovilpatti—with global importers, wholesalers, and distributors.",
      contactEmail: "grandmericexim@gmail.com",
      contactPhone: "+91 93456 32056 / +91 70105 32409",
      whatsappNumber: "+91 93456 32056",
      officeAddress:
        "73/10, 2nd Street, Sangarlingapuram, Kovilpatti - 628502, Tamil Nadu, India",
      seoTitle:
        "GRANDMERIC EXIM LLP | Indian Merchant Exporter & Global B2B Sourcing",
      seoDescription:
        "GRANDMERIC EXIM LLP connects quality Indian manufacturers in Tamil Nadu—starting with Kovilpatti safety matches—with global importers and international buyers.",
    },
  });

  // 2. Membership Plans (Freemium MVP: Free enabled, Premium modular & disabled)
  const freePlan = await prisma.membershipPlan.upsert({
    where: { code: "FREE" },
    update: {},
    create: {
      code: "FREE",
      name: "Free Trade Membership",
      description:
        "Full access to product catalogues, basic business directory search, enquiry submission, and saved trade profiles.",
      priceLabel: "Free",
      features: JSON.stringify([
        "Browse full export product catalogue",
        "Search Global Business Directory",
        "Save products and business profiles",
        "Track submitted buyer enquiries",
        "Manage contact and trade preferences",
      ]),
      isEnabled: true,
      isDefault: true,
      sortOrder: 1,
    },
  });

  await prisma.membershipPlan.upsert({
    where: { code: "PREMIUM_SUPPLIER" },
    update: {},
    create: {
      code: "PREMIUM_SUPPLIER",
      name: "Featured Supplier (Future Plan)",
      description:
        "Modular future tier for verified Indian manufacturers and exporters seeking enhanced visibility.",
      priceLabel: "Coming Soon",
      features: JSON.stringify([
        "Enhanced company profile & catalogue showcase",
        "Featured placement in Business Directory",
        "Priority buyer enquiry routing",
        "Detailed profile & product view analytics",
      ]),
      isEnabled: false,
      isDefault: false,
      sortOrder: 2,
    },
  });

  await prisma.membershipPlan.upsert({
    where: { code: "PREMIUM_BUYER" },
    update: {},
    create: {
      code: "PREMIUM_BUYER",
      name: "Global Sourcing Pro (Future Plan)",
      description:
        "Modular future tier for international importers with high-volume multi-category sourcing needs.",
      priceLabel: "Coming Soon",
      features: JSON.stringify([
        "Advanced multi-parameter directory filters",
        "Multi-RFQ comparison & document vault",
        "Dedicated sourcing coordination updates",
      ]),
      isEnabled: false,
      isDefault: false,
      sortOrder: 3,
    },
  });

  // 3. Admin & Demo Member Users
  const adminPasswordHash = await bcrypt.hash("Grandmeric@2026", 12);
  await prisma.user.upsert({
    where: { email: "admin@grandmericexim.com" },
    update: {},
    create: {
      name: "GRANDMERIC Administrator",
      email: "admin@grandmericexim.com",
      passwordHash: adminPasswordHash,
      companyName: "GRANDMERIC EXIM",
      country: "India",
      businessRole: "EXPORTER",
      role: "ADMIN",
      status: "ACTIVE",
      emailVerified: true,
      membershipPlanId: freePlan.id,
      contactPreferences: JSON.stringify({
        emailUpdates: true,
        whatsappUpdates: false,
        enquiryAlerts: true,
      }),
    },
  });

  const memberPasswordHash = await bcrypt.hash("Buyer@2026", 12);
  await prisma.user.upsert({
    where: { email: "importer.demo@example.com" },
    update: {},
    create: {
      name: "International Buyer (Demo)",
      email: "importer.demo@example.com",
      passwordHash: memberPasswordHash,
      companyName: "West Africa Trade Imports Ltd",
      country: "Nigeria",
      businessRole: "IMPORTER",
      role: "USER",
      status: "ACTIVE",
      emailVerified: true,
      membershipPlanId: freePlan.id,
      contactPreferences: JSON.stringify({
        emailUpdates: true,
        whatsappUpdates: true,
        enquiryAlerts: true,
      }),
    },
  });

  // 4. Product Category: Safety Matches – Tamil Nadu, India
  const safetyMatchesCategory = await prisma.category.upsert({
    where: { slug: "safety-matches" },
    update: {},
    create: {
      name: "Safety Matches",
      slug: "safety-matches",
      description:
        "Export-grade wooden, wax, and cardboard safety matches sourced directly from established manufacturing clusters in Kovilpatti, Tamil Nadu, India.",
      imageUrl: "/images/safety-matches-wooden.jpg",
      sortOrder: 1,
      isActive: true,
    },
  });

  // 5. Products (Strict truthfulness: no fabricated prices or stock)
  const products = [
    {
      name: "Wooden Safety Matches (Export Grade)",
      slug: "wooden-safety-matches-export-grade",
      categoryId: safetyMatchesCategory.id,
      shortSummary:
        "Precision-cut wooden splint safety matches with moisture-resistant striking strips, sourced from Kovilpatti, Tamil Nadu.",
      description:
        "Sourced from experienced manufacturing partners in the Kovilpatti region of Tamil Nadu, our export-grade wooden safety matches are engineered for reliable ignition across varied climatic conditions. Available with white or carbonized wooden splints and customizable outer box artwork for international wholesale and retail distribution.",
      images: JSON.stringify([
        "/images/safety-matches-wooden.jpg",
        "/images/sourcing-facility.jpg",
      ]),
      specifications: JSON.stringify([
        { label: "Splint Material", value: "Seasoned Softwood / Poplar / Aspen" },
        { label: "Stick Count per Box", value: "40, 45, 50, or 60 sticks (customizable)" },
        { label: "Splint Length", value: "40 mm – 48 mm" },
        { label: "Head Composition", value: "Non-toxic safety match compound (damp-resistant)" },
        { label: "Box Board", value: "Duplex / Triplex / Greyboard (custom GSM)" },
        { label: "Striking Surface", value: "Full or dotted side friction strip" },
      ]),
      packagingInfo:
        "10 boxes per shrink-wrapped/paper packet; 100 packets (1,000 boxes) per 5-ply corrugated export master carton, or customized to buyer destination standards.",
      variations: JSON.stringify([
        "Standard 40-Stick Pocket Box",
        "Classic 50-Stick Household Box",
        "Private Label / OEM Printed Box",
      ]),
      moq: "Upon confirmation (20ft / 40ft FCL or LCL trial)",
      origin: "Kovilpatti, Tamil Nadu, India",
      isFeatured: true,
      isPublished: true,
      seoTitle: "Wooden Safety Matches Exporter from India | GRANDMERIC EXIM",
      seoDescription:
        "Source export-grade wooden safety matches from Kovilpatti, Tamil Nadu, India through GRANDMERIC EXIM. Custom OEM packaging for global importers.",
    },
    {
      name: "Cardboard & Wax Safety Matches",
      slug: "cardboard-wax-safety-matches",
      categoryId: safetyMatchesCategory.id,
      shortSummary:
        "Moisture-tolerant waxed cardboard splint safety matches designed for humid tropical and coastal import markets.",
      description:
        "Cardboard and wax-treated safety matches offer dependable ignition performance in high-humidity regions such as West Africa, Southeast Asia, and coastal markets. Coordinated through specialized Tamil Nadu manufacturers with strict batch consistency and export-ready master cartons.",
      images: JSON.stringify([
        "/images/safety-matches-cardboard.jpg",
        "/images/safety-matches-wooden.jpg",
      ]),
      specifications: JSON.stringify([
        { label: "Splint Type", value: "Paraffin-waxed Virgin / Recycled Cardboard" },
        { label: "Stick Count per Box", value: "35 – 50 sticks per box" },
        { label: "Moisture Resistance", value: "High-humidity protective wax coating" },
        { label: "Box Finish", value: "UV gloss, matte varnish, or standard kraft" },
        { label: "Printing", value: "Up to 4-color offset custom branding" },
      ]),
      packagingInfo:
        "Packed in moisture-barrier poly-lined inner packs and heavy-duty corrugated export cartons suitable for ocean freight containerization.",
      variations: JSON.stringify([
        "Waxed Cardboard 40s",
        "Heavy-Board Tropical Spec 50s",
        "Custom Buyer Branded Edition",
      ]),
      moq: "Upon confirmation",
      origin: "Kovilpatti, Tamil Nadu, India",
      isFeatured: true,
      isPublished: true,
      seoTitle: "Cardboard & Wax Safety Matches India | GRANDMERIC EXIM",
      seoDescription:
        "Moisture-resistant waxed cardboard safety matches sourced from Tamil Nadu, India for international distributors and importers.",
    },
    {
      name: "Long & Kitchen Safety Matches",
      slug: "long-kitchen-safety-matches",
      categoryId: safetyMatchesCategory.id,
      shortSummary:
        "Extended-length wooden safety matches suited for kitchen, stove, candle, and hospitality applications.",
      description:
        "Long-reach safety matches crafted with thicker wooden splints for prolonged burn time and safe ignition of gas stoves, ovens, lanterns, and hospitality burners. Coordinated with Tamil Nadu producers under custom branding or neutral export packaging.",
      images: JSON.stringify([
        "/images/safety-matches-wooden.jpg",
        "/images/safety-matches-cardboard.jpg",
      ]),
      specifications: JSON.stringify([
        { label: "Splint Length", value: "75 mm – 100 mm" },
        { label: "Splint Cross-Section", value: "2.2 mm – 2.5 mm thick wood" },
        { label: "Stick Count per Box", value: "30, 40, or 50 sticks" },
        { label: "Burn Duration", value: "Extended steady flame" },
      ]),
      packagingInfo:
        "Reinforced rigid boxes packed in 5-ply export master cartons with palletization available upon request.",
      variations: JSON.stringify([
        "75 mm Kitchen Box",
        "95 mm Hospitality / Grill Box",
        "Twin-Pack Value Bundle",
      ]),
      moq: "Upon confirmation",
      origin: "Tamil Nadu, India",
      isFeatured: true,
      isPublished: true,
      seoTitle: "Long & Kitchen Safety Matches Exporter India | GRANDMERIC EXIM",
      seoDescription:
        "Export-quality long wooden kitchen safety matches from Tamil Nadu, India. Request a quotation from GRANDMERIC EXIM.",
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }

  // 6. Curated Global Business Directory (Initial transparent listings)
  const listings = [
    {
      companyName: "GRANDMERIC EXIM",
      slug: "grandmeric-exim-tamil-nadu",
      category: "EXPORTER",
      productCategory: "Safety Matches & Multi-Category Indian Sourcing",
      products: "Wooden Safety Matches, Wax & Cardboard Safety Matches, Kitchen Matches",
      country: "India",
      location: "Tamil Nadu",
      description:
        "India-based merchant exporter and international sourcing partner connecting Tamil Nadu manufacturing clusters with global importers, wholesalers, and distributors.",
      contactEmail: "trade@grandmericexim.com",
      isVerified: true,
      isPublished: true,
      isFeatured: true,
    },
    {
      companyName: "Kovilpatti Safety Match Manufacturing Cluster",
      slug: "kovilpatti-safety-match-cluster",
      category: "INDIAN_MANUFACTURER",
      productCategory: "Safety Matches",
      products: "Wooden Splint Matches, Waxed Cardboard Matches, Private Label Boxes",
      country: "India",
      location: "Kovilpatti, Tamil Nadu",
      description:
        "Regional manufacturing ecosystem in southern Tamil Nadu recognized for high-capacity safety match production, custom box printing, and export packaging.",
      isVerified: false,
      isPublished: true,
      isFeatured: false,
    },
    {
      companyName: "Thoothukudi (Tuticorin) Maritime Export Corridor",
      slug: "thoothukudi-maritime-export-corridor",
      category: "INDIAN_SUPPLIER",
      productCategory: "Export Consolidation & Port Logistics",
      products: "FCL/LCL Container Consolidation, Export Packaging Coordination",
      country: "India",
      location: "Thoothukudi, Tamil Nadu",
      description:
        "Key deep-water seaport gateway serving southern Tamil Nadu industrial clusters for containerized shipments to Africa, the Middle East, Europe, and Asia.",
      isVerified: false,
      isPublished: true,
      isFeatured: false,
    },
    {
      companyName: "West Africa FMCG & Household Distribution Network",
      slug: "west-africa-fmcg-distribution-network",
      category: "IMPORTER",
      productCategory: "Consumer Goods & Safety Matches",
      products: "Household Safety Matches, Everyday FMCG Essentials",
      country: "Nigeria",
      location: "Lagos",
      description:
        "Target import and wholesale distribution corridor for Indian-manufactured safety matches and everyday household goods.",
      isVerified: false,
      isPublished: true,
      isFeatured: false,
    },
  ];

  for (const listing of listings) {
    await prisma.directoryListing.upsert({
      where: { slug: listing.slug },
      update: {},
      create: listing,
    });
  }

  // 7. Team Members (Leadership & Operational Team)
  const existingTeamCount = await prisma.teamMember.count();
  if (existingTeamCount === 0) {
    await prisma.teamMember.createMany({
      data: [
        {
          name: "Ganeshkumar P",
          designation: "Managing Partner – Digital Operations & Administration",
          bio: "Responsible for digital business operations, documentation, official records, digital signatures, technology, administration and business coordination.",
          teamGroup: "LEADERSHIP",
          email: "ganesh21906@gmail.com",
          phone: "+91 93456 32056",
          showPublicEmail: true,
          showPublicPhone: true,
          sortOrder: 1,
          isPublished: true,
        },
        {
          name: "Mohan K",
          designation: "Partner – Sourcing & Manufacturing Operations",
          bio: "Responsible for manufacturer identification, supplier relationships, product sourcing, ground-level coordination and manufacturing-related operations.",
          teamGroup: "LEADERSHIP",
          email: "karuppasamyannamalai81@gmail.com",
          phone: "+91 70105 32409",
          showPublicEmail: true,
          showPublicPhone: true,
          sortOrder: 2,
          isPublished: true,
        },
        {
          name: "Barathselvam M",
          designation: "Logistics & Ground Operations Coordinator",
          bio: "Responsible for transportation coordination, warehouse-to-port movement, local logistics and ground-level operational support.",
          teamGroup: "OPERATIONAL",
          email: "saibarath896@gmail.com",
          phone: "+91 97906 35963",
          showPublicEmail: true,
          showPublicPhone: true,
          sortOrder: 3,
          isPublished: true,
        },
        {
          name: "Avinash R",
          designation: "Digital Marketing & Communications Coordinator",
          bio: "Responsible for company social media management, digital promotion, advertising, brand awareness and online communications.",
          teamGroup: "OPERATIONAL",
          email: "Avis200624@gmail.com",
          phone: "+91 74182 86098",
          showPublicEmail: true,
          showPublicPhone: true,
          sortOrder: 4,
          isPublished: true,
        },
      ],
    });
  }

  console.log("Database seed completed successfully.");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
