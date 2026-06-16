"use client";

import Container from "../../components/ui/Container";
import { Button } from "../../components/ui/Button";
import { Sparkles, Plus, Minus, Shield } from "lucide-react";
import { useRouter } from "next/navigation";
import { useQuiz } from "../../components/ui/quiz/quizStore";
import { motion } from "framer-motion";

type Choice = "Whiter Teeth" | "Straighter Smile" | "Fixing Gaps" | "Missing Teeth";

function Option({
  title,
  subtitle,
  icon,
  active,
  onClick,
}: {
  title: Choice;
  subtitle: string;
  icon: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`w-full rounded-2xl bg-white p-7 text-left shadow-[0_18px_50px_rgba(15,23,42,0.08)] ring-1 transition
      ${active ? "ring-sky-300" : "ring-slate-100 hover:ring-slate-200"}`}
    >
      <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-sky-50 ring-1 ring-sky-100">
        {icon}
      </div>
      <div className="text-lg font-extrabold text-slate-900">{title}</div>
      <div className="mt-1 text-sm text-slate-500">{subtitle}</div>
    </motion.button>
  );
}

export default function Step1() {
  const router = useRouter();
  const { answers, setAnswer } = useQuiz();

  const choice = answers.goal;

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="py-12"
    >
      <Container>
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <div>STEP 1 OF 3</div>
            <div className="text-sky-600">33% Completed</div>
          </div>
          <div className="mt-3 h-2 w-full rounded-full bg-slate-200">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "33%" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="h-2 rounded-full bg-sky-500"
            />
          </div>

          <h1 className="mt-10 text-center text-4xl font-extrabold text-slate-900">
            What is your primary smile goal?
          </h1>
          <p className="mt-3 text-center text-sm text-slate-600">
            Select the option that best describes what you want.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Option
              title="Whiter Teeth"
              subtitle="Brighten your smile"
              icon={<Sparkles className="h-6 w-6 text-sky-600" />}
              active={choice === "Whiter Teeth"}
              onClick={() => setAnswer("goal", "Whiter Teeth")}
            />
            <Option
              title="Straighter Smile"
              subtitle="Align crooked teeth"
              icon={<Plus className="h-6 w-6 text-sky-600" />}
              active={choice === "Straighter Smile"}
              onClick={() => setAnswer("goal", "Straighter Smile")}
            />
            <Option
              title="Fixing Gaps"
              subtitle="Close spacing"
              icon={<Minus className="h-6 w-6 text-sky-600" />}
              active={choice === "Fixing Gaps"}
              onClick={() => setAnswer("goal", "Fixing Gaps")}
            />
            <Option
              title="Missing Teeth"
              subtitle="Implants & bridges"
              icon={<Shield className="h-6 w-6 text-sky-600" />}
              active={choice === "Missing Teeth"}
              onClick={() => setAnswer("goal", "Missing Teeth")}
            />
          </div>

          <div className="mt-10 flex justify-end">
            <Button
              className="px-10"
              onClick={() => router.push("/quiz/step-2")}
              disabled={!choice}
            >
              Next Step →
            </Button>
          </div>
        </div>
      </Container>
    </motion.section>
  );
}