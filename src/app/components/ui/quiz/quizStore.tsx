"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type QuizAnswers = {
  goal?: "Whiter Teeth" | "Straighter Smile" | "Fixing Gaps" | "Missing Teeth";
  sensitivity?: "Low" | "Medium" | "High";
  timeline?: "ASAP" | "2-4 Weeks" | "Flexible";
};

type QuizCtx = {
  answers: QuizAnswers;
  setAnswer: <K extends keyof QuizAnswers>(key: K, value: QuizAnswers[K]) => void;
  reset: () => void;
};

const QuizContext = createContext<QuizCtx | null>(null);
const STORAGE_KEY = "dental_quiz_answers_v1";

export function QuizProvider({ children }: { children: React.ReactNode }) {
  const [answers, setAnswers] = useState<QuizAnswers>({});

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try { setAnswers(JSON.parse(raw)); } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
  }, [answers]);

  const value = useMemo<QuizCtx>(() => ({
    answers,
    setAnswer: (key, value) => setAnswers((p) => ({ ...p, [key]: value })),
    reset: () => setAnswers({}),
  }), [answers]);

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error("useQuiz must be used within QuizProvider");
  return ctx;
}