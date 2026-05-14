import { NextRequest, NextResponse } from "next/server";
import { generateDolpMockReport } from "@/lib/dolpAnalysis";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const text = body?.text;
    const inputType = body?.inputType ?? "text";

    if (!text || typeof text !== "string") {
      return NextResponse.json({ error: "Missing or invalid text input" }, { status: 400 });
    }

    const report = generateDolpMockReport(text, inputType);
    return NextResponse.json(report, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 });
  }
}
