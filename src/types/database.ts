export type SubtestType = 'TWK' | 'TIU' | 'TKP';
export type FormationType = 'UMUM' | 'CUMLAUDE' | 'DISABILITAS' | 'PAPUA';
export type AppRole = 'user' | 'editor' | 'reviewer' | 'admin';
export type ContentStatus = 'draft' | 'review' | 'published' | 'archived';

export interface Profile {
  id: string;
  full_name: string;
  role: AppRole;
  target_formation: FormationType;
  target_instansi?: string | null;
  target_score?: number | null;
  exam_date?: string | null;
  plan: 'free' | 'pro';
  pro_until?: string | null;
  created_at: string;
}

export interface PassingGradeRule {
  formation: FormationType;
  min_twk: number | null;
  min_tiu: number | null;
  min_tkp: number | null;
  min_total: number | null;
  duration_minutes: number;
}

export interface Topic {
  id: number;
  subtest: SubtestType;
  name: string;
  slug: string;
  sort_order: number;
}

export interface QuestionOption {
  id: string;
  question_id: string;
  label: 'A' | 'B' | 'C' | 'D' | 'E';
  body_md: string;
  image_url?: string | null;
}

export interface ExamPayloadOption {
  id: string;
  label: 'A' | 'B' | 'C' | 'D' | 'E';
  body_md: string;
  image_url?: string | null;
}

export interface ExamPayloadQuestion {
  id: string;
  number: number;
  subtest: SubtestType;
  topic_name?: string;
  body_md: string;
  image_url?: string | null;
  options: ExamPayloadOption[];
}

export interface TryoutPackage {
  id: string;
  title: string;
  description?: string | null;
  is_premium: boolean;
  status: ContentStatus;
  release_at?: string | null;
  shuffle_options: boolean;
  total_questions?: number;
  duration_minutes?: number;
}

export interface TryoutSession {
  id: string;
  user_id: string;
  package_id: string;
  formation_used: FormationType;
  attempt_no: number;
  started_at: string;
  expires_at: string;
  finished_at?: string | null;
  status: 'ONGOING' | 'COMPLETED';
  score_twk?: number | null;
  score_tiu?: number | null;
  score_tkp?: number | null;
  total_score?: number | null;
  is_passed?: boolean | null;
}

export interface TryoutAnswer {
  session_id: string;
  question_id: string;
  selected_option_id: string | null;
  is_doubtful: boolean;
  client_seq: number;
  updated_at: string;
}

export interface ExamReviewItem {
  question_id: string;
  number: number;
  subtest: SubtestType;
  topic_name: string;
  body_md: string;
  image_url?: string | null;
  options: {
    id: string;
    label: 'A' | 'B' | 'C' | 'D' | 'E';
    body_md: string;
    image_url?: string | null;
    score_weight: number; // 0 or 5 for TWK/TIU; 1-5 for TKP
  }[];
  selected_option_id?: string | null;
  is_doubtful?: boolean;
  is_correct?: boolean;
  user_score: number;
  explanation_md?: string;
  shortcut_md?: string;
}

export interface TopicAccuracy {
  topic_id: number;
  topic_name: string;
  subtest: SubtestType;
  total_questions: number;
  correct_questions: number;
  accuracy_percent: number;
}

