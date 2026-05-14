export function ScoreMeter({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <div className="mb-2 flex items-center justify-between text-sm text-zinc-300">
        <span>{label}</span>
        <span className="font-semibold text-dolp-amber">{value}/100</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
        <div className="h-full rounded-full bg-gradient-to-r from-dolp-gold to-dolp-amber" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
