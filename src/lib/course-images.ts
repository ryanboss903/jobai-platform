export function getCourseImage(course: { slug: string; imageUrl?: string | null }, width = 900) {
  if (course.imageUrl) return course.imageUrl;
  return `https://picsum.photos/seed/jobai-${encodeURIComponent(course.slug)}/${width}/520`;
}

export function getUniqueCourseImageUrls(slugs: string[], width = 900) {
  return slugs.map((slug) => getCourseImage({ slug }, width));
}
