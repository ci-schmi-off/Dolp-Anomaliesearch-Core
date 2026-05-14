"use client";

import { useState } from "react";
import { Brain, HeartPulse, Radar, ShieldAlert, Sparkles } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LayerCard } from "@/components/LayerCard";
import { ScoreMeter } from "@/components/ScoreMeter";
import type { DolpReport } from "@/types/dolp";

const sample = "Ein offizielles Schreiben wirkt sachlich, erzeugt aber durch Fristen, Konsequenzen und unklare Begründungen starken Druck. Gleichzeitig fehlen nachvollziehbare Übergänge zwischen Forderung, Zuständigkeit und menschlicher Auswirkung.";

export default function Home() {
  const [text, setText] = useState(sample);
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<DolpReport | null>(null);

  async function analyze() {
    setLoading(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, inputType: "text" })
      });
      setReport(await res.json());
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-dolp-black text-zinc-100">
      <Header />
      <div className="mx-auto max-w-7xl px-6 py-8">
        <section className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-dolp-panel to-black p-6 shadow-2xl shadow-black/40">
            <div className="mb-6 flex items-start gap-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-3xl border border-dolp-gold/40 bg-black shadow-lg shadow-dolp-gold/20">
                <img
                  src="/brand/golden-dolphin-label.jpg"
                  alt="Goldener Delfin Label"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-dolp-gold/20 bg-dolp-gold/10 px-3 py-1 text-xs text-dolp-amber">
                  <Brain className="h-4 w-4" /> Digitales Hirn mit Herz
                </div>
                <h1 className="text-3xl font-black">Dolp Anomaliesearch Core©</h1>
                <p className="text-zinc-400">Nicht Wahrheitssuche. Anomaliesuche in komplexen Systemen.</p>
              </div>
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="h-64 w-full resize-none rounded-3xl border border-white/10 bg-black/50 p-5 text-sm leading-6 text-zinc-100 outline-none ring-dolp-gold/40 placeholder:text-zinc-600 focus:ring-2"
              placeholder="Beschreibe die Situation, den Text, das Verhalten oder die Dynamik, die analysiert werden soll..."
            />

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                onClick={analyze}
                disabled={loading || !text.trim()}
                className="rounded-2xl bg-dolp-gold px-6 py-3 font-semibold text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Anomaliesuche läuft…" : "Anomaliesuche starten"}
              </button>
              <p className="text-xs text-zinc-500">v0.1 Mock-Engine · API-Key später anschließbar</p>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="overflow-hidden rounded-3xl border border-dolp-gold/20 bg-white/[0.04] shadow-2xl shadow-black/30">
              <div className="relative h-36 w-full overflow-hidden border-b border-dolp-gold/10 md:h-44">
                <img
                  src="/brand/einstein-resonance-quote.jpg"
                  alt="Zitat: Das ewig Unbegreifliche an der Welt ist ihre Begreiflichkeit. Albert Einstein."
                  className="h-full w-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />
              </div>
              <div className="p-5">
                <div className="mb-2 flex items-center gap-2 text-dolp-amber"><Sparkles className="h-4 w-4" /> Leitmotiv</div>
                <p className="text-sm leading-6 text-zinc-400">
                  Begreiflichkeit als Suchraum: DOLP markiert dort, wo Oberfläche, Resonanz und Konsequenz nicht sauber zusammenpassen.
                </p>
              </div>
            </div>
            <Info icon={<Radar />} title="Pipeline" text="Oberfläche → Resonanz → Widerspruch → Druck → Anomalie → Kontextbewertung" />
            <Info icon={<HeartPulse />} title="Herz-Layer" text="Bewertet menschliche Konsequenzen: Vertrauen, Druck, Reibung, Systemstress." />
            <Info icon={<ShieldAlert />} title="Sicherheitsregel" text="Anomalien sind keine Beweise, sondern strukturierte Aufmerksamkeitssignale." />
          </div>
        </section>

        {report && (
          <section className="mt-8 space-y-6">
            <div className="rounded-[2rem] border border-dolp-gold/30 bg-dolp-gold/10 p-5">
              <div className="text-sm text-zinc-400">DOLP Final Assessment</div>
              <div className="mt-1 text-3xl font-black text-dolp-amber">{report.finalAssessment}</div>
              <div className="mt-2 text-xs text-zinc-400">{report.id} · {new Date(report.timestamp).toLocaleString("de-DE")}</div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <ScoreMeter label="Surface Clarity" value={report.scores.surfaceClarity} />
              <ScoreMeter label="Resonance Coherence" value={report.scores.resonanceCoherence} />
              <ScoreMeter label="Pressure Intensity" value={report.scores.pressureIntensity} />
              <ScoreMeter label="Anomaly Density" value={report.scores.anomalyDensity} />
              <ScoreMeter label="Human Consequence" value={report.scores.humanConsequence} />
              <ScoreMeter label="Verification Need" value={report.scores.verificationNeed} />
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <LayerCard title="1. Surface Scanner">{report.surfaceSummary}</LayerCard>
              <LayerCard title="2. Resonance Engine">{report.resonanceReading}</LayerCard>
              <LayerCard title="3. Contradiction Scanner"><List items={report.contradictions} /></LayerCard>
              <LayerCard title="4. Pressure Mapping"><SignalList items={report.pressureSignals} /></LayerCard>
              <LayerCard title="5. Anomaly Search Layer"><SignalList items={report.anomalySignals} /></LayerCard>
              <LayerCard title="6. Human Consequence Layer"><List items={report.humanConsequences} /></LayerCard>
            </div>

            <LayerCard title="Uncertainty & Countercheck">
              <List items={report.uncertaintyNotes} />
            </LayerCard>
          </section>
        )}
      </div>
      <Footer />
    </main>
  );
}

function Info({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
      <div className="mb-3 text-dolp-amber">{icon}</div>
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-zinc-400">{text}</p>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return <ul className="list-disc space-y-2 pl-5">{items.map((item, i) => <li key={i}>{item}</li>)}</ul>;
}

function SignalList({ items }: { items: { label: string; severity: string; evidence: string }[] }) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="rounded-2xl border border-white/10 bg-black/30 p-3">
          <div className="font-semibold text-dolp-amber">{item.label} · {item.severity}</div>
          <div className="mt-1 text-zinc-300">{item.evidence}</div>
        </div>
      ))}
    </div>
  );
}
