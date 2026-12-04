import crypto from "crypto";

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function generateReferenceId(prefix: "RFQ" | "SUP"): string {
  const year = new Date().getFullYear();
  const rand = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `${prefix}-${year}-${rand}`;
}

export function safeJsonParse<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const DIRECTORY_CATEGORY_LABELS: Record<string, string> = {
  INDIAN_MANUFACTURER: "Indian Manufacturer",
  INDIAN_SUPPLIER: "Indian Supplier",
  WHOLESALER: "Wholesaler",
  EXPORTER: "Exporter",
  IMPORTER: "Importer",
  INTERNATIONAL_DISTRIBUTOR: "International Distributor",
};
