"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "../../components/ui/Container";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { CheckCircle2, Tag, Loader2, Calendar, Clock } from "lucide-react";
import { useQuiz } from "../../components/ui/quiz/quizStore";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
];

function getNextDays(count: number): string[] {
  const days: string[] = [];
  const today = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d.toISOString().split("T")[0]);
  }
  return days;
}

function formatDate(iso: string) {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export default function Result() {
  const router = useRouter();
  const { answers, reset } = useQuiz();
  const [status, setStatus] = useState<"form" | "loading" | "success" | "error">("form");
  const [errorMsg, setErrorMsg] = useState("");
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const PLAN_IMAGE =
  "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80";

const planTitle =
    answers.goal === "Whiter Teeth"
      ? "Professional Whitening"
      : answers.goal === "Straighter Smile"
      ? "Clear Aligners Plan"
      : answers.goal === "Fixing Gaps"
      ? "Bonding & Veneers"
      : "Implants Consultation";

  const availableDates = getNextDays(14);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          email,
          phone: phone || undefined,
          date: selectedDate,
          time: selectedTime,
          goal: answers.goal,
          sensitivity: answers.sensitivity,
          timeline: answers.timeline,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Failed to book. Please try again.");
    }
  };

  const canBook = firstName && email && selectedDate && selectedTime;

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white"
      >
        <section className="py-20">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mx-auto max-w-2xl text-center"
            >
              <div className="inline-flex items-center justify-center rounded-full bg-emerald-100 p-4">
                <CheckCircle2 className="h-12 w-12 text-emerald-600" />
              </div>
              <h1 className="mt-6 text-4xl font-extrabold text-slate-900">
                You&apos;re All Set!
              </h1>
              <p className="mt-4 text-slate-600">
                We&apos;ve received your booking and will send a confirmation to your email shortly.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Button onClick={() => router.push("/")}>Back to Home</Button>
                <Button variant="secondary" onClick={() => { reset(); router.push("/quiz/step-1"); }}>
                  Book Another
                </Button>
              </div>
            </motion.div>
          </Container>
        </section>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-white"
    >
      <section className="py-14">
        <Container>
          <div className="mx-auto max-w-5xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mx-auto inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-100"
            >
              <CheckCircle2 className="h-4 w-4" /> Success! Analysis Complete
            </motion.div>

            <h1 className="mt-8 text-5xl font-extrabold tracking-tight text-slate-900">
              We&apos;ve Found Your <span className="text-sky-500">Perfect Plan!</span>
            </h1>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-slate-600">
              Based on your answers, here is your recommendation. Book your consultation below.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="overflow-hidden">
                <Image
                  src={PLAN_IMAGE}
                  alt={`${planTitle} - dental treatment`}
                  width={600}
                  height={338}
                  className="aspect-[16/9] w-full object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="p-7">
                  <div className="text-xs font-extrabold tracking-widest text-slate-500">
                    TOP RECOMMENDATION
                  </div>
                  <div className="mt-2 text-2xl font-extrabold text-slate-900">{planTitle}</div>

                  <div className="mt-4 text-sm text-slate-600">
                    <div>Goal: <b>{answers.goal ?? "-"}</b></div>
                    <div>Sensitivity: <b>{answers.sensitivity ?? "-"}</b></div>
                    <div>Timeline: <b>{answers.timeline ?? "-"}</b></div>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <Button variant="secondary" onClick={() => router.push("/quiz/step-1")}>
                      Edit Answers
                    </Button>
                    <Button
                      onClick={() => {
                        reset();
                        router.push("/quiz/step-1");
                      }}
                    >
                      Start Over
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-4 py-2 text-xs font-semibold text-sky-700 ring-1 ring-sky-100">
                  <Tag className="h-4 w-4" /> Book Consultation + $50 Voucher
                </div>

                <h2 className="mt-4 text-2xl font-extrabold text-slate-900">
                  Choose Date & Time
                </h2>

                <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-slate-700">First Name *</label>
                    <input
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-sky-400"
                      placeholder="e.g. Sarah"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-700">Email *</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-sky-400"
                      placeholder="sarah@example.com"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-700">Phone (optional)</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-sky-400"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                      <Calendar className="h-4 w-4" /> Preferred Date *
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {availableDates.map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setSelectedDate(d)}
                          className={`rounded-lg px-3 py-2 text-xs font-medium transition
                            ${selectedDate === d
                              ? "bg-sky-500 text-white"
                              : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                        >
                          {formatDate(d)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                      <Clock className="h-4 w-4" /> Preferred Time *
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {TIME_SLOTS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setSelectedTime(t)}
                          className={`rounded-lg px-3 py-2 text-xs font-medium transition
                            ${selectedTime === t
                              ? "bg-sky-500 text-white"
                              : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {status === "error" && (
                    <p className="text-sm text-red-600">{errorMsg}</p>
                  )}

                  <Button
                    type="submit"
                    className="w-full justify-center py-3"
                    disabled={!canBook || status === "loading"}
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Booking...
                      </>
                    ) : (
                      "Confirm Booking →"
                    )}
                  </Button>

                  <div className="text-center text-xs text-slate-500">
                    🔒 Your information is secure. We&apos;ll confirm via email.
                  </div>
                </form>
              </Card>
            </motion.div>
          </div>
        </Container>
      </section>
    </motion.div>
  );
}
