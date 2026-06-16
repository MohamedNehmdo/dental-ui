"use client";

import DentalNavbar from "../components/ui/dental/DentalNavbar";
import DentalFooter from "../components/ui/dental/DentalFooter";
import Container from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "The team made me feel so comfortable. My teeth look amazing after the whitening treatment!",
    name: "Sarah M.",
    role: "Teeth Whitening",
    rating: 5,
  },
  {
    quote: "Professional, gentle, and genuinely caring. Best dental experience I've ever had.",
    name: "James K.",
    role: "General Dentistry",
    rating: 5,
  },
  {
    quote: "From consultation to my new smile, everything exceeded my expectations. Highly recommend!",
    name: "Emily R.",
    role: "Clear Aligners",
    rating: 5,
  },
  {
    quote: "My kids actually look forward to their appointments now. The pediatric care here is outstanding.",
    name: "Michael T.",
    role: "Pediatric Care",
    rating: 5,
  },
  {
    quote: "I was nervous about implants, but the process was smooth and the results are perfect.",
    name: "Linda P.",
    role: "Dental Implants",
    rating: 5,
  },
  {
    quote: "Clean facility, friendly staff, and zero pain. Will be coming back for years to come.",
    name: "David W.",
    role: "Regular Check-ups",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <div className="min-h-screen bg-white">
      <DentalNavbar />

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-slate-50/60 py-16"
      >
        <Container>
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-slate-900">
              What Our <span className="text-sky-500">Patients Say</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-600">
              Real stories from people who trusted us with their smile.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
              <Card className="relative p-7">
                <Quote className="absolute right-4 top-4 h-8 w-8 text-sky-100" />
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="relative text-sm leading-6 text-slate-700">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="font-semibold text-slate-900">{t.name}</div>
                  <div className="text-xs text-sky-600">{t.role}</div>
                </div>
              </Card>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Button href="/quiz/step-1">Book Your Appointment</Button>
          </div>
        </Container>
      </motion.section>

      <DentalFooter />
    </div>
  );
}
