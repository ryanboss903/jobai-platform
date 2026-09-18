import { JobSourceAdapter, NormalizedJob } from "./types";
import { mapCategory } from "./category-mapper";

interface ArbeitnowResult {
  slug: string;
  title: string;
  description: string;
  url: string;
  company_name: string;
  remote: boolean;
  tags: string[];
  job_types: string[];
  location: string;
  created_at: string;
}

interface ArbeitnowResponse {
  data: ArbeitnowResult[];
  links: { url: string | null };
  meta: { current_page: number; last_page: number };
}

const MAX_RESULTS = 100;
const PER_PAGE = 50;

export class ArbeitnowAdapter implements JobSourceAdapter {
  name = "Arbeitnow";
  slug = "arbeitnow";

  async fetch(_query?: string): Promise<NormalizedJob[]> {
    const jobs: NormalizedJob[] = [];
    let page = 1;

    while (jobs.length < MAX_RESULTS) {
      const response = await fetch(
        `https://www.arbeitnow.com/api/job-board-api?page=${page}`,
        { headers: { Accept: 'application/json' }, next: { revalidate: 900 } }
      );

      if (!response.ok) {
        throw new Error(
          `Arbeitnow API error: ${response.status} ${response.statusText}`
        );
      }

      const data: ArbeitnowResponse = await response.json();

      for (const result of data.data) {
        jobs.push(this.normalize(result));
      }

      if (!data.links.url || page >= data.meta.last_page) {
        break;
      }

      page++;
    }

    return jobs.slice(0, MAX_RESULTS);
  }

  private normalize(result: ArbeitnowResult): NormalizedJob {
    const cleanDescription = this.stripHtml(result.description);
    const category = mapCategory(result.title, cleanDescription);
    const skills = (result.tags || []).map((t) => t.trim()).filter(Boolean);

    return {
      externalId: result.slug || String(Date.now()),
      title: result.title.trim(),
      company: result.company_name || "Unknown",
      description: cleanDescription,
      location: result.location || "Remote",
      isRemote: result.remote,
      category,
      skills,
      externalUrl: result.url,
      sourceName: this.name,
      rawPayload: result,
    };
  }

  private stripHtml(html: string): string {
    return html
      .replace(/<[^>]*>/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, " ")
      .trim();
  }
}
