import { JobSourceAdapter, NormalizedJob } from "./types";
import { mapCategory } from "./category-mapper";

interface AdzunaResult {
  id: string;
  title: string;
  description: string;
  redirect_url: string;
  company: { display_name: string };
  location: { display_name: string; area: string[] };
  created: string;
  salary_min: number | null;
  salary_max: number | null;
  contract_time: string;
}

interface AdzunaResponse {
  results: AdzunaResult[];
  count: number;
}

const MAX_RESULTS = 100;
const PER_PAGE = 50;

export class AdzunaAdapter implements JobSourceAdapter {
  name = "Adzuna";
  slug = "adzuna";

  private appId: string;
  private appKey: string;
  private country: string;

  constructor(country: string = "ke") {
    this.appId = process.env.ADZUNA_APP_ID || "";
    this.appKey = process.env.ADZUNA_APP_KEY || "";
    this.country = country;

    if (!this.appId || !this.appKey) {
      throw new Error("ADZUNA_APP_ID and ADZUNA_APP_KEY must be set");
    }
  }

  async fetch(query: string = "software"): Promise<NormalizedJob[]> {
    const jobs: NormalizedJob[] = [];

    for (let page = 1; page <= Math.ceil(MAX_RESULTS / PER_PAGE); page++) {
      const url = new URL(
        `https://api.adzuna.com/v1/api/jobs/${this.country}/search/${page}`
      );
      url.searchParams.set("app_id", this.appId);
      url.searchParams.set("app_key", this.appKey);
      url.searchParams.set("results_per_page", String(PER_PAGE));
      url.searchParams.set("what", query);
      url.searchParams.set("content-type", "application/json");

      const response = await fetch(url.toString());

      if (!response.ok) {
        throw new Error(
          `Adzuna API error: ${response.status} ${response.statusText}`
        );
      }

      const data: AdzunaResponse = await response.json();

      for (const result of data.results) {
        jobs.push(this.normalize(result));
      }

      if (data.results.length < PER_PAGE || jobs.length >= MAX_RESULTS) {
        break;
      }
    }

    return jobs.slice(0, MAX_RESULTS);
  }

  private normalize(result: AdzunaResult): NormalizedJob {
    const cleanDescription = this.stripHtml(result.description);
    const category = mapCategory(result.title, cleanDescription);

    const skills = this.extractSkills(result.title, cleanDescription);

    return {
      externalId: result.id,
      title: result.title.trim(),
      company: result.company?.display_name || "Unknown",
      description: cleanDescription,
      location: result.location?.display_name || "Unknown",
      isRemote: this.detectRemote(result.title, cleanDescription),
      category,
      salaryMin: result.salary_min
        ? Math.round(result.salary_min)
        : undefined,
      salaryMax: result.salary_max
        ? Math.round(result.salary_max)
        : undefined,
      salary: this.formatSalary(result.salary_min, result.salary_max),
      skills,
      externalUrl: result.redirect_url,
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

  private detectRemote(title: string, description: string): boolean {
    const combined = `${title} ${description}`.toLowerCase();
    return /\bremote\b/.test(combined);
  }

  private extractSkills(title: string, description: string): string[] {
    const combined = `${title} ${description}`.toLowerCase();
    const techSkills = [
      "python", "javascript", "typescript", "react", "angular", "vue",
      "node.js", "node", "java", "c#", "c++", "ruby", "go", "rust",
      "php", "swift", "kotlin", "sql", "mysql", "postgresql", "mongodb",
      "aws", "azure", "gcp", "docker", "kubernetes", "terraform",
      "html", "css", "sass", "graphql", "rest", "api", "git",
      "linux", "windows", "excel", "word", "powerpoint", "salesforce",
      "hubspot", "zendesk", "jira", "confluence", "figma", "photoshop",
    ];

    return techSkills.filter((skill) => combined.includes(skill));
  }

  private formatSalary(
    min: number | null,
    max: number | null
  ): string | undefined {
    if (min && max) {
      return `${Math.round(min)} - ${Math.round(max)}`;
    }
    if (min) {
      return `From ${Math.round(min)}`;
    }
    if (max) {
      return `Up to ${Math.round(max)}`;
    }
    return undefined;
  }
}
