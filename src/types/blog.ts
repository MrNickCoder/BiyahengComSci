export const POST_MILESTONES = [
  "1st-year",
  "2nd-year",
  "3rd-year",
  "4th-year",
  "ojt",
  "reflection",
] as const;

export type PostMilestone = (typeof POST_MILESTONES)[number];

export interface BlogPost {
  title: string;
  slug: string;
  milestone: PostMilestone;
  date: string;
  summary: string;
  subjects: string[];
  tags: string[];
  coverImage?: string;
  body: string;
  assetBaseUrl: string;
  repoRawBaseUrl: string;
}

export interface PostRepository {
  getAllPosts(): Promise<BlogPost[]>;
  getPostsByMilestone(milestone: PostMilestone): Promise<BlogPost[]>;
  getPostBySlug(slug: string): Promise<BlogPost | null>;
}
