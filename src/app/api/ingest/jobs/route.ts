import { NextRequest, NextResponse } from "next/server";
import { runFullIngestion } from "@/lib/job-sources";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const secret = request.headers.get("x-ingest-secret");

  if (!secret || secret !== process.env.INGEST_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { summaries, closedCount } = await runFullIngestion();

    const totalFetched = summaries.reduce((s, r) => s + r.fetched, 0);
    const totalInserted = summaries.reduce((s, r) => s + r.inserted, 0);
    const totalUpdated = summaries.reduce((s, r) => s + r.updated, 0);
    const totalSkipped = summaries.reduce((s, r) => s + r.skipped, 0);
    const totalErrored = summaries.reduce((s, r) => s + r.errored, 0);

    return NextResponse.json({
      success: true,
      closedCount,
      totals: {
        fetched: totalFetched,
        inserted: totalInserted,
        updated: totalUpdated,
        skipped: totalSkipped,
        errored: totalErrored,
      },
      sources: summaries,
    });
  } catch (err) {
    console.error("Ingestion failed:", err);
    return NextResponse.json(
      { error: "Ingestion failed", detail: (err as Error).message },
      { status: 500 }
    );
  }
}
