import { NextResponse } from "next/server";
import { saveUploadedFile } from "@/lib/upload";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { requireAdmin } from "@/lib/auth";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`upload:${ip}`, 12, 60_000 * 5);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Upload rate limit exceeded. Please wait a few minutes." },
      { status: 429 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const scope = (formData.get("scope") as string) || "buyers";

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    if (scope === "products" || scope === "site" || scope === "team") {
      const admin = await requireAdmin();
      if (!admin) {
        return NextResponse.json({ error: "Admin authorization required." }, { status: 403 });
      }
    }

    const allowedScopes = ["products", "suppliers", "buyers", "site", "team"] as const;
    const validScope = allowedScopes.includes(scope as (typeof allowedScopes)[number])
      ? (scope as (typeof allowedScopes)[number])
      : "buyers";

    const result = await saveUploadedFile(file, validScope);
    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({ url: result.url });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "File upload failed." }, { status: 500 });
  }
}
