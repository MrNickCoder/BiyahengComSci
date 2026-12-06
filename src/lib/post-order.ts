import type { BlogPost } from "@/types/blog";

export function sortPostsByDate(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => {
    const dateOrder = Date.parse(a.date) - Date.parse(b.date);
    return dateOrder || a.slug.localeCompare(b.slug);
  });
}
