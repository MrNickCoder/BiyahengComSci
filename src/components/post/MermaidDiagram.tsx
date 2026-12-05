"use client";

import { useEffect, useId, useRef, useState } from "react";

export function MermaidDiagram({ chart }: { chart: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [error, setError] = useState(false);
  const reactId = useId();
  const diagramId = `mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  useEffect(() => {
    const root = document.documentElement;
    const updateTheme = () => setTheme(root.dataset.theme === "dark" ? "dark" : "light");
    updateTheme();

    const observer = new MutationObserver(updateTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let active = true;

    async function renderDiagram() {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: theme === "dark" ? "dark" : "default",
        });
        const { svg } = await mermaid.render(diagramId, chart);
        if (active && containerRef.current) {
          containerRef.current.innerHTML = svg;
          setError(false);
        }
      } catch {
        if (active) setError(true);
      }
    }

    void renderDiagram();
    return () => {
      active = false;
    };
  }, [chart, diagramId, theme]);

  return (
    <figure className="mermaid-diagram">
      {error ? (
        <figcaption className="mermaid-error">
          Could not render this Mermaid diagram. Check its syntax.
        </figcaption>
      ) : (
        <div ref={containerRef} aria-label="Mermaid diagram" role="img" />
      )}
      {error && <pre className="mermaid-source"><code>{chart}</code></pre>}
    </figure>
  );
}
