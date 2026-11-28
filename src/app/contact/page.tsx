import type { Metadata } from "next";
import { ContactForm } from "@/components/layout/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@example.com";
  return (
    <main className="relative z-10 mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <article className="rounded-3xl border border-journey-mist/60 bg-white/90 p-7 shadow-sm backdrop-blur-md sm:p-11">
        <span className="rounded-full border border-journey-mist bg-journey-ice px-3 py-1 text-xs font-semibold uppercase tracking-wider text-journey-teal">Say hello</span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Let&apos;s connect.</h1>
        <p className="mt-4 leading-relaxed text-slate-600">Have a question about the journey or want to collaborate? This form prepares a message in your email app—nothing is submitted to a server.</p>
        <ContactForm email={email} />
      </article>
    </main>
  );
}
