/* Course image resolution: real Unsplash photos + animated gradient fallbacks */

const COURSE_IMAGES: Record<string, string> = {
  'career-readiness': 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&h=520&q=85',
  'cv-interview-mastery': 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&h=520&q=85',
  'ai-literacy': 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&h=520&q=85',
  'data-analytics': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&h=520&q=85',
  'cybersecurity': 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&h=520&q=85',
  'project-management': 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&h=520&q=85',
  'financial-literacy': 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&h=520&q=85',
  'sales-crm': 'https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&w=900&h=520&q=85',
  'ai-banking-customer-care': 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&h=520&q=85',
  'entrepreneurship-startup-fundamentals': 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=900&h=520&q=85',
};

const FALLBACK_GRADIENTS: Record<string, [string, string, string]> = {
  'career-readiness':           ['#0f766e', '#065f46', '#134e4a'],
  'cv-interview-mastery':       ['#1e40af', '#1e3a8a', '#312e81'],
  'ai-literacy':                ['#7c3aed', '#6d28d9', '#4f46e5'],
  'data-analytics':             ['#0369a1', '#075985', '#0c4a6e'],
  'cybersecurity':              ['#b91c1c', '#991b1b', '#7f1d1d'],
  'project-management':         ['#a16207', '#854d0e', '#713f12'],
  'financial-literacy':         ['#047857', '#065f46', '#064e3b'],
  'sales-crm':                  ['#c2410c', '#9a3412', '#7c2d12'],
  'ai-banking-customer-care':   ['#1d4ed8', '#1e40af', '#1e3a5f'],
  'entrepreneurship-startup-fundamentals': ['#7c2d12', '#9a3412', '#b45309'],
};

function hashSlug(slug: string) {
  let hash = 0;
  for (const char of slug) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return hash;
}

export function getCourseImage(course: { slug: string; imageUrl?: string | null }, width = 900) {
  const mapped = COURSE_IMAGES[course.slug];
  if (mapped) return mapped + `&w=${width}`;
  if (course.imageUrl && !course.imageUrl.startsWith('/images/courses/')) return course.imageUrl;
  return `https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=${width}&h=520&q=85`;
}

export function getCourseFallback(course: { slug: string; title?: string }) {
  const colors = FALLBACK_GRADIENTS[course.slug];
  const [c1, c2, c3] = colors || ['#0f766e', '#065f46', '#134e4a'];
  const title = (course.title || 'Job AI Course').slice(0, 34).replace(/[<>&]/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 520"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c1}"><animate attributeName="stop-color" values="${c1};${c2};${c3};${c1}" dur="8s" repeatCount="indefinite"/></stop><stop offset="1" stop-color="${c2}"><animate attributeName="stop-color" values="${c2};${c3};${c1};${c2}" dur="8s" repeatCount="indefinite"/></stop></linearGradient></defs><rect width="900" height="520" fill="url(#g)"/><circle cx="760" cy="90" r="180" fill="white" opacity=".10"><animate attributeName="cx" values="760;130;760" dur="12s" repeatCount="indefinite"/></circle><circle cx="130" cy="470" r="220" fill="white" opacity=".06"><animate attributeName="cy" values="470;90;470" dur="10s" repeatCount="indefinite"/></circle><circle cx="450" cy="260" r="120" fill="white" opacity=".04"><animate attributeName="r" values="120;200;120" dur="6s" repeatCount="indefinite"/></circle><text x="54" y="410" fill="white" font-family="Arial,sans-serif" font-size="34" font-weight="700">${title}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function getCourseGradient(course: { slug: string }) {
  const colors = FALLBACK_GRADIENTS[course.slug] || ['#0f766e', '#065f46', '#134e4a'];
  return `linear-gradient(135deg, ${colors[0]}, ${colors[1]}, ${colors[2]})`;
}

export function getUniqueCourseImageUrls(slugs: string[], width = 900) {
  return slugs.map((slug) => getCourseImage({ slug }, width));
}
