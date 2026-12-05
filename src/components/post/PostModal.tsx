"use client";

import { useEffect, useRef } from "react";
import { MILESTONES } from "@/config/milestones";
import { MarkdownRenderer } from "@/components/post/MarkdownRenderer";
import type { BlogPost } from "@/types/blog";

interface PostModalProps {
  post: BlogPost | null;
  posts: BlogPost[];
  onNavigate: (post: BlogPost) => void;
  onClose: () => void;
}

export function PostModal({ post, posts, onNavigate, onClose }: PostModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const isOpen = post !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (!dialog.open) dialog.showModal();

    return () => {
      if (dialog?.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (articleRef.current) articleRef.current.scrollTop = 0;
  }, [post?.slug]);

  if (!post) return null;

  const milestone = MILESTONES.find((item) => item.key === post.milestone);
  const postIndex = posts.findIndex((item) => item.slug === post.slug);
  const previousPost = postIndex > 0 ? posts[postIndex - 1] : null;
  const nextPost = postIndex >= 0 && postIndex < posts.length - 1 ? posts[postIndex + 1] : null;

  return (
    <dialog
      ref={dialogRef}
      aria-modal="true"
      aria-labelledby="post-modal-title"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          dialogRef.current?.close();
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="fixed inset-0 m-0 grid h-dvh max-h-none w-screen max-w-none place-items-center overflow-hidden border-0 bg-transparent p-4 text-slate-900 backdrop:bg-slate-950/60"
    >
      <article ref={articleRef} className="post-modal-scroll mx-auto flex max-h-[calc(100dvh-2rem)] w-full max-w-3xl flex-col overflow-y-auto overscroll-contain rounded-3xl border border-journey-mist/70 bg-white p-5 pr-3 shadow-2xl sm:p-8 sm:pr-5">
        <header className="border-b border-journey-mist/60 pb-5">
          <div className="flex items-start justify-between gap-5">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-journey-teal">
                {milestone?.label ?? "Journey note"}
                <span aria-hidden="true" className="px-2 text-slate-400">·</span>
                <time dateTime={post.date} className="font-medium normal-case tracking-normal text-slate-500">
                  {new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(new Date(post.date))}
                </time>
              </p>
              <h2 id="post-modal-title" className="mt-3 font-display text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
                {post.title}
              </h2>
            </div>
            <button
              type="button"
              autoFocus
              aria-label="Close paper"
              onClick={() => dialogRef.current?.close()}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-white bg-journey-teal text-white shadow-[0_4px_14px_rgba(23,107,135,.28)] ring-1 ring-journey-mist transition hover:scale-105 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-journey-teal"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <p className="mt-3 leading-relaxed text-slate-600">{post.summary}</p>
          {post.tags.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Post tags">
              {post.tags.map((tag) => (
                <li key={tag} className="rounded-full bg-journey-ice px-3 py-1 text-xs font-medium text-journey-teal">
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </header>
        <div className="pb-2 pt-6">
          <MarkdownRenderer post={post} />
        </div>
        <PostNavigation
          postNumber={postIndex + 1}
          postCount={posts.length}
          previousPost={previousPost}
          nextPost={nextPost}
          onNavigate={onNavigate}
        />
      </article>
    </dialog>
  );
}

function PostNavigation({
  postNumber,
  postCount,
  previousPost,
  nextPost,
  onNavigate,
}: {
  postNumber: number;
  postCount: number;
  previousPost: BlogPost | null;
  nextPost: BlogPost | null;
  onNavigate: (post: BlogPost) => void;
}) {
  return (
    <nav aria-label="Post navigation" className="flex items-center justify-between gap-3 border-b border-journey-mist/50 py-3">
      <button
        type="button"
        disabled={!previousPost}
        onClick={() => previousPost && onNavigate(previousPost)}
        className="rounded-xl border border-journey-mist px-3 py-2 text-sm font-semibold text-journey-teal transition hover:bg-journey-ice disabled:cursor-not-allowed disabled:opacity-40"
      >
        <span aria-hidden="true">← </span>Previous
      </button>
      <span className="text-center text-xs font-medium text-slate-500">
        Post {postNumber} of {postCount}
      </span>
      <button
        type="button"
        disabled={!nextPost}
        onClick={() => nextPost && onNavigate(nextPost)}
        className="rounded-xl border border-journey-mist px-3 py-2 text-sm font-semibold text-journey-teal transition hover:bg-journey-ice disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next<span aria-hidden="true"> →</span>
      </button>
    </nav>
  );
}
