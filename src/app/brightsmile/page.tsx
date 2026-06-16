"use client";

import DentalNavbar from "../components/ui/dental/DentalNavbar";
import DentalFooter from "../components/ui/dental/DentalFooter";
import Container from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Sparkles, CircleDot, Rows2 } from "lucide-react";
import { motion } from "framer-motion";

const SERVICES = [
  {
    title: "Teeth Whitening",
    icon: Sparkles,
    iconClass: "bg-sky-50 ring-sky-100 text-sky-600",
  },
  {
    title: "Dental Implants",
    icon: CircleDot,
    iconClass: "bg-indigo-50 ring-indigo-100 text-indigo-600",
  },
  {
    title: "Braces & Aligners",
    icon: Rows2,
    iconClass: "bg-amber-50 ring-amber-100 text-amber-600",
  },
];

export default function BrightSmile() {
  return (
    <div className="min-h-screen bg-white">
      <DentalNavbar />
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-slate-50/60 py-16"
      >
        <Container className="text-center">
          <h1 className="text-4xl font-extrabold text-slate-900">
            Comprehensive Dental Care for the Whole Family
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-600">
            From routine checkups to smile makeovers — gentle, expert care in a modern environment.
          </p>
          <div className="mt-8">
            <Button href="/quiz/step-1">Book Consultation</Button>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.12 }}
              >
                <Card className="p-7 text-left">
                  <div
                    className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ring-1 ${s.iconClass}`}
                  >
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div className="text-base font-bold">{s.title}</div>
                  <p className="mt-2 text-sm text-slate-600">
                    Premium treatment tailored to bring out your best smile.
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </motion.section>
      <DentalFooter />
    </div>
  );
}