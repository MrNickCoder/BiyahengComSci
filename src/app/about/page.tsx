import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main className="relative z-10 mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <article className="rounded-3xl border border-white bg-white/90 p-7 shadow-xl shadow-sky-900/5 backdrop-blur-md sm:p-11">
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">About the route</span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Every stop has a story.</h1>
        <div className="mt-5 space-y-4 leading-relaxed text-slate-600">
          <p><strong className="text-slate-900">Biyaheng CS</strong> is a personal Computer Science journey blog documenting the road from first programming labs to industry immersion.</p>
          <p>Inspired by the iconic Philippine jeepney route signboard, each stop represents a milestone. The cloud-pinned paper notes collect lessons, projects, and reflections along the way.</p>
          <p>Posts are written as Markdown files in a separate GitHub repository. That keeps the journal portable, versioned, and easy to update without a CMS.</p>
        </div>
      </article>
    </main>
  );
}
