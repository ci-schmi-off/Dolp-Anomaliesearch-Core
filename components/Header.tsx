export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-dolp-gold/20 bg-black/75 px-5 py-4 backdrop-blur-xl md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-dolp-gold/40 bg-black shadow-lg shadow-dolp-gold/20">
            <img
              src="/brand/golden-dolphin-label.jpg"
              alt="Goldener Delfin Label"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <div className="text-lg font-black tracking-wide text-dolp-amber md:text-2xl">
              Core© | DOLP Framework™
            </div>
            <div className="text-xs uppercase tracking-[0.28em] text-zinc-400">
              Anomaliesearch Systems Core
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-dolp-gold/20 bg-white/[0.04] px-3 py-2 text-xs text-zinc-300">
          <span className="text-dolp-amber">DE</span><span>EN</span><span>ES</span>
        </div>
      </div>
    </header>
  );
}
