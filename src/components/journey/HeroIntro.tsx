import Link from "next/link";

export function HeroIntro({ postCount }: { postCount: number }) {
  return (
    <section id="point-1" data-milestone="0" className="scroll-mt-24">
      <div className="rounded-3xl border border-white bg-white/90 p-6 shadow-xl shadow-sky-900/5 backdrop-blur-md sm:p-10 lg:p-12">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-12">
          <div className="flex-1 text-center lg:text-left">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-900">
              <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
              Stop 1 · Terminal origin
            </span>
            <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Hop on! Welcome to my{" "}
              <span className="bg-gradient-to-r from-blue-600 via-teal-600 to-amber-500 bg-clip-text text-transparent">
                CS journey
              </span>
              .
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Hi, I&apos;m <strong className="text-slate-900">Charles Gorre</strong>, a Computer Science
              student. Like a classic Philippine jeepney ride, college has had sharp turns, late-night
              debugging traffic, and unforgettable milestones.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-500 sm:text-base">
              Scroll down—or choose a stop on the route bar—to explore journal entries from first year
              through OJT.
            </p>

            <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-3 lg:mx-0">
              {[
                { value: "4 Yrs", label: "CS core & labs", className: "bg-sky-50 border-sky-100 text-blue-700" },
                { value: "500 Hrs", label: "OJT immersion", className: "bg-amber-50 border-amber-100 text-amber-600" },
                { value: `${postCount} Posts`, label: "Cloud notes", className: "bg-teal-50 border-teal-100 text-teal-700" },
              ].map((stat) => (
                <div key={stat.label} className={`rounded-2xl border p-3 text-center ${stat.className}`}>
                  <div className="font-display text-xl font-extrabold sm:text-2xl">{stat.value}</div>
                  <div className="text-xs font-medium text-slate-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full max-w-sm shrink-0">
            <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-lg">
              <div className="mb-5 rounded-xl border-2 border-slate-900 bg-amber-400 px-3 py-1.5 text-center font-display text-xs font-extrabold uppercase tracking-widest text-slate-950 shadow-inner">
                Route: 1st year → BSCS → OJT
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/30 bg-white/20 text-3xl">👨‍💻</div>
                <div>
                  <h2 className="font-display text-lg font-bold">Charles Gorre</h2>
                  <p className="text-xs text-blue-100">BS Computer Science · Class of 2026</p>
                  <span className="mt-1.5 inline-block rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200">
                    Full-Stack & HomeLab enthusiast
                  </span>
                </div>
              </div>
              <div className="mt-5 space-y-2 border-t border-white/15 pt-4 text-xs text-blue-100">
                <p className="flex justify-between gap-3"><span>Favorite stack:</span><strong className="text-right text-white">NextJS, ReactJS, TypeScript, Tailwind</strong></p>
                <p className="flex justify-between gap-3"><span>OJT role:</span><strong className="text-right text-white">CS Intern (Infra & DevOps)</strong></p>
                <p className="flex justify-between gap-3"><span>Fuel of choice:</span><strong className="text-right text-amber-300">Kopiko Blanca + Genshin Impact</strong></p>
              </div>
              <Link href="/about" className="mt-5 inline-block text-xs font-semibold text-amber-200 underline-offset-4 hover:underline">
                More about this journey →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
