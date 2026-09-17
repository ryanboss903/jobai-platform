const CATEGORY_KEYWORDS: Record<string, string[]> = {
  Tech: [
    "engineer", "developer", "software", "programming", "coding", "data",
    "python", "java", "javascript", "react", "node", "devops", "cloud",
    "aws", "azure", "gcp", "machine learning", "ai", "ml", "blockchain",
    "cybersecurity", "security", "infrastructure", "sre", "qa",
    "frontend", "backend", "fullstack", "full stack", "mobile app",
    "ios", "android", "ux", "ui design", "technical", "database", "sql",
    "api", "microservices", "linux", "docker", "kubernetes", "terraform",
  ],
  "Customer Support": [
    "customer service", "customer support", "helpdesk", "help desk",
    "call center", "technical support", "client success", "account support",
    "troubleshoot", "ticket", "service desk", "customer care",
    "customer representative", "client support", "customer service rep",
    "service rep",
  ],
  Sales: [
    "sales", "account executive", "account manager", "business development",
    "bdr", "sdr", "revenue", "pipeline", "quota", "closing deals",
    "negotiation", "prospecting", "lead generation", "inside sales",
    "outside sales",
  ],
  Admin: [
    "administrative assistant", "office manager", "receptionist",
    "executive assistant", "data entry", "office clerk", "coordinator",
    "filing", "scheduling", "bookkeeper", "accounting", "finance",
    "hr", "human resources", "payroll", "recruiter", "recruitment",
  ],
  Marketing: [
    "marketing", "content writer", "seo", "sem", "social media",
    "brand", "advertising", "campaign", "email marketing", "growth",
    "copywriter", "public relations", "digital marketing", "affiliate",
    "influencer",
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
