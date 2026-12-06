import Image from "next/image";
import ReactMarkdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { isValidElement, type ReactNode } from "react";
import { CodeBlock } from "@/components/post/CodeBlock";
import { MermaidDiagram } from "@/components/post/MermaidDiagram";
import { TerminalBlock } from "@/components/post/TerminalBlock";
import { resolveContentImage } from "@/lib/image-url";
import type { BlogPost } from "@/types/blog";

function contentImageLoader({ src }: { src: string }) {
  return src;
}

export function MarkdownRenderer({ post }: { post: BlogPost }) {
  return (
    <div className="markdown-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeRaw, rehypeSanitize, rehypeKatex]}
        components={{
          pre: ({ children }) => {
            const codeElement = isValidElement<{ className?: string; children?: ReactNode }>(children)
              ? children
              : null;
            const className = codeElement?.props.className ?? "";
            const language = className.match(/language-([^\s]+)/)?.[1];
            const source = extractCode(codeElement?.props.children);

            if (language === "mermaid") {
              return <MermaidDiagram chart={source} />;
            }

            if (language && ["terminal", "console", "shellsession"].includes(language.toLowerCase())) {
              return <TerminalBlock output={source} />;
            }

            return (
              <CodeBlock language={language}>
                {codeElement?.props.children}
              </CodeBlock>
            );
          },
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

function extractCode(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractCode).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return extractCode(node.props.children);
  return "";
}
