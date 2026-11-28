import Image from "next/image";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import { resolveContentImage } from "@/lib/image-url";
import type { BlogPost } from "@/types/blog";

function contentImageLoader({ src }: { src: string }) {
  return src;
}

export function MarkdownRenderer({ post }: { post: BlogPost }) {
  return (
    <div className="markdown-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSanitize]}
        components={{
          img: ({ src, alt }) => {
            const imageUrl = resolveContentImage(
              typeof src === "string" ? src : undefined,
              post.assetBaseUrl,
              post.repoRawBaseUrl,
            );
            return imageUrl ? (
              <Image
                loader={contentImageLoader}
                unoptimized
                src={imageUrl}
                alt={alt ?? ""}
                width={1200}
                height={675}
                sizes="(max-width: 768px) 100vw, 768px"
                className="my-6 h-auto w-full rounded-2xl border border-slate-200 object-cover"
              />
            ) : null;
          },
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noreferrer" className="font-semibold text-journey-teal underline decoration-journey-sky underline-offset-4 hover:text-slate-950">
              {children}
            </a>
          ),
        }}
      >
        {post.body}
      </ReactMarkdown>
    </div>
  );
}
