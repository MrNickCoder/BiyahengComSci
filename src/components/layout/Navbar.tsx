"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-sky-100 bg-white/85 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Biyaheng CS home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 text-white shadow-md transition-transform group-hover:scale-105">
            <svg viewBox="0 0 36 24" className="h-6 w-6" aria-hidden="true">
              <rect x="4" y="6" width="24" height="11" rx="2.5" fill="white" />
              <path d="M27 9h4.5a2 2 0 0 1 2 2v4.5a1.5 1.5 0 0 1-1.5 1.5H27V9Z" fill="#FEF08A" />
              <rect x="7" y="8.5" width="5" height="3.5" rx=".8" fill="#0284C7" />
              <rect x="13.5" y="8.5" width="5" height="3.5" rx=".8" fill="#0284C7" />
              <rect x="20" y="8.5" width="5" height="3.5" rx=".8" fill="#0284C7" />
              <circle cx="10" cy="18" r="3" fill="#1E293B" />
              <circle cx="26" cy="18" r="3" fill="#1E293B" />
            </svg>
          </span>
          <span>
            <span className="block font-display text-lg font-extrabold tracking-tight text-slate-900">
              Biyaheng<span className="text-blue-600">ComSci</span>
            </span>
            <span className="-mt-1 hidden text-[11px] font-medium text-slate-500 sm:block">
              A Computer Science journey
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-2 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-xl px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#point-2"
            className="ml-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            Start route ↓
          </Link>
        </nav>

        <button
          type="button"
          className="rounded-xl p-2.5 text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            {menuOpen ? (
              <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className="space-y-1 border-t border-slate-100 bg-white px-4 py-3 md:hidden" aria-label="Mobile navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
