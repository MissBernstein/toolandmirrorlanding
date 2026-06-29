export type Archetype = "Tool" | "Mirror" | "Companion" | "Oracle";

export interface AnalysisResult {
  archetype: Archetype;
  percentageBreakdown: Record<Archetype, number>;
  psychologicalInsight: string;
  shamanicWarning: string;
  somaticPractice: string;
  journalPrompt: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  text: string;
  result: AnalysisResult;
}

export interface PreOrderSubmission {
  name: string;
  email: string;
  role: string;
  timestamp: string;
}
