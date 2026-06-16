"use client";

import Container from "../../components/ui/Container";
import { Button } from "../../components/ui/Button";
import { useQuiz } from "../../components/ui/quiz/quizStore";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const options = [
  { title: "ASAP", desc: "As soon as possible" },
  { title: "2-4 Weeks", desc: "Soon, but not urgent" },
  { title: "Flexible", desc: "Anytime that works" },
] as const;

export default function Step3() {
  const router = useRouter();
  const { answers, setAnswer } = useQuiz();

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      className="py-12"
    >
      <Container>
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <div>STEP 3 OF 3</div>
            <div className="text-sky-600">100% Completed</div>
          </div>
          <div className="mt-3 h-2 w-full rounded-full bg-slate-200">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="h-2 rounded-full bg-sky-500"
            />
          </div>

          <h1 className="mt-10 text-center text-4xl font-extrabold text-slate-900">
            What&apos;s your ideal timeline?
          </h1>
          <p className="mt-3 text-center text-sm text-slate-600">
            We&apos;ll tailor your plan based on how quickly you want results.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <AnimatePresence mode="wait">
              {options.map((o, i) => {
                const active = answers.timeline === o.title;
                return (
                  <motion.button
                    key={o.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setAnswer("timeline", o.title)}
                    className={`rounded-2xl bg-white p-7 text-left shadow-[0_18px_50px_rgba(15,23,42,0.08)] ring-1 transition
                    ${active ? "ring-sky-300" : "ring-slate-100 hover:ring-slate-200"}`}
                  >
                    <div className="text-lg font-extrabold text-slate-900">{o.title}</div>
                    <div className="mt-2 text-sm text-slate-500">{o.desc}</div>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-between">
            <Button variant="secondary" onClick={() => router.push("/quiz/step-2")}>
              ← Back
            </Button>
            <Button onClick={() => router.push("/quiz/result")} disabled={!answers.timeline}>
              See Result →
            </Button>
          </div>
        </div>
      </Container>
    </motion.section>
  );
}
