import "server-only";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { parseMarkdownPost } from "@/lib/markdown";
import type { BlogPost, PostMilestone, PostRepository } from "@/types/blog";

interface GitHubTree {
  tree: Array<{ path: string; type: string }>;
  truncated: boolean;
}

interface ContentRepositoryConfig {
  owner: string;
  name: string;
  branch: string;
  contentPath: string;
  token?: string;
}

function getRemoteConfig(): ContentRepositoryConfig | null {
  const { CONTENT_REPO_OWNER, CONTENT_REPO_NAME, CONTENT_REPO_BRANCH, CONTENT_REPO_PATH } =
    process.env;
  if (!CONTENT_REPO_OWNER || !CONTENT_REPO_NAME || !CONTENT_REPO_BRANCH || !CONTENT_REPO_PATH) {
    return null;
  }

  return {
    owner: CONTENT_REPO_OWNER,
    name: CONTENT_REPO_NAME,
    branch: CONTENT_REPO_BRANCH,
    contentPath: CONTENT_REPO_PATH.replace(/^\/+|\/+$/g, ""),
    token: process.env.GITHUB_TOKEN,
  };
}

function rawBaseUrl(config: ContentRepositoryConfig): string {
  return `https://raw.githubusercontent.com/${config.owner}/${config.name}/${encodeURIComponent(config.branch)}`;
}

function githubApiHeaders(token?: string): HeadersInit {
  return {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function fetchRemotePosts(config: ContentRepositoryConfig): Promise<BlogPost[]> {
  const apiBase = `https://api.github.com/repos/${encodeURIComponent(config.owner)}/${encodeURIComponent(config.name)}`;
  const treeUrl = `${apiBase}/git/trees/${encodeURIComponent(config.branch)}?recursive=1`;
  const treeResponse = await fetch(treeUrl, {
    headers: githubApiHeaders(config.token),
    next: { revalidate: 60, tags: ["github-content"] },
  });
  if (!treeResponse.ok) {
    throw new Error(`GitHub content tree request failed (${treeResponse.status}).`);
  }

  const tree = (await treeResponse.json()) as GitHubTree;
  if (tree.truncated) {
    throw new Error("The GitHub content repository tree is too large to read completely.");
  }
  const prefix = `${config.contentPath}/`;
  const markdownFiles = tree.tree.filter(
    (item) => item.type === "blob" && item.path.startsWith(prefix) && item.path.endsWith(".md"),
  );
  const rawRoot = rawBaseUrl(config);

  const posts = await Promise.all(
    markdownFiles.map(async ({ path: filePath }) => {
      const encodedPath = filePath.split("/").map(encodeURIComponent).join("/");
      const fileUrl = `${apiBase}/contents/${encodedPath}?ref=${encodeURIComponent(config.branch)}`;
      const response = await fetch(fileUrl, {
        headers: {
          ...githubApiHeaders(config.token),
          Accept: "application/vnd.github.raw+json",
        },
        next: { revalidate: 60, tags: ["github-content"] },
      });
      if (!response.ok) {
        throw new Error(`Could not fetch Markdown file "${filePath}" (${response.status}).`);
      }

      const assetBase = `${rawRoot}/${filePath.split("/").slice(0, -1).map(encodeURIComponent).join("/")}`;
      return parseMarkdownPost(await response.text(), filePath, assetBase, rawRoot);
    }),
  );

  return sortPosts(posts);
}

async function fetchFallbackPosts(): Promise<BlogPost[]> {
  const fallbackRoot = path.join(process.cwd(), "content-fallback");
  const files = await readdir(fallbackRoot, { withFileTypes: true });
  const markdownFiles = files.filter((file) => file.isFile() && file.name.endsWith(".md"));
  const posts = await Promise.all(
    markdownFiles.map(async (file) => {
      const body = await readFile(path.join(fallbackRoot, file.name), "utf8");
      return parseMarkdownPost(body, file.name, "/images", "/images");
    }),
  );
  return sortPosts(posts);
}

function sortPosts(posts: BlogPost[]): BlogPost[] {
  const slugs = new Set<string>();
  for (const post of posts) {
    if (slugs.has(post.slug)) {
      throw new Error(`Duplicate Markdown post slug "${post.slug}".`);
    }
    slugs.add(post.slug);
  }
  return posts.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}

class GitHubMarkdownRepository implements PostRepository {
  async getAllPosts(): Promise<BlogPost[]> {
    const config = getRemoteConfig();
    if (config) return fetchRemotePosts(config);
    if (process.env.VERCEL) {
      throw new Error("Set all CONTENT_REPO_* variables before deploying to Vercel.");
    }
    return fetchFallbackPosts();
  }

  async getPostsByMilestone(milestone: PostMilestone): Promise<BlogPost[]> {
    return (await this.getAllPosts()).filter((post) => post.milestone === milestone);
  }

  async getPostBySlug(slug: string): Promise<BlogPost | null> {
    return (await this.getAllPosts()).find((post) => post.slug === slug) ?? null;
  }
}

export const postRepository: PostRepository = new GitHubMarkdownRepository();
