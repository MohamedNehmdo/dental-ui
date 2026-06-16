"use client";

import DentalNavbar from "../components/ui/dental/DentalNavbar";
import DentalFooter from "../components/ui/dental/DentalFooter";
import Container from "../components/ui/Container";
import { motion } from "framer-motion";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-white">
      <DentalNavbar />
      <section className="py-16">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mx-auto max-w-3xl"
          >
            <h1 className="text-4xl font-extrabold text-slate-900">Privacy Policy</h1>
            <p className="mt-2 text-slate-600">Last updated: February 2026</p>

            <div className="mt-10 space-y-6 text-slate-600">
              <p>
                We respect your privacy. This policy describes how we collect, use, and protect your
                personal information when you book appointments or use our website.
              </p>
              <h2 className="text-xl font-bold text-slate-900">Information We Collect</h2>
              <p>
                When you book an appointment or submit a form, we collect your name, email, phone
                number, and appointment preferences. We use this to provide our services and confirm
                your bookings.
              </p>
              <h2 className="text-xl font-bold text-slate-900">How We Use Your Information</h2>
              <p>
                Your information is used solely to schedule appointments, send confirmations, and
                improve our services. We do not sell or share your data with third parties for
                marketing.
              </p>
              <h2 className="text-xl font-bold text-slate-900">Contact</h2>
              <p>
                For privacy-related questions, contact us at{" "}
                <a href="mailto:hello@dentalclinic.com" className="text-sky-600 hover:underline">
                  hello@dentalclinic.com
                </a>
                .
              </p>
            </div>
          </motion.div>
        </Container>
      </section>
      <DentalFooter />
    </div>
  );
}
