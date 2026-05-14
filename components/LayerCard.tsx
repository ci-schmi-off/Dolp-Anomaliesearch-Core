export function LayerCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-white/10 bg-dolp-panel/80 p-5 shadow-2xl shadow-black/20">
      <h3 className="mb-3 text-lg font-semibold text-dolp-amber">{title}</h3>
      <div className="text-sm leading-6 text-zinc-200">{children}</div>
    </section>
  );
}
