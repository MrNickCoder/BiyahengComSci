"use client";

import { useState, type FormEvent } from "react";

export function ContactForm({ email }: { email: string }) {
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Message from ${String(formData.get("name"))}`);
    const body = encodeURIComponent(
      `${String(formData.get("message"))}\n\nReply to: ${String(formData.get("email"))}`,
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setNotice("Your email app should open with this message ready to send.");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-7 space-y-4">
      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-slate-700">Your name</label>
        <input id="contact-name" name="name" required maxLength={100} className="w-full rounded-xl border border-journey-mist px-3.5 py-2.5 text-sm outline-none focus:border-journey-teal focus:ring-2 focus:ring-journey-mist" />
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-slate-700">Email address</label>
        <input id="contact-email" name="email" type="email" required maxLength={254} className="w-full rounded-xl border border-journey-mist px-3.5 py-2.5 text-sm outline-none focus:border-journey-teal focus:ring-2 focus:ring-journey-mist" />
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-slate-700">Message</label>
        <textarea id="contact-message" name="message" rows={5} required maxLength={5000} className="w-full rounded-xl border border-journey-mist px-3.5 py-2.5 text-sm outline-none focus:border-journey-teal focus:ring-2 focus:ring-journey-mist" />
      </div>
      <button type="submit" className="rounded-xl bg-journey-teal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800">Open email to send</button>
      <p role="status" aria-live="polite" className="text-sm text-slate-600">{notice}</p>
    </form>
  );
}
