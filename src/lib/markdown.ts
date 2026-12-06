import matter from "gray-matter";
import { POST_MILESTONES, type BlogPost, type PostMilestone } from "@/types/blog";

function isPostMilestone(value: unknown): value is PostMilestone {
  return typeof value === "string" && POST_MILESTONES.includes(value as PostMilestone);
}

function requireText(value: unknown, field: string, fileName: string): string {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`Markdown file "${fileName}" has a missing or invalid "${field}" field.`);
  }
  return value.trim();
}

export function parseMarkdownPost(
  source: string,
  fileName: string,
  assetBaseUrl: string,
  repoRawBaseUrl: string,
): BlogPost {
  const { data, content } = matter(source);
  const milestone = data.milestone;

  if (!isPostMilestone(milestone)) {
    throw new Error(`Markdown file "${fileName}" has an unsupported "milestone" value.`);
  }
  if (!Array.isArray(data.tags) || !data.tags.every((tag: unknown) => typeof tag === "string")) {
    throw new Error(`Markdown file "${fileName}" must provide "tags" as a list of strings.`);
  }
  const subjects = data.subjects === undefined ? [] : data.subjects;
  if (!Array.isArray(subjects) || !subjects.every((subject: unknown) => typeof subject === "string")) {
    throw new Error(`Markdown file "${fileName}" must provide "subjects" as a list of strings.`);
  }

  const dateValue = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date;
  const date = requireText(dateValue, "date", fileName);
  if (Number.isNaN(Date.parse(date))) {
    throw new Error(`Markdown file "${fileName}" has an invalid "date" value.`);
  }

  const slug = requireText(data.slug, "slug", fileName);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`Markdown file "${fileName}" has an invalid "slug" value.`);
  }

  return {
    title: requireText(data.title, "title", fileName),
    slug,
    milestone,
    date,
    summary: requireText(data.summary, "summary", fileName),
    subjects: subjects.map((subject: string) => subject.trim()).filter(Boolean),
    tags: data.tags.map((tag: string) => tag.trim()).filter(Boolean),
    coverImage: typeof data.coverImage === "string" ? data.coverImage.trim() : undefined,
    body: content.trim(),
    assetBaseUrl,
    repoRawBaseUrl,
  };
}
