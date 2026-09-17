const CATEGORY_KEYWORDS: Record<string, string[]> = {
  Tech: [
    "engineer", "developer", "software", "programming", "coding", "data",
    "python", "java", "javascript", "react", "node", "devops", "cloud",
    "aws", "azure", "gcp", "machine learning", "ai", "ml", "blockchain",
    "cybersecurity", "security", "infrastructure", "sre", "qa", "test",
    "frontend", "backend", "fullstack", "full stack", "mobile", "ios",
    "android", "ux", "ui", "design", "technical", "it", "database", "sql",
    "api", "microservices", "linux", "docker", "kubernetes", "terraform",
  ],
  "Customer Support": [
    "customer", "support", "helpdesk", "help desk", "call center",
    "technical support", "client success", "account support", "troubleshoot",
    "ticket", "service desk", "agent", "csr",
  ],
  Sales: [
    "sales", "account executive", "account manager", "business development",
    "bdr", "sdr", "revenue", "pipeline", "quota", "closing", "negotiation",
    "prospecting", "lead generation", "inside sales", "outside sales",
  ],
  Admin: [
    "admin", "administrative", "office", "receptionist", "executive assistant",
    "data entry", "clerk", "coordinator", "office manager", "filing",
    "scheduling", "bookkeeper", "accounting", "finance", "hr", "human resources",
    "payroll", "recruiter", "recruitment", "talent",
  ],
  Marketing: [
    "marketing", "content", "seo", "sem", "social media", "brand",
    "advertising", "campaign", "email marketing", "growth", "copywriter",
    "public relations", "pr", "digital marketing", "affiliate", "influencer",
    "analytics",
  ],
};

const CATEGORY_ORDER = ["Tech", "Customer Support", "Sales", "Admin", "Marketing"];

export function mapCategory(title: string, description: string): string {
  const combined = `${title} ${description}`.toLowerCase();
  const scores: Record<string, number> = {};

  for (const category of CATEGORY_ORDER) {
    scores[category] = 0;
    for (const keyword of CATEGORY_KEYWORDS[category]) {
      if (combined.includes(keyword)) {
        scores[category]++;
      }
    }
  }

  let bestCategory = "Other";
  let bestScore = 0;

  for (const category of CATEGORY_ORDER) {
    if (scores[category] > bestScore) {
      bestScore = scores[category];
      bestCategory = category;
    }
  }

  return bestCategory;
}
