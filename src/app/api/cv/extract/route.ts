import { NextRequest, NextResponse } from "next/server";
import { extractTextFromFile, parseCvText } from "@/lib/cv-parser";
import { extractedProfileSchema } from "@/lib/cv-schema";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("cv");
    const emailOverride = formData.get("email");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "No CV file provided." },
        { status: 400 },
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const text = await extractTextFromFile(
      buffer,
      file.type,
      file.name,
    );

    if (!text || text.trim().length < 20) {
      return NextResponse.json(
        {
          error:
            "Could not read enough text from the file. Try a different PDF or DOCX export.",
        },
        { status: 422 },
      );
    }

    const parsed = parseCvText(text);
    const profile = extractedProfileSchema.parse(parsed);

    if (
      typeof emailOverride === "string" &&
      emailOverride.trim() &&
      !profile.email
    ) {
      profile.email = emailOverride.trim();
    }

    return NextResponse.json({ profile, rawTextLength: text.length });
  } catch (error) {
    console.error("CV extract error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to process CV.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
