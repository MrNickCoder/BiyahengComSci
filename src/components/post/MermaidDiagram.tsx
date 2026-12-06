"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEvent,
} from "react";

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.25;

export function MermaidDiagram({ chart }: { chart: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ pointerId: number; x: number; y: number; panX: number; panY: number } | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [error, setError] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const reactId = useId();
  const diagramId = `mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [chart]);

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
          const renderedSvg = containerRef.current.querySelector("svg");
          const viewBoxWidth = renderedSvg?.viewBox.baseVal.width;
          if (renderedSvg && viewBoxWidth) {
            renderedSvg.style.setProperty("--mermaid-width", `${viewBoxWidth}px`);
          }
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

  function startPan(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;

    event.preventDefault();
    dragStartRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  }

  function movePan(event: PointerEvent<HTMLDivElement>) {
    const dragStart = dragStartRef.current;
    if (!dragStart || dragStart.pointerId !== event.pointerId) return;

    setPan({
      x: dragStart.panX + event.clientX - dragStart.x,
      y: dragStart.panY + event.clientY - dragStart.y,
    });
  }

  function stopPan() {
    dragStartRef.current = null;
    setIsDragging(false);
  }

  function changeZoom(amount: number) {
    setZoom((current) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, current + amount)));
  }

  function resetView() {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }

  return (
    <figure className="mermaid-diagram">
      {error ? (
        <figcaption className="mermaid-error">
          Could not render this Mermaid diagram. Check its syntax.
        </figcaption>
      ) : (
        <>
          <div className="mermaid-controls" role="group" aria-label="Mermaid diagram controls">
            <button type="button" aria-label="Zoom out diagram" disabled={zoom <= MIN_ZOOM} onClick={() => changeZoom(-ZOOM_STEP)}>
              -
            </button>
            <output aria-label="Zoom level" aria-live="polite">{Math.round(zoom * 100)}%</output>
            <button type="button" aria-label="Zoom in diagram" disabled={zoom >= MAX_ZOOM} onClick={() => changeZoom(ZOOM_STEP)}>
              +
            </button>
            <button type="button" aria-label="Reset diagram view" onClick={resetView}>Reset</button>
          </div>
          <div
            className={`mermaid-viewport${isDragging ? " is-dragging" : ""}`}
            aria-label="Mermaid diagram. Drag to pan."
            role="region"
            tabIndex={0}
            onPointerDown={startPan}
            onPointerMove={movePan}
            onPointerUp={stopPan}
            onPointerCancel={stopPan}
          >
            <div
              ref={containerRef}
              style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: "top left" }}
            />
          </div>
        </>
      )}
      {error && <pre className="mermaid-source"><code>{chart}</code></pre>}
    </figure>
  );
}
