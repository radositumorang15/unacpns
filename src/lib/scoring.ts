import { FormationType } from "@/types/database";

export interface PassingGradeRule {
  formation: FormationType;
  label: string;
  minTwk: number | null;
  minTiu: number | null;
  minTkp: number | null;
  minTotal: number | null;
  durationMinutes: number;
}

// Acuan resmi KepmenPAN-RB No. 674 Tahun 2026 (fallback bila DB passing_grade_rules tidak tersedia)
export const PASSING_GRADE_RULES: Record<FormationType, PassingGradeRule> = {
  UMUM: {
    formation: "UMUM",
    label: "Umum & Penjaga Tahanan",
    minTwk: 65,
    minTiu: 80,
    minTkp: 166,
    minTotal: null,
    durationMinutes: 100,
  },
  CUMLAUDE: {
    formation: "CUMLAUDE",
    label: "Lulusan Terbaik (Cumlaude) & Diaspora",
    minTwk: null,
    minTiu: 85,
    minTkp: null,
    minTotal: 311,
    durationMinutes: 100,
  },
  DISABILITAS: {
    formation: "DISABILITAS",
    label: "Penyandang Disabilitas",
    minTwk: null,
    minTiu: 60,
    minTkp: null,
    minTotal: 286,
    durationMinutes: 130,
  },
  PAPUA: {
    formation: "PAPUA",
    label: "Putra/Putri Papua",
    minTwk: null,
    minTiu: 60,
    minTkp: null,
    minTotal: 286,
    durationMinutes: 100,
  },
};

export function normalizeFormation(input?: string | null): FormationType {
  const upper = (input || "UMUM").toUpperCase();
  if (upper === "CUMLAUDE" || upper === "DISABILITAS" || upper === "PAPUA") {
    return upper;
  }
  return "UMUM";
}

export function getPassingGradeRule(formation?: string | null): PassingGradeRule {
  return PASSING_GRADE_RULES[normalizeFormation(formation)];
}

export function getFormationDurationMinutes(formation?: string | null): number {
  return getPassingGradeRule(formation).durationMinutes;
}

export function evaluatePassingGrade(
  formation: string | null | undefined,
  scoreTwk: number,
  scoreTiu: number,
  scoreTkp: number,
  customRule?: Partial<PassingGradeRule>
): { isPassed: boolean; totalScore: number; rule: PassingGradeRule } {
  const base = getPassingGradeRule(formation);
  const rule: PassingGradeRule = { ...base, ...customRule };
  const totalScore = scoreTwk + scoreTiu + scoreTkp;

  const twkOk = rule.minTwk == null || scoreTwk >= rule.minTwk;
  const tiuOk = rule.minTiu == null || scoreTiu >= rule.minTiu;
  const tkpOk = rule.minTkp == null || scoreTkp >= rule.minTkp;
  const totalOk = rule.minTotal == null || totalScore >= rule.minTotal;

  return {
    isPassed: twkOk && tiuOk && tkpOk && totalOk,
    totalScore,
    rule,
  };
}

export interface LeaderboardComparable {
  is_passed: boolean;
  total_score: number;
  score_tkp: number;
  score_tiu: number;
  score_twk: number;
}

/**
 * Tie-breaker resmi BKN (PRD Bagian 4):
 * status lulus -> total -> TKP -> TIU -> TWK (semuanya menurun)
 */
export function compareLeaderboardEntries(
  a: LeaderboardComparable,
  b: LeaderboardComparable
): number {
  if (a.is_passed !== b.is_passed) return a.is_passed ? -1 : 1;
  if (a.total_score !== b.total_score) return b.total_score - a.total_score;
  if (a.score_tkp !== b.score_tkp) return b.score_tkp - a.score_tkp;
  if (a.score_tiu !== b.score_tiu) return b.score_tiu - a.score_tiu;
  return b.score_twk - a.score_twk;
}
