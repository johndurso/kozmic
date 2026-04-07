import { NextResponse } from "next/server";
import https from "https";

const SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSQqxuN41srg0mpspAnZx-jWfAJJvpjS585UYvyB3x4Erdqj4vVDsfjmKDrJway6j9CFJZBcSv6P1Vm/pub?output=csv";

export async function GET() {
  try {
    const res = await fetch(SHEET_CSV_URL, {
      next: { revalidate: 60 },
      // @ts-ignore
      agent: process.env.NODE_ENV === "development"
        ? new https.Agent({ rejectUnauthorized: false })
        : undefined,
    });

    console.log("Sheet fetch status:", res.status);

    if (!res.ok) {
      console.error("Sheet fetch failed:", res.status, res.statusText);
      return NextResponse.json(
        { error: "Failed to fetch sheet" },
        { status: 500 }
      );
    }

    const text = await res.text();
    console.log("CSV preview:", text.slice(0, 100));

    return new NextResponse(text, {
      status: 200,
      headers: {
        "Content-Type": "text/plain",
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    });
  } catch (err) {
    console.error("Calendar API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}