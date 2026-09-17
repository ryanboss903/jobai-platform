export interface NormalizedJob {
  externalId: string;
  title: string;
  company: string;
  description: string;
  requirements?: string;
  location: string;
  isRemote: boolean;
  category?: string;
  salary?: string;
  salaryMin?: number;
  salaryMax?: number;
  skills?: string[];
  externalUrl: string;
  sourceName: string;
  rawPayload?: unknown;
}

export interface JobSourceAdapter {
  name: string;
  slug: string;
  fetch(query?: string): Promise<NormalizedJob[]>;
}

export interface IngestionSummary {
  source: string;
  fetched: number;
  inserted: number;
  updated: number;
  skipped: number;
  errored: number;
  errorMessages: string[];
  durationMs: number;
}
