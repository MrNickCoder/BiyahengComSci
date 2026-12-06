import Image from "next/image";
import Link from "next/link";
import profileImage from "@/public/images/profile.jpg";

export function HeroIntro({ postCount }: { postCount: number }) {
  const stats = [
    { value: "4 Yrs", label: "CS core & labs" },
    { value: "500 Hrs", label: "OJT immersion" },
    { value: `${postCount} Posts`, label: "Journey notes" },
  ];

  return (
    <section id="point-1" data-milestone="0" className="scroll-mt-24">
      <div className="rounded-3xl border border-journey-mist/60 bg-white/90 p-6 shadow-sm backdrop-blur-md sm:p-10 lg:p-12">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-12">
          <div className="flex-1 text-center lg:text-left">
            <span className="mb-4 inline-flex items-center rounded-full border border-journey-mist bg-journey-ice px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-journey-teal">
              Introduction
            </span>
            <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
              A Computer Science journey, one stop at a time.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
              Hi, I&apos;m <strong className="font-semibold text-stone-900">Charles Gorre</strong>, a Computer Science
              student. This journal follows the projects, lessons, and unexpected turns that shaped my time in college.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-stone-500 sm:text-base">
              Browse the notes or choose a stop on the route below.
            </p>

            <div className="mx-auto mt-7 grid max-w-md grid-cols-3 gap-3 lg:mx-0">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-journey-mist/60 bg-journey-ice/70 p-3 text-center">
                  <div className="font-display text-lg font-semibold text-stone-800 sm:text-xl">{stat.value}</div>
                  <div className="mt-0.5 text-xs text-stone-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <aside className="w-full max-w-sm shrink-0 rounded-3xl border border-journey-mist/60 bg-journey-ice/80 p-5 sm:p-6">
            <div className="flex items-center gap-4">
              <Image
                src={profileImage}
                alt="Charles Gorre"
                priority
                className="h-24 w-24 shrink-0 rounded-2xl border border-white object-cover object-[62%_center] shadow-sm sm:h-28 sm:w-28"
              />
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-stone-500">The student</p>
                <h2 className="mt-1 font-display text-lg font-semibold text-stone-900">Charles Gorre</h2>
                <p className="mt-1 text-sm text-stone-600">BS Computer Science</p>
                <p className="text-xs text-stone-500">Class of 2026</p>
              </div>
            </div>

            <div className="mt-5 space-y-3 border-t border-journey-mist/70 pt-4 text-sm">
              <p className="flex justify-between gap-3 text-stone-500">
                <span>Interests</span>
                <strong className="text-right font-medium text-stone-800">Full-Stack, Servers & Home Labs</strong>
              </p>
              <p className="flex justify-between gap-3 text-stone-500">
                <span>OJT</span>
                <strong className="text-right font-medium text-stone-800">Infrastructure & DevOps</strong>
              </p>
              <p className="flex justify-between gap-3 text-stone-500">
                <span>Fuel</span>
                <strong className="text-right font-medium text-stone-800">Kopiko Blanca + Genshin Impact</strong>
              </p>
            </div>
            <Link href="/about" className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-journey-teal underline decoration-journey-sky underline-offset-4 transition hover:text-slate-950">
              More about this journey <span aria-hidden="true">→</span>
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
