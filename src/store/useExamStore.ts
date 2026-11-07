import { create } from "zustand";
import { set as idbSet, get as idbGet } from "idb-keyval";
import { ExamPayloadQuestion, FormationType, SubtestType } from "@/types/database";

export interface AnswerState {
  selectedOptionId: string | null;
  isDoubtful: boolean;
  clientSeq: number;
}

interface ExamStore {
  sessionId: string | null;
  packageId: string | null;
  formation: FormationType;
  expiresAt: string | null;
  questions: ExamPayloadQuestion[];
  currentIndex: number;
  answers: Record<string, AnswerState>;
  syncStatus: "saved" | "saving" | "offline";
  isSubmitting: boolean;
  fontSize: "sm" | "base" | "lg";

  // Actions
  initExam: (payload: {
    sessionId: string;
    packageId?: string;
    formation: FormationType;
    expiresAt: string;
    questions: ExamPayloadQuestion[];
    initialAnswers?: Record<string, AnswerState>;
  }) => Promise<void>;

  selectOption: (questionId: string, optionId: string) => void;
  toggleDoubtful: (questionId: string) => void;
  goToQuestion: (index: number) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  setFontSize: (size: "sm" | "base" | "lg") => void;
  syncAnswersToServer: () => Promise<void>;
  setIsSubmitting: (status: boolean) => void;
  resetExam: () => void;
}

let syncTimeout: NodeJS.Timeout | null = null;

export const useExamStore = create<ExamStore>((set, get) => ({
  sessionId: null,
  packageId: null,
  formation: "UMUM",
  expiresAt: null,
  questions: [],
  currentIndex: 0,
  answers: {},
  syncStatus: "saved",
  isSubmitting: false,
  fontSize: "base",

  initExam: async ({
    sessionId,
    packageId,
    formation,
    expiresAt,
    questions,
    initialAnswers = {},
  }) => {
    // Check if there is cached state in IndexedDB
    const cachedAnswers = (await idbGet(`unacpns_answers_${sessionId}`)) || {};
    const mergedAnswers = { ...initialAnswers, ...cachedAnswers };

    set({
      sessionId,
      packageId,
      formation,
      expiresAt,
      questions,
      currentIndex: 0,
      answers: mergedAnswers,
      syncStatus: "saved",
    });
  },

  selectOption: (questionId, optionId) => {
    const state = get();
    const current = state.answers[questionId] || {
      selectedOptionId: null,
      isDoubtful: false,
      clientSeq: 0,
    };

    const newOptionId = current.selectedOptionId === optionId ? null : optionId;
    const updated = {
      ...current,
      selectedOptionId: newOptionId,
      clientSeq: Date.now(),
    };

    const newAnswers = { ...state.answers, [questionId]: updated };
    set({ answers: newAnswers, syncStatus: "saving" });

    // Save to IndexedDB immediately for crash resistance
    if (state.sessionId) {
      idbSet(`unacpns_answers_${state.sessionId}`, newAnswers).catch(() => {});
    }

    // Debounce server sync
    if (syncTimeout) clearTimeout(syncTimeout);
    syncTimeout = setTimeout(() => {
      get().syncAnswersToServer();
    }, 800);
  },

  toggleDoubtful: (questionId) => {
    const state = get();
    const current = state.answers[questionId] || {
      selectedOptionId: null,
      isDoubtful: false,
      clientSeq: 0,
    };

    const updated = {
      ...current,
      isDoubtful: !current.isDoubtful,
      clientSeq: Date.now(),
    };

    const newAnswers = { ...state.answers, [questionId]: updated };
    set({ answers: newAnswers, syncStatus: "saving" });

    if (state.sessionId) {
      idbSet(`unacpns_answers_${state.sessionId}`, newAnswers).catch(() => {});
    }

    if (syncTimeout) clearTimeout(syncTimeout);
    syncTimeout = setTimeout(() => {
      get().syncAnswersToServer();
    }, 800);
  },

  goToQuestion: (index) => {
    const { questions } = get();
    if (index >= 0 && index < questions.length) {
      set({ currentIndex: index });
    }
  },

  nextQuestion: () => {
    const { currentIndex, questions } = get();
    if (currentIndex < questions.length - 1) {
      set({ currentIndex: currentIndex + 1 });
    }
  },

  prevQuestion: () => {
    const { currentIndex } = get();
    if (currentIndex > 0) {
      set({ currentIndex: currentIndex - 1 });
    }
  },

  setFontSize: (size) => set({ fontSize: size }),

  setIsSubmitting: (status) => set({ isSubmitting: status }),

  syncAnswersToServer: async () => {
    const state = get();
    if (!state.sessionId) return;

    try {
      const payload = Object.entries(state.answers).map(([qId, ans]) => ({
        question_id: qId,
        selected_option_id: ans.selectedOptionId,
        is_doubtful: ans.isDoubtful,
        client_seq: ans.clientSeq,
      }));

      const res = await fetch("/api/exam/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: state.sessionId,
          answers: payload,
        }),
      });

      if (res.ok) {
        set({ syncStatus: "saved" });
      } else {
        set({ syncStatus: "offline" });
      }
    } catch {
      set({ syncStatus: "offline" });
    }
  },

  resetExam: () => {
    set({
      sessionId: null,
      packageId: null,
      expiresAt: null,
      questions: [],
      currentIndex: 0,
      answers: {},
      syncStatus: "saved",
      isSubmitting: false,
    });
  },
}));

