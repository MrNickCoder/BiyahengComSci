"use client";

import { useMemo, useState } from "react";
import { MILESTONES } from "@/config/milestones";
import { CloudPaperCard } from "@/components/journey/CloudPaperCard";
import { HeroIntro } from "@/components/journey/HeroIntro";
import { PostCarousel } from "@/components/journey/PostCarousel";
import type { BlogPost } from "@/types/blog";

export function JourneyExplorer({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [tagFilter, setTagFilter] = useState("all");
  const availableTags = useMemo(
    () => [...new Set(posts.flatMap((post) => post.tags))].sort((a, b) => a.localeCompare(b)),
    [posts],
  );

  const searchedPosts = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return term
      ? posts.filter((post) => {
          const searchableText = [post.title, post.summary, ...post.tags].join(" ").toLocaleLowerCase();
          return searchableText.includes(term);
        })
      : posts;
  }, [posts, query]);

  const filteredPosts = useMemo(
    () => searchedPosts.filter((post) => tagFilter === "all" || post.tags.includes(tagFilter)),
    [searchedPosts, tagFilter],
  );

  return (
    <>
      <HeroIntro postCount={posts.length} />

      <section aria-label="Find journey notes" className="rounded-3xl border border-white/80 bg-white/80 p-4 shadow-sm backdrop-blur sm:flex sm:items-end sm:justify-between sm:gap-5 sm:p-5">
        <div className="flex-1">
          <label htmlFor="post-search" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">Search the route</label>
          <input
            id="post-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search titles, lessons, or tags…"
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <div className="mt-3 sm:mt-0 sm:w-56">
          <label htmlFor="tag-filter" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">Filter by tag</label>
          <select
            id="tag-filter"
            value={tagFilter}
            onChange={(event) => setTagFilter(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="all">All tags</option>
            {availableTags.map((tag) => <option key={tag} value={tag}>{tag}</option>)}
          </select>
        </div>
      </section>

      <div className="space-y-24 sm:space-y-32">
        {MILESTONES.filter((milestone) => milestone.key !== "intro").map((milestone) => {
          const postsForMilestone = milestone.key === "reflection" ? searchedPosts : filteredPosts;
          const stagePosts = postsForMilestone.filter((post) => post.milestone === milestone.key);
          const hasActiveFilters = Boolean(query.trim()) || (milestone.key !== "reflection" && tagFilter !== "all");
          return (
            <section id={milestone.id} data-milestone={milestone.point - 1} key={milestone.id} className="scroll-mt-24">
              <div className="mx-auto mb-10 max-w-2xl text-center">
                <span className={`mb-3 inline-block rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${accentClasses[milestone.accent]}`}>
                  {milestone.label}
                </span>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{milestone.title}</h2>
                <p className="mt-2 text-sm text-slate-600 sm:text-base">{milestone.description}</p>
              </div>
              {stagePosts.length ? (
                stagePosts.length === 1 ? (
                  <div className="mx-auto max-w-2xl px-2 sm:px-0">
                    <CloudPaperCard post={stagePosts[0]} noteNumber={1} />
                  </div>
                ) : (
                  <PostCarousel label={milestone.label}>
                    {stagePosts.map((post, index) => (
                      <div className="post-carousel-slide" key={post.slug}>
                        <CloudPaperCard post={post} noteNumber={index + 1} className="h-full" />
                      </div>
                    ))}
                  </PostCarousel>
                )
              ) : (
                <p className="rounded-2xl border border-dashed border-sky-200 bg-white/60 p-6 text-center text-sm text-slate-500">
                  {hasActiveFilters
                    ? "No notes match your search at this stop."
                    : "The notes for this stop are still being written."}
                </p>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}

const accentClasses: Record<string, string> = {
  blue: "border-blue-200 bg-blue-100 text-blue-800",
  teal: "border-teal-200 bg-teal-100 text-teal-800",
  indigo: "border-indigo-200 bg-indigo-100 text-indigo-800",
  amber: "border-amber-200 bg-amber-100 text-amber-900",
  emerald: "border-emerald-200 bg-emerald-100 text-emerald-800",
  rose: "border-rose-200 bg-rose-100 text-rose-800",
};
