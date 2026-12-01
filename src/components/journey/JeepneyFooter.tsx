export function JeepneyFooter() {
  return (
    <footer className="relative z-10 mt-28 w-screen max-w-[100vw] overflow-hidden pt-12">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-6 px-4 pb-4 sm:grid-cols-2 sm:gap-8 sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <span className="font-hand text-2xl font-bold text-journey-teal">End of the line — Para po!</span>
          <h2 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">Biyaheng<span className="text-journey-teal">ComSci</span></h2>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">A student journal of learning, building, and finding the next stop.</p>
        </div>
        <div className="flex justify-center sm:justify-end">
          <svg className="h-auto w-72 translate-y-10 drop-shadow-xl transition-transform hover:scale-[1.02] sm:w-96" viewBox="0 0 420 175" fill="none" role="img" aria-label="Illustration of a Philippine jeepney">
            <circle cx="26" cy="134" r="7" fill="#B4D4FF" opacity=".75" />
            <circle cx="14" cy="128" r="10" fill="#EEF5FF" opacity=".6" />
            <circle cx="38" cy="138" r="5" fill="#86B6F6" opacity=".7" />
            <rect x="75" y="24" width="185" height="6" rx="3" fill="#86B6F6" />
            <rect x="95" y="14" width="34" height="10" rx="3" fill="#B4D4FF" />
            <rect x="135" y="16" width="28" height="8" rx="2" fill="#176B87" />
            <rect x="62" y="30" width="215" height="96" rx="12" fill="#B4D4FF" stroke="#1E293B" strokeWidth="3" />
            <path d="M64 76h211v14H64z" fill="#86B6F6" />
            <path d="M64 90h211v12H64z" fill="#EEF5FF" />
            <path d="M64 102h211v10H64z" fill="#176B87" />
            <path d="M85 112c20-20 50-20 70 0m20 0c20-20 50-20 70 0" stroke="#176B87" strokeWidth="4" strokeLinecap="round" />
            {[78, 128, 178, 228].map((x) => <rect key={x} x={x} y="42" width={x === 228 ? 36 : 42} height="26" rx="5" fill="#EEF5FF" stroke="#1E293B" strokeWidth="2.5" />)}
            <path d="M275 46h51c9 0 16 6 18 15l8 31h-77V46Z" fill="#176B87" stroke="#1E293B" strokeWidth="3" />
            <path d="M284 53h38c5 0 9 3 11 8l5 21h-54V53Z" fill="#EEF5FF" stroke="#1E293B" strokeWidth="2.5" />
            <rect x="288" y="68" width="46" height="12" rx="2" fill="#B4D4FF" stroke="#1E293B" strokeWidth="1.5" />
            <text x="311" y="76.5" textAnchor="middle" fill="#0F172A" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">CS → OJT</text>
            <path d="M275 92h99c7 0 12 5 12 12v20H275V92Z" fill="#EEF5FF" stroke="#1E293B" strokeWidth="3" />
            <path d="m372 92 10-10-4 10h-6Z" fill="#86B6F6" stroke="#1E293B" strokeWidth="1.5" />
            <circle cx="384" cy="108" r="6" fill="#B4D4FF" stroke="#1E293B" strokeWidth="2" />
            <rect x="378" y="118" width="16" height="9" rx="3" fill="#176B87" stroke="#1E293B" strokeWidth="2" />
            <rect x="46" y="118" width="18" height="8" rx="2" fill="#176B87" stroke="#1E293B" strokeWidth="2" />
            {[116, 322].map((x) => <g key={x}><circle cx={x} cy="130" r="22" fill="#1E293B" /><circle cx={x} cy="130" r="11" fill="#86B6F6" /><circle cx={x} cy="130" r="4" fill="#EEF5FF" /></g>)}
          </svg>
        </div>
      </div>
      <div className="border-t border-journey-sky/50 bg-journey-teal px-4 py-5 text-center text-xs text-white/80">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 sm:flex-row">
          <span className="font-semibold text-white">A Computer Science Journey</span>
          <span className="text-white/70">© {new Date().getFullYear()} Charles Gorre</span>
        </div>
      </div>
    </footer>
  );
}
