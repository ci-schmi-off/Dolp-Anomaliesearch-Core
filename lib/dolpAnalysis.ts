import { DolpReport, Severity, FinalAssessment } from "@/types/dolp";

const pressureWords = ["sofort", "frist", "dringend", "muss", "pflicht", "letzte chance", "konsequenz", "drohung", "kündigung", "sperre", "eskalation"];
const authorityWords = ["behörde", "amt", "gericht", "experte", "offiziell", "vorschrift", "bescheid", "institution", "system"];
const contradictionWords = ["aber", "trotzdem", "widerspruch", "unklar", "gleichzeitig", "obwohl", "passt nicht", "fehlt", "nicht deckungsgleich"];
const artificialWords = ["inszeniert", "künstlich", "narrativ", "framing", "manipulativ", "gesteuert", "zu glatt", "fake", "druck"];
const humanWords = ["vertrauen", "angst", "stress", "mensch", "familie", "kind", "existenz", "psychologisch", "emotional", "belastung"];

function countHits(text: string, words: string[]) {
  const t = text.toLowerCase();
  return words.reduce((n, w) => n + (t.includes(w) ? 1 : 0), 0);
}

function clamp(n: number) { return Math.max(0, Math.min(100, Math.round(n))); }
function severity(score: number): Severity { return score > 65 ? "strong" : score > 35 ? "medium" : "weak"; }

export function generateDolpMockReport(rawInput: string, inputType = "text"): DolpReport {
  const id = crypto.randomUUID();
  const timestamp = new Date().toISOString();
  const pressure = countHits(rawInput, pressureWords);
  const authority = countHits(rawInput, authorityWords);
  const contradictions = countHits(rawInput, contradictionWords);
  const artificial = countHits(rawInput, artificialWords);
  const human = countHits(rawInput, humanWords);

  const pressureScore = clamp(pressure * 16 + authority * 7 + artificial * 10);
  const anomalyScore = clamp(contradictions * 18 + artificial * 14 + pressure * 5);
  const humanScore = clamp(human * 18 + pressure * 6 + authority * 5);
  const surfaceScore = clamp(72 - contradictions * 8 + authority * 4);
  const resonanceScore = clamp(78 - anomalyScore * 0.42 + human * 3);
  const verificationNeed = clamp(35 + anomalyScore * 0.45 + pressureScore * 0.25);

  let finalAssessment: FinalAssessment = "NO CLEAR SIGNAL";
  if (pressureScore > 78) finalAssessment = "CRITICAL PRESSURE";
  else if (anomalyScore > 72) finalAssessment = "HIGH ANOMALY";
  else if (anomalyScore > 42 || pressureScore > 45) finalAssessment = "MEDIUM ANOMALY";
  else if (anomalyScore > 18 || pressureScore > 20) finalAssessment = "LOW ANOMALY";
  else finalAssessment = "WATCH";

  const pressureSeverity = severity(pressureScore);
  const anomalySeverity = severity(anomalyScore);

  return {
    id,
    timestamp,
    inputType,
    rawInput: rawInput.slice(0, 1200),
    surfaceSummary: authority > 0
      ? "Die Oberfläche wirkt strukturiert und institutionell gerahmt. Der sichtbare Fokus liegt auf Ordnung, Zuständigkeit oder offizieller Deutung."
      : "Die Oberfläche zeigt eine offene Situation mit noch nicht eindeutigem Deutungsrahmen.",
    resonanceReading: resonanceScore < 50
      ? "Die Resonanz wirkt gebrochen: Sprache, Druck oder Folgewirkung laufen nicht sauber zusammen. Das ist ein Aufmerksamkeitssignal, kein Beweis."
      : "Die Resonanz ist überwiegend stabil, enthält aber einzelne Punkte, die weiter gegengeprüft werden sollten.",
    contradictions: contradictions > 0
      ? ["Es gibt Hinweise auf Widerspruchs- oder Lückenstellen zwischen Aussage, Wirkung und Kontext.", "Mindestens ein sprachlicher Marker deutet auf nicht vollständig aufgelöste Logik hin."]
      : ["Keine harte Widerspruchsstruktur im Mock-Scan erkannt. Gegenprüfung bleibt empfohlen."],
    pressureSignals: pressureScore > 0
      ? [{ label: "Druck-/Framing-Marker", severity: pressureSeverity, evidence: "Der Text enthält Marker für Dringlichkeit, Autorität, Konsequenz oder psychologischen Druck." }]
      : [{ label: "Niedriger Druck", severity: "weak", evidence: "Keine deutliche Druckverdichtung im Mock-Scan erkannt." }],
    anomalySignals: anomalyScore > 0
      ? [{ label: "Surface/Depth-Mismatch", severity: anomalySeverity, evidence: "Widerspruchs-, Druck- oder Künstlichkeitsmarker erzeugen eine mögliche Resonanzabweichung." }]
      : [{ label: "Keine klare Anomalie", severity: "weak", evidence: "Der Mock-Scan erkennt aktuell nur schwache Aufmerksamkeitssignale." }],
    humanConsequences: humanScore > 40
      ? ["Möglicher Vertrauensverlust oder psychologische Reibung bei betroffenen Menschen.", "Die menschliche Konsequenzebene sollte aktiv mitbewertet werden, statt nur die Oberfläche zu prüfen."]
      : ["Menschliche Folgewirkungen sind im Text nicht dominant, sollten aber bei realen Entscheidungen nicht ausgeblendet werden."],
    uncertaintyNotes: [
      "Anomalien sind keine Beweise, sondern strukturierte Aufmerksamkeitssignale.",
      "Diese v0.1 nutzt eine lokale Mock-Engine. Echte LLM-/Datenprüfung kann später angeschlossen werden.",
      "Alternative Erklärungen müssen bewusst gegengeprüft werden."
    ],
    finalAssessment,
    scores: {
      surfaceClarity: surfaceScore,
      resonanceCoherence: resonanceScore,
      pressureIntensity: pressureScore,
      anomalyDensity: anomalyScore,
      humanConsequence: humanScore,
      verificationNeed
    }
  };
}
