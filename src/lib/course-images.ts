const photoIds = [
  '1516321318423-f06f85e504b3', '1517245386807-bb43f82c33c4', '1454165804606-c3d57bc86b40', '1518770660439-4636190af475', '1556761175-b413da4baf72',
  '1553877522-43269d4ea984', '1551836022-d5d88e9218df', '1556761175-5973dc0f32e7', '1497366811353-6870744d04b2', '1521737711867-e3b97375f902',
  '1524758631624-e2822e304c36', '1531482615713-2afd69097998', '1522202176988-66273c2fd55f', '1532619675605-1ede6c2ed2b0', '1556761175-4b46a572b786',
  '1497215728101-856f4ea42174', '1519389950473-47ba0277781c', '1523240795612-9a054b0db644', '1504384308090-c894fdcc538d', '1497366754035-f200968a6e72',
  '1517048676732-d65bc937f952', '1460925895917-afdab827c52f', '1535378917042-10a22c95931a', '1507842217343-583bb7270b66', '1498050108023-c5249f4df085',
  '1516321165247-4aa89a48be28', '1517245386807-bb43f82c33c4', '1516321497487-e288fb19713f', '1516321318423-f06f85e504b3', '1522071820081-009f0129c71c',
  '1517245386807-bb43f82c33c4', '1504384764586-bc3c8c1a8a9b', '1516321318423-f06f85e504b3', '1521737604893-d14cc237f11d', '1517048676732-d65bc937f952',
  '1509099836639-18ba1795216d', '1523240795612-9a054b0db644', '1552664730-d307ca884978', '1516321165247-4aa89a48be28', '1497366811353-6870744d04b2',
  '1556761175-b413da4baf72', '1524758631624-e2822e304c36', '1522202176988-66273c2fd55f', '1531482615713-2afd69097998', '1551836022-d5d88e9218df',
  '1497215728101-856f4ea42174', '1519389950473-47ba0277781c', '1504384308090-c894fdcc538d', '1460925895917-afdab827c52f', '1535378917042-10a22c95931a',
];

function hashSlug(slug: string) {
  let hash = 0;
  for (const char of slug) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return hash;
}

export function getCourseImage(course: { slug: string; imageUrl?: string | null }, width = 900) {
  if (course.imageUrl) return course.imageUrl;
  const photoId = photoIds[hashSlug(course.slug) % photoIds.length];
  return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&h=520&q=85&sig=${encodeURIComponent(course.slug)}`;
}

export function getCourseFallback(course: { slug: string; title?: string }) {
  const hue = hashSlug(course.slug) % 360;
  const title = (course.title || 'Job AI Course').slice(0, 34).replace(/[<>&]/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 520"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl(${hue} 72% 42%)"/><stop offset="1" stop-color="hsl(${(hue + 70) % 360} 78% 28%)"/></linearGradient></defs><rect width="900" height="520" fill="url(#g)"/><circle cx="760" cy="90" r="180" fill="white" opacity=".12"/><circle cx="130" cy="470" r="220" fill="white" opacity=".08"/><text x="54" y="410" fill="white" font-family="Arial,sans-serif" font-size="34" font-weight="700">${title}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function getUniqueCourseImageUrls(slugs: string[], width = 900) {
  return slugs.map((slug) => getCourseImage({ slug }, width));
}
