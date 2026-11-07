import { SubtestType } from "./database";

export interface VisualElement {
  type: "poly" | "circle" | "dot" | "line" | "arc" | "arrow" | "group";
  n?: number;
  r?: number;
  cx?: number;
  cy?: number;
  rot?: number;
  fill?: string;
  stroke?: string;
  pos?: "TL" | "TR" | "BR" | "BL" | "C";
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  flipH?: boolean;
  flipV?: boolean;
  marker?: { vertex: number; r?: number; fill?: string };
  markers?: { vertex: number; r?: number; fill?: string }[];
  children?: VisualElement[];
}

export interface VisualPanel {
  id?: string;
  key?: string;
  elements: VisualElement[];
}

export interface VisualSpec {
  engine: "svg_inline" | "net_cube" | "matrix_3x3";
  version: number | string;
  viewBox?: [number, number, number, number];
  prompt_panels?: VisualPanel[];
  option_panels?: VisualPanel[];
  alt_text?: string;
  net?: {
    layout: (string | null)[][];
    faces: Record<string, string>;
  };
}

export interface InteractiveBlock {
  block_id: string;
  type:
    | "timeline_builder"
    | "match_pairs"
    | "flashcard_swipe"
    | "cluster_map"
    | "hierarki_tangga"
    | "branching_scenario"
    | "swipe_baku"
    | "kalimat_surgeon"
    | "venn_lab"
    | "truth_tracker"
    | "seat_planner"
    | "matrix_eliminator"
    | "hitung_kilat"
    | "deret_detective"
    | "xy_tester"
    | "figural_lab"
    | "odd_one_out"
    | "serial_stepper"
    | "trap_hunter";
  title: string;
  description?: string;
  data: any;
  xp?: number;
}

export interface OldVsNewComparison {
  topic_name: string;
  subtest: SubtestType;
  badge: "pola_terbaru" | "fr_terkini" | "regulasi";
  old_pattern: {
    label: string;
    description: string;
    sample_question: string;
    characteristics: string[];
  };
  new_pattern: {
    label: string;
    description: string;
    sample_question: string;
    characteristics: string[];
    tips: string;
  };
  evidence_source: string;
  last_verified: string;
}

export interface CurriculumSubtopic {
  sub_id: string;
  module_id: string;
  title: string;
  badge?: "fondasi" | "pola_terbaru" | "pengayaan" | "materi_lama";
  validated_on?: string;
  summary: string;
  key_points: string[];
  mnemonic?: string;
  trap: string;
  quick_tip: string;
  interactive_block?: InteractiveBlock;
  pancing_question: {
    stem: string;
    options: { key: string; text: string; score?: number; why?: string }[];
    answer: string;
    teaser_explanation: string;
    visual?: VisualSpec;
  };
  quiz_questions: {
    id: string;
    difficulty: "mudah" | "sedang" | "hots";
    stem: string;
    options: { key: string; text: string; score?: number; why?: string }[];
    answer: string;
    explanation: string;
    shortcut?: string;
    visual?: VisualSpec;
  }[];
}

export interface CurriculumModule {
  id: string;
  module_code: string; // M01 - M22 or L01 - L08
  subtest: SubtestType | "VIP" | "LEGACY";
  title: string;
  official_syllabus_ref: string;
  tags: string[];
  estimated_minutes: number;
  is_free: boolean;
  is_legacy?: boolean;
  question_count: number;
  subtopics: CurriculumSubtopic[];
}
