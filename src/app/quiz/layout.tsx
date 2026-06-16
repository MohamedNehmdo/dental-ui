"use client";

import Image from "next/image";
import Container from "../components/ui/Container";
import { Phone } from "lucide-react";
import { QuizProvider } from "../components/ui/quiz/quizStore";

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return (
    <QuizProvider>
      <div className="min-h-screen bg-slate-50/70">
        <header className="border-b border-slate-100 bg-white">
          <Container className="flex h-16 items-center justify-between">
            <a className="flex items-center gap-2 font-extrabold" href="/">
              <Image
                src="/images/logo.svg"
                alt="Dental Clinic"
                width={36}
                height={36}
                className="h-9 w-9"
              />
              Dental Clinic
            </a>

            <a
              className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-600"
              href="tel:+15551234567"
            >
              <Phone className="h-4 w-4" /> Call Us
            </a>
          </Container>
        </header>

        {children}
      </div>
    </QuizProvider>
  );
}