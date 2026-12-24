import { create } from "zustand";
import { set as idbSet, get as idbGet } from "idb-keyval";
import { ExamPayloadQuestion, FormationType } from "@/types/database";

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
  dirtyIds: string[];
  syncStatus: "saved" | "saving" | "offline";
  isSubmitting: boolean;
  fontSize: "sm" | "base" | "lg";
  subtestTimes: { TWK: number; TIU: number; TKP: number };
  questionTimes: Record<string, number>;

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
  tickSubtestTime: (subtest: "TWK" | "TIU" | "TKP") => void;
  tickQuestionTime: (questionId: string) => void;
  syncAnswersToServer: () => Promise<void>;
  setIsSubmitting: (status: boolean) => void;
  resetExam: () => void;
}

let syncTimeout: ReturnType<typeof setTimeout> | null = null;
let retryTimeout: ReturnType<typeof setTimeout> | null = null;
let retryAttempt = 0;

export const useExamStore = create<ExamStore>((set, get) => ({
  sessionId: null,
  packageId: null,
  formation: "UMUM",
  expiresAt: null,
  questions: [],
  currentIndex: 0,
  answers: {},
  dirtyIds: [],
  syncStatus: "saved",
  isSubmitting: false,
  fontSize: "base",
  subtestTimes: { TWK: 0, TIU: 0, TKP: 0 },
  questionTimes: {},

  initExam: async ({
    sessionId,
    packageId,
    formation,
    expiresAt,
    questions,
    initialAnswers = {},
  }) => {
    const cachedAnswers = (await idbGet(`unacpns_answers_${sessionId}`)) || {};
    const cachedTimes = (await idbGet(`unacpns_times_${sessionId}`)) || {
      TWK: 0,
      TIU: 0,
      TKP: 0,
    };
    const mergedAnswers = { ...initialAnswers, ...cachedAnswers };
    retryAttempt = 0;

    set({
      sessionId,
      packageId,
      formation,
      expiresAt,
      questions,
      currentIndex: 0,
      answers: mergedAnswers,
      dirtyIds: [],
      syncStatus: "saved",
      subtestTimes: cachedTimes,
      questionTimes: {},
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
    const nextDirty = state.dirtyIds.includes(questionId)
      ? state.dirtyIds
      : [...state.dirtyIds, questionId];

    set({ answers: newAnswers, dirtyIds: nextDirty, syncStatus: "saving" });

    if (state.sessionId) {
      idbSet(`unacpns_answers_${state.sessionId}`, newAnswers).catch(() => {});
    }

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
    const nextDirty = state.dirtyIds.includes(questionId)
      ? state.dirtyIds
      : [...state.dirtyIds, questionId];

    set({ answers: newAnswers, dirtyIds: nextDirty, syncStatus: "saving" });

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

  tickSubtestTime: (subtest) => {
    const state = get();
    const next = {
      ...state.subtestTimes,
      [subtest]: (state.subtestTimes[subtest] || 0) + 1,
    };
    set({ subtestTimes: next });
    if (state.sessionId && next[subtest] % 10 === 0) {
      idbSet(`unacpns_times_${state.sessionId}`, next).catch(() => {});
    }
  },

  tickQuestionTime: (questionId) => {
    const state = get();
    const next = {
      ...state.questionTimes,
      [questionId]: (state.questionTimes[questionId] || 0) + 1,
    };
    set({ questionTimes: next });
  },

  setIsSubmitting: (status) => set({ isSubmitting: status }),

  syncAnswersToServer: async () => {
    const state = get();
    if (!state.sessionId) return;

    // Untuk sesi demo/lokal, IndexedDB adalah sumber penyimpanan utama
    if (state.sessionId.startsWith("demo-session-")) {
      set({ dirtyIds: [], syncStatus: "saved" });
      return;
    }

    const idsToSync =
      state.dirtyIds.length > 0
        ? state.dirtyIds.slice(0, 10)
        : Object.keys(state.answers).slice(0, 10);

    if (idsToSync.length === 0) {
      set({ syncStatus: "saved" });
      return;
    }

    try {
      const payload = idsToSync
        .filter((qId) => state.answers[qId])
        .map((qId) => {
          const ans = state.answers[qId];
          return {
            question_id: qId,
            selected_option_id: ans.selectedOptionId,
            is_doubtful: ans.isDoubtful,
            client_seq: ans.clientSeq,
          };
        });

      const res = await fetch("/api/exam/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: state.sessionId,
          answers: payload,
        }),
      });

      if (res.ok) {
        retryAttempt = 0;
        const remaining = get().dirtyIds.filter((id) => !idsToSync.includes(id));
        set({
          dirtyIds: remaining,
          syncStatus: remaining.length > 0 ? "saving" : "saved",
        });
        // Jika masih ada sisa batch (> 10), lanjutkan kirim batch berikutnya
        if (remaining.length > 0) {
          setTimeout(() => get().syncAnswersToServer(), 250);
        }
      } else {
        throw new Error(`Sync HTTP ${res.status}`);
      }
    } catch {
      set({ syncStatus: "offline" });
      // Exponential backoff retry (1s -> 2s -> 4s -> 8s -> max 16s)
      const delay = Math.min(16000, 1000 * Math.pow(2, retryAttempt));
      retryAttempt = Math.min(retryAttempt + 1, 5);
      if (retryTimeout) clearTimeout(retryTimeout);
      retryTimeout = setTimeout(() => {
        if (typeof navigator === "undefined" || navigator.onLine) {
          get().syncAnswersToServer();
        }
      }, delay);
    }
  },

  resetExam: () => {
    if (syncTimeout) clearTimeout(syncTimeout);
    if (retryTimeout) clearTimeout(retryTimeout);
    retryAttempt = 0;
    set({
      sessionId: null,
      packageId: null,
      expiresAt: null,
      questions: [],
      currentIndex: 0,
      answers: {},
      dirtyIds: [],
      syncStatus: "saved",
      isSubmitting: false,
      subtestTimes: { TWK: 0, TIU: 0, TKP: 0 },
      questionTimes: {},
    });
  },
}));
