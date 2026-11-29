"use client";

import { isValidElement, useState, type ReactNode } from "react";

interface CodeBlockProps {
  children: ReactNode;
  language?: string;
}

export function CodeBlock({ children, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const code = extractCode(children).replace(/\n$/, "");
  const label = language ? language.toUpperCase() : "CODE";

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="code-block-shell">
      <div className="code-block-header">
        <span className="code-block-language">{label}</span>
        <button
          type="button"
          className="code-block-copy"
          onClick={copyCode}
          aria-label={`Copy ${language || "code"} to clipboard`}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre>
        <code className={language ? `language-${language}` : undefined}>{code}</code>
      </pre>
    </div>
  );
}

function extractCode(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractCode).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return extractCode(node.props.children);
  return "";
}
