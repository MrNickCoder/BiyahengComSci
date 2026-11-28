import Link from "next/link";

export function JeepneyFooter() {
  return (
    <footer className="relative z-10 mt-28 overflow-hidden pt-12">
      <div className="mx-auto mb-3 flex max-w-5xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-end sm:px-6 lg:px-8">
        <div>
          <span className="font-hand text-2xl font-bold text-blue-700">End of the line — Para po!</span>
          <h2 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">Biyaheng Computer Science</h2>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">A student journal of learning, building, and finding the next stop.</p>
        </div>
        <nav className="flex items-center gap-2 text-xs font-semibold" aria-label="Footer navigation">
          <Link href="/#point-1" className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-slate-700 shadow-sm hover:bg-slate-50">Back to top ↑</Link>
          <Link href="/about" className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-slate-700 shadow-sm hover:bg-slate-50">About</Link>
          <Link href="/contact" className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-slate-700 shadow-sm hover:bg-slate-50">Contact</Link>
        </nav>
      </div>

      <div className="relative w-full pt-6">
        <div className="mx-auto flex max-w-5xl justify-center px-4 sm:justify-end sm:px-6 lg:px-8">
          <svg className="h-auto w-72 drop-shadow-xl transition-transform hover:scale-[1.02] sm:w-96" viewBox="0 0 420 175" fill="none" role="img" aria-label="Colorful Philippine jeepney illustration">
            <circle cx="26" cy="134" r="7" fill="#CBD5E1" opacity=".75" />
            <circle cx="14" cy="128" r="10" fill="#E2E8F0" opacity=".6" />
            <circle cx="38" cy="138" r="5" fill="#94A3B8" opacity=".7" />
            <rect x="75" y="24" width="185" height="6" rx="3" fill="#94A3B8" />
            <rect x="95" y="14" width="34" height="10" rx="3" fill="#F59E0B" />
            <rect x="135" y="16" width="28" height="8" rx="2" fill="#0D9488" />
            <rect x="62" y="30" width="215" height="96" rx="12" fill="#FBBF24" stroke="#1E293B" strokeWidth="3" />
            <path d="M64 76h211v14H64z" fill="#EF4444" />
            <path d="M64 90h211v12H64z" fill="#1D4ED8" />
            <path d="M64 102h211v10H64z" fill="#10B981" />
            <path d="M85 112c20-20 50-20 70 0m20 0c20-20 50-20 70 0" stroke="#FEF08A" strokeWidth="4" strokeLinecap="round" />
            {[78, 128, 178, 228].map((x) => <rect key={x} x={x} y="42" width={x === 228 ? 36 : 42} height="26" rx="5" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2.5" />)}
            <path d="M275 46h51c9 0 16 6 18 15l8 31h-77V46Z" fill="#EF4444" stroke="#1E293B" strokeWidth="3" />
            <path d="M284 53h38c5 0 9 3 11 8l5 21h-54V53Z" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.5" />
            <rect x="288" y="68" width="46" height="12" rx="2" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.5" />
            <text x="311" y="76.5" textAnchor="middle" fill="#0F172A" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">CS → OJT</text>
            <path d="M275 92h99c7 0 12 5 12 12v20H275V92Z" fill="#E2E8F0" stroke="#1E293B" strokeWidth="3" />
            <path d="m372 92 10-10-4 10h-6Z" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.5" />
            <circle cx="384" cy="108" r="6" fill="#FEF08A" stroke="#1E293B" strokeWidth="2" />
            <rect x="378" y="118" width="16" height="9" rx="3" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
            <rect x="46" y="118" width="18" height="8" rx="2" fill="#64748B" stroke="#1E293B" strokeWidth="2" />
            {[116, 322].map((x) => <g key={x}><circle cx={x} cy="130" r="22" fill="#1E293B" /><circle cx={x} cy="130" r="11" fill="#CBD5E1" /><circle cx={x} cy="130" r="4" fill="#EF4444" /></g>)}
          </svg>
        </div>
        <div className="border-t-4 border-amber-400 bg-slate-800 px-4 py-5 text-center text-xs text-slate-300">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 sm:flex-row">
            <span className="font-semibold text-white">CS Journey Route · 1st Year to OJT</span>
            <span className="text-slate-400">© {new Date().getFullYear()} Juan Dela Cruz · Built with Next.js</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
