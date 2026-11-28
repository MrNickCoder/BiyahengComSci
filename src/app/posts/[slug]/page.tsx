import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownRenderer } from "@/components/post/MarkdownRenderer";
import { MILESTONES } from "@/config/milestones";
import { postRepository } from "@/services/githubPostRepository";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await postRepository.getPostBySlug(slug);
  return post ? { title: post.title, description: post.summary } : { title: "Post not found" };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await postRepository.getPostBySlug(slug);
  if (!post) notFound();

  const milestone = MILESTONES.find((item) => item.key === post.milestone);
  return (
    <main className="relative z-10 mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
      <Link href="/#point-1" className="text-sm font-semibold text-journey-teal hover:text-slate-950 hover:underline">← Back to the journey</Link>
      <article className="paper-sheet mt-6 p-6 sm:p-10">
        <div className="paper-margin-line pl-4 sm:pl-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-journey-mist bg-journey-ice px-3 py-1 text-xs font-semibold text-journey-teal">{milestone?.label}</span>
            <time dateTime={post.date} className="text-sm text-slate-500">{new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(new Date(post.date))}</time>
          </div>
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">{post.title}</h1>
          <p className="mt-3 text-lg leading-relaxed text-slate-600">{post.summary}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => <span key={tag} className="rounded-lg border border-journey-mist bg-journey-ice px-3 py-1 text-xs font-medium text-journey-teal">{tag}</span>)}
          </div>
          <div className="mt-8 border-t border-slate-200 pt-7">
            <MarkdownRenderer post={post} />
          </div>
        </div>
      </article>
    </main>
  );
}
