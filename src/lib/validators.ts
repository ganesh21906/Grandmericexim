import { z } from "zod";

export const buyerEnquirySchema = z.object({
  buyerName: z.string().trim().min(2, "Company or buyer name is required").max(160),
  country: z.string().trim().min(2, "Country is required").max(100),
  contactPerson: z.string().trim().min(2, "Contact person name is required").max(120),
  email: z.string().trim().email("Please enter a valid business email").max(160),
  phone: z.string().trim().min(6, "Phone / WhatsApp with country code is required").max(40),
  productRequired: z.string().trim().min(2, "Please specify the product required").max(200),
  specifications: z.string().trim().min(5, "Please describe required specifications").max(2000),
  estimatedQuantity: z.string().trim().min(1, "Estimated quantity is required").max(120),
  destinationCountry: z.string().trim().min(2, "Destination country is required").max(100),
  packagingRequirements: z.string().trim().max(1000).optional().default(""),
  additionalNotes: z.string().trim().max(2000).optional().default(""),
  documentUrl: z.string().trim().max(500).optional().nullable(),
  honeypot: z.string().max(0).optional(), // Spam trap
});

export const supplierApplicationSchema = z.object({
  businessName: z.string().trim().min(2, "Business name is required").max(180),
  contactPerson: z.string().trim().min(2, "Contact person name is required").max(120),
  email: z.string().trim().email("Valid business email is required").max(160),
  phone: z.string().trim().min(6, "Phone number with country code is required").max(40),
  country: z.string().trim().min(2, "Country is required").max(100),
  location: z.string().trim().min(2, "City / State location is required").max(140),
  productCategory: z.string().trim().min(2, "Product category is required").max(140),
  productsSupplied: z.string().trim().min(2, "Products manufactured or supplied is required").max(500),
  businessType: z.enum(["MANUFACTURER", "WHOLESALER", "TRADER", "EXPORTER"]),
  productionCapacity: z.string().trim().max(200).optional().default(""),
  website: z.string().trim().max(240).optional().default(""),
  catalogueUrl: z.string().trim().max(500).optional().nullable(),
  businessIntroduction: z.string().trim().min(10, "Please provide a brief business introduction").max(2500),
  additionalInfo: z.string().trim().max(2000).optional().default(""),
  honeypot: z.string().max(0).optional(),
});

export const contactMessageSchema = z.object({
  name: z.string().trim().min(2, "Your name is required").max(120),
  company: z.string().trim().max(160).optional().default(""),
  email: z.string().trim().email("Valid email is required").max(160),
  phone: z.string().trim().max(40).optional().default(""),
  country: z.string().trim().max(100).optional().default(""),
  subject: z.string().trim().min(3, "Subject is required").max(180),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(3000),
  honeypot: z.string().max(0).optional(),
});

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Valid email address is required").max(160),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(100),
  companyName: z.string().trim().max(160).optional().default(""),
  country: z.string().trim().max(100).optional().default(""),
  phone: z.string().trim().max(40).optional().default(""),
  businessRole: z
    .enum(["IMPORTER", "MANUFACTURER", "SUPPLIER", "DISTRIBUTOR", "PARTNER"])
    .optional()
    .default("IMPORTER"),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Valid email is required"),
  password: z.string().min(1, "Password is required"),
});

export const productSchema = z.object({
  name: z.string().trim().min(2).max(180),
  slug: z.string().trim().min(2).max(180).optional(),
  categoryId: z.string().trim().min(1),
  shortSummary: z.string().trim().min(5).max(400),
  description: z.string().trim().min(10).max(5000),
  images: z.array(z.string().trim()).min(1, "At least one image URL is required"),
  specifications: z.array(
    z.object({
      label: z.string().trim().min(1),
      value: z.string().trim().min(1),
    })
  ),
  packagingInfo: z.string().trim().min(3).max(2000),
  variations: z.array(z.string().trim().min(1)),
  moq: z.string().trim().max(200).optional().nullable(),
  hsnCode: z.string().trim().max(40).optional().nullable(),
  origin: z.string().trim().min(2).max(160),
  isFeatured: z.boolean().optional().default(false),
  isPublished: z.boolean().optional().default(true),
  seoTitle: z.string().trim().max(180).optional().nullable(),
  seoDescription: z.string().trim().max(320).optional().nullable(),
});

export const directoryListingSchema = z.object({
  companyName: z.string().trim().min(2).max(180),
  slug: z.string().trim().min(2).max(180).optional(),
  category: z.enum([
    "INDIAN_MANUFACTURER",
    "INDIAN_SUPPLIER",
    "WHOLESALER",
    "EXPORTER",
    "IMPORTER",
    "INTERNATIONAL_DISTRIBUTOR",
  ]),
  productCategory: z.string().trim().min(2).max(140),
  products: z.string().trim().min(2).max(500),
  country: z.string().trim().min(2).max(100),
  location: z.string().trim().min(2).max(140),
  description: z.string().trim().min(10).max(2500),
  website: z.string().trim().max(240).optional().nullable(),
  contactEmail: z.string().trim().email().max(160).optional().nullable().or(z.literal("")),
  contactPhone: z.string().trim().max(40).optional().nullable(),
  isVerified: z.boolean().optional().default(false),
  isPublished: z.boolean().optional().default(true),
  isFeatured: z.boolean().optional().default(false),
});
