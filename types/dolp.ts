export type FinalAssessment = "WATCH" | "LOW ANOMALY" | "MEDIUM ANOMALY" | "HIGH ANOMALY" | "CRITICAL PRESSURE" | "NO CLEAR SIGNAL";
export type Severity = "weak" | "medium" | "strong";

export type ScoreSet = {
  surfaceClarity: number;
  resonanceCoherence: number;
  pressureIntensity: number;
  anomalyDensity: number;
  humanConsequence: number;
  verificationNeed: number;
};

export type DolpReport = {
  id: string;
  timestamp: string;
  inputType: string;
  rawInput: string;
  surfaceSummary: string;
  resonanceReading: string;
  contradictions: string[];
  pressureSignals: { label: string; severity: Severity; evidence: string }[];
  anomalySignals: { label: string; severity: Severity; evidence: string }[];
  humanConsequences: string[];
  uncertaintyNotes: string[];
  finalAssessment: FinalAssessment;
  scores: ScoreSet;
};
