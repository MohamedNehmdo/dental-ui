"use client";

import Image from "next/image";
import Container from "./components/ui/Container";
import DentalNavbar from "./components/ui/dental/DentalNavbar";
import DentalFooter from "./components/ui/dental/DentalFooter";
import { Badge } from "./components/ui/Badge";
import { Button } from "./components/ui/Button";
import { Card } from "./components/ui/Card";
import {
  Calendar,
  MessageSquare,
  ShieldCheck,
  Star,
  Users,
  Stethoscope,
  Baby,
  Sparkles,
  Award,
} from "lucide-react";

import { motion } from "framer-motion";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <DentalNavbar />

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(14,165,233,0.10),transparent_40%),radial-gradient(circle_at_70%_20%,rgba(99,102,241,0.08),transparent_40%)]" />
        <Container className="relative grid gap-10 py-14 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <Badge>
              <span className="inline-block h-2 w-2 rounded-full bg-sky-500" />
              ACCEPTING NEW PATIENTS
            </Badge>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              Your Perfect Smile <span className="block text-sky-500">Starts Here</span>
            </h1>

            <p className="max-w-xl text-base leading-7 text-slate-600">
              Experience expert dental care with a gentle touch. Join over 1,200 happy patients.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button href="/quiz/step-1" className="min-w-[190px]">
                <Calendar className="h-4 w-4" /> Book Appointment
              </Button>
              <Button variant="secondary" href="https://wa.me/15551234567" className="min-w-[190px]" target="_blank" rel="noopener noreferrer">
                <MessageSquare className="h-4 w-4 text-emerald-600" />
                Chat on WhatsApp
              </Button>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-slate-500">from happy patients</span>
              </div>
            </div>
          </div>

          <Card className="relative overflow-hidden p-6">
            <Image
              src={HERO_IMAGE}
              alt="Modern dental clinic with professional care"
              width={800}
              height={600}
              className="aspect-[4/3] w-full rounded-2xl object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-100">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-100">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">Certified Specialists</div>
                <div className="text-xs text-slate-500">Top-rated dental professionals</div>
              </div>
            </div>
          </Card>
        </Container>
      </motion.section>

      <motion.section
        id="services"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-slate-50/30 py-16"
      >
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-slate-900">Comprehensive Dental Care</h2>
            <p className="mt-3 text-sm text-slate-600">
              We use the latest technology to ensure your visit is comfortable and effective.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Stethoscope,
                iconClass: "bg-sky-50 ring-sky-100 text-sky-600",
                title: "General Dentistry",
                desc: "Regular check-ups, cleanings, and preventative care to keep your smile healthy.",
              },
              {
                icon: Baby,
                iconClass: "bg-indigo-50 ring-indigo-100 text-indigo-600",
                title: "Pediatric Care",
                desc: "Gentle and fun dental experiences designed specifically for children.",
              },
              {
                icon: Sparkles,
                iconClass: "bg-amber-50 ring-amber-100 text-amber-600",
                title: "Cosmetic Dentistry",
                desc: "Teeth whitening, veneers, and alignment to give you the perfect smile.",
              },
            ].map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-7">
                  <div
                    className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ring-1 ${s.iconClass}`}
                  >
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div className="text-base font-bold">{s.title}</div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{s.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <a className="text-sm font-semibold text-sky-600 hover:text-sky-700" href="/brightsmile">
              View All Services →
            </a>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <Card className="p-6 text-center">
              <Star className="mx-auto h-6 w-6 text-amber-500" />
              <div className="mt-2 text-2xl font-extrabold">4.9/5</div>
              <div className="text-sm text-slate-500">Average Patient Rating</div>
            </Card>
            <Card className="p-6 text-center">
              <Users className="mx-auto h-6 w-6 text-sky-600" />
              <div className="mt-2 text-2xl font-extrabold">1,200+</div>
              <div className="text-sm text-slate-500">Happy Patients</div>
            </Card>
            <Card className="p-6 text-center">
              <Award className="mx-auto h-6 w-6 text-sky-600" />
              <div className="mt-2 text-2xl font-extrabold">8 Years</div>
              <div className="text-sm text-slate-500">Experience</div>
            </Card>
          </div>
        </Container>
      </motion.section>

      <DentalFooter />
    </div>
  );
}