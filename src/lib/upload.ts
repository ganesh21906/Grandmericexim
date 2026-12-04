import { writeFile, mkdir } from "fs/promises";
import path from "path";
import crypto from "crypto";

const ALLOWED_EXTENSIONS = new Set([
  ".pdf",
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".doc",
  ".docx",
]);

const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

export async function saveUploadedFile(
  file: File,
  subfolder: "products" | "suppliers" | "buyers" | "site" | "team"
): Promise<{ url: string } | { error: string }> {
  if (file.size === 0) {
    return { error: "Uploaded file is empty." };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return { error: "File exceeds maximum allowed size of 5 MB." };
  }

  const ext = path.extname(file.name).toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return {
      error: "Unsupported file type. Allowed: PDF, JPG, PNG, WEBP, DOC, DOCX.",
    };
  }

  if (file.type && !ALLOWED_MIME_TYPES.has(file.type)) {
    return { error: "Invalid file MIME type." };
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const safeName = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}${ext}`;
  const uploadDir = path.join(process.cwd(), "public", "uploads", subfolder);

  await mkdir(uploadDir, { recursive: true });
  await writeFile(path.join(uploadDir, safeName), buffer);

  return { url: `/uploads/${subfolder}/${safeName}` };
}
