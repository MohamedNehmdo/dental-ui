"use client";

import DentalNavbar from "../components/ui/dental/DentalNavbar";
import DentalFooter from "../components/ui/dental/DentalFooter";
import Container from "../components/ui/Container";
import { motion } from "framer-motion";

export default function Terms() {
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
            <h1 className="text-4xl font-extrabold text-slate-900">Terms of Service</h1>
            <p className="mt-2 text-slate-600">Last updated: February 2026</p>

            <div className="mt-10 space-y-6 text-slate-600">
              <p>
                By using our website and booking services, you agree to these terms. Please read
                them carefully.
              </p>
              <h2 className="text-xl font-bold text-slate-900">Appointments</h2>
              <p>
                Booking an appointment does not guarantee a confirmed visit until you receive
                confirmation from our team. We reserve the right to reschedule or cancel
                appointments when necessary.
              </p>
              <h2 className="text-xl font-bold text-slate-900">Cancellations</h2>
              <p>
                Please cancel or reschedule at least 24 hours in advance. Repeated no-shows may
                result in restrictions on future bookings.
              </p>
              <h2 className="text-xl font-bold text-slate-900">Contact</h2>
              <p>
                For questions about these terms, contact us at{" "}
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
