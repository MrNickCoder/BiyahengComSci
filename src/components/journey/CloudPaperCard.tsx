import Image from "next/image";
import { resolveContentImage } from "@/lib/image-url";
import type { BlogPost } from "@/types/blog";

function contentImageLoader({ src }: { src: string }) {
  return src;
}

export function CloudPaperCard({
  post,
  noteNumber,
  onRead,
  className = "",
}: {
  post: BlogPost;
  noteNumber: number;
  onRead: (post: BlogPost) => void;
  className?: string;
}) {
  const coverImage = resolveContentImage(post.coverImage, post.assetBaseUrl, post.repoRawBaseUrl);
  const primaryLabels = post.subjects.length > 0 ? post.subjects : [post.tags[0] ?? "Journey note"];

  return (
    <article className={`cloud-wrapper relative flex flex-col pt-6 ${className}`}>
      <div aria-hidden="true" className="cloud-backdrop" />
      <div className="paper-sheet relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="paper-margin-line pl-3.5 sm:pl-4">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {primaryLabels.map((label, index) => (
                <span
                  key={`${label}-${index}`}
                  className="rounded-full border border-journey-mist bg-journey-ice px-2.5 py-0.5 text-[11px] font-semibold text-journey-teal"
                >
                  {label}
                </span>
              ))}
            </div>
            <time className="text-xs font-medium text-slate-400" dateTime={post.date}>
              {new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(new Date(post.date))}
            </time>
          </div>
          <h3 className="font-display text-lg font-bold leading-snug text-slate-900 sm:text-xl">{post.title}</h3>
          {coverImage && (
            <Image
              loader={contentImageLoader}
              unoptimized
              src={coverImage}
              alt=""
              width={1200}
              height={675}
              sizes="(max-width: 768px) 100vw, 500px"
              className="mt-3 max-h-44 w-full rounded-xl object-cover"
            />
          )}
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{post.summary}</p>
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-md bg-journey-ice px-2.5 py-0.5 text-[11px] font-medium text-journey-teal">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-slate-200/80 pl-3.5 pt-3 sm:pl-4">
          <span className="font-hand text-lg text-slate-500">Cloud note #{noteNumber}</span>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => onRead(post)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-journey-teal px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-slate-800"
          >
            Read paper <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </article>
  );
}
