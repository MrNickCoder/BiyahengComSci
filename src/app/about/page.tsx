import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main className="relative z-10 mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <article className="rounded-3xl border border-journey-mist/60 bg-white/90 p-7 shadow-sm backdrop-blur-md sm:p-11">
        <span className="rounded-full border border-journey-mist bg-journey-ice px-3 py-1 text-xs font-semibold uppercase tracking-wider text-journey-teal">About the route</span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Every stop has a story.</h1>
        <div className="mt-5 space-y-4 leading-relaxed text-slate-600">
          <p><strong className="text-slate-900">Biyaheng CS</strong> isn&apos;t just a log of completed courses—it&apos;s a map of how I grew from writing first lines of code to navigating real-world engineering during OJT.</p>
          <p>Just like a jeepney ride through shifting traffic and familiar landmarks, learning Computer Science rarely moves in a straight line; every year brought new detours, debugging sessions, and breakthroughs worth keeping.</p>
          <p>I chose the jeepney route and cloud-pinned paper style to make a timeline feel alive rather than static. Each stop marks a stage of the trip, while every cloud-held sheet captures a concrete memory—a project that pushed me, a bug that humbled me, or a lesson from internship days that changed how I build.</p>
          <p>Behind the visuals, the posts live as plain Markdown files in a separate GitHub repository fetched dynamically by the site. Keeping content decoupled from code lets me write, attach image URIs, and publish updates cleanly without touching the app&apos;s source code or relying on a heavy CMS.</p>
        </div>
      </article>
    </main>
  );
}
