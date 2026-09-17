import { PrismaClient, Prisma } from "@prisma/client";
import { JobSourceAdapter, NormalizedJob, IngestionSummary } from "./types";
import { AdzunaAdapter } from "./adzuna";
import { ArbeitnowAdapter } from "./arbeitnow";

const STALE_DAYS = 30;

const prisma = new PrismaClient();

function normalizeKey(title: string, company: string, location: string): string {
  return `${title.toLowerCase().trim()}|${company.toLowerCase().trim()}|${location.toLowerCase().trim()}`;
}

async function ingestFromSource(
  adapter: JobSourceAdapter,
  query?: string
): Promise<IngestionSummary> {
  const start = Date.now();
  const summary: IngestionSummary = {
    source: adapter.slug,
    fetched: 0,
    inserted: 0,
    updated: 0,
    skipped: 0,
    errored: 0,
    errorMessages: [],
    durationMs: 0,
  };

  let jobs: NormalizedJob[];
  try {
    jobs = await adapter.fetch(query);
    summary.fetched = jobs.length;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    summary.errorMessages.push(`Fetch failed: ${msg}`);
    summary.durationMs = Date.now() - start;
    return summary;
  }

  const seenSoft = new Set<string>();

  // Find or create the internal user for ingestion (first admin user)
  const adminUser = await prisma.user.findFirst({
    where: { role: "ADMIN" },
  });

  if (!adminUser) {
    summary.errorMessages.push("No admin user found for job authorId");
    summary.durationMs = Date.now() - start;
    return summary;
  }

  for (const job of jobs) {
    try {
      // Hard dedup: source + externalId
      const existing = await prisma.jobPosting.findUnique({
        where: {
          source_externalId: {
            source: adapter.slug,
            externalId: job.externalId,
          },
        },
      });

      if (existing) {
        // Update lastSeenAt and potentially refresh data
        await prisma.jobPosting.update({
          where: { id: existing.id },
          data: {
            lastSeenAt: new Date(),
            title: job.title,
            description: job.description,
            salaryMin: job.salaryMin ?? existing.salaryMin,
            salaryMax: job.salaryMax ?? existing.salaryMax,
            salary: job.salary ?? existing.salary,
            rawPayload: job.rawPayload as Prisma.InputJsonValue,
          },
        });
        summary.updated++;
        continue;
      }

      // Soft dedup: title + company + location
      const softKey = normalizeKey(job.title, job.company, job.location);
      if (seenSoft.has(softKey)) {
        summary.skipped++;
        continue;
      }

      // Check DB for soft dupes
      const existingByTitle = await prisma.jobPosting.findFirst({
        where: {
          title: job.title,
          company: job.company,
          location: job.location,
          source: { not: adapter.slug },
        },
      });

      if (existingByTitle) {
        seenSoft.add(softKey);
        summary.skipped++;
        continue;
      }

      seenSoft.add(softKey);

      // Insert new job
      await prisma.jobPosting.create({
        data: {
          authorId: adminUser.id,
          title: job.title,
          company: job.company,
          description: job.description,
          requirements: job.requirements || null,
          location: job.location,
          isRemote: job.isRemote,
          category: job.category || "Other",
          salary: job.salary || null,
          salaryMin: job.salaryMin ?? null,
          salaryMax: job.salaryMax ?? null,
          skills: job.skills ? JSON.stringify(job.skills) : Prisma.JsonNull,
          status: "active",
          source: adapter.slug,
          externalId: job.externalId,
          externalUrl: job.externalUrl,
          sourceName: job.sourceName,
          ingestedAt: new Date(),
          lastSeenAt: new Date(),
          rawPayload: job.rawPayload as Prisma.InputJsonValue,
        },
      });

      summary.inserted++;
    } catch (err) {
      summary.errored++;
      const msg = err instanceof Error ? err.message : String(err);
      summary.errorMessages.push(`Job ${job.externalId}: ${msg}`);
    }
  }

  summary.durationMs = Date.now() - start;
  return summary;
}

async function closeStaleJobs(): Promise<number> {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - STALE_DAYS);

  const result = await prisma.jobPosting.updateMany({
    where: {
      source: { not: "internal" },
      status: "active",
      lastSeenAt: { lt: cutoff },
    },
    data: {
      status: "closed",
    },
  });

  return result.count;
}

async function logIngestionRun(
  source: string,
  summary: IngestionSummary,
  status: string
): Promise<void> {
  await prisma.ingestionRun.create({
    data: {
      source,
      status,
      fetched: summary.fetched,
      inserted: summary.inserted,
      updated: summary.updated,
      skipped: summary.skipped,
      errored: summary.errored,
      errorMessages:
        summary.errorMessages.length > 0
          ? JSON.stringify(summary.errorMessages)
          : Prisma.JsonNull,
      durationMs: summary.durationMs,
    },
  });
}

export async function runFullIngestion(
  query?: string
): Promise<{ summaries: IngestionSummary[]; closedCount: number }> {
  const adapters: JobSourceAdapter[] = [];

  try {
    adapters.push(new AdzunaAdapter());
  } catch (err) {
    console.warn("Adzuna adapter skipped:", (err as Error).message);
  }

  try {
    adapters.push(new ArbeitnowAdapter());
  } catch (err) {
    console.warn("Arbeitnow adapter skipped:", (err as Error).message);
  }

  const summaries: IngestionSummary[] = [];

  for (const adapter of adapters) {
    console.log(`Ingesting from ${adapter.name}...`);
    const summary = await ingestFromSource(adapter, query);
    summaries.push(summary);

    const hasErrors = summary.errorMessages.length > 0;
    const runStatus = summary.errored > 0 && summary.inserted === 0
      ? "failed"
      : hasErrors
        ? "partial"
        : "completed";

    await logIngestionRun(adapter.slug, summary, runStatus);
    console.log(
      `${adapter.name}: fetched=${summary.fetched} inserted=${summary.inserted} updated=${summary.updated} skipped=${summary.skipped} errored=${summary.errored}`
    );
  }

  const closedCount = await closeStaleJobs();
  console.log(`Closed ${closedCount} stale jobs`);

  return { summaries, closedCount };
}
