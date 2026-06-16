import Container from "../../ui/Container";
import { Mail, MapPin, Phone } from "lucide-react";

export default function DentalFooter() {
  return (
    <footer className="border-t border-slate-100 bg-white" id="contact">
      <Container className="grid gap-10 py-12 md:grid-cols-3">
        <div className="space-y-3">
          <div className="text-sm font-extrabold">
            Dental<span className="text-sky-600">Clinic</span>
          </div>
          <p className="text-sm text-slate-600">
            Providing top-tier dental services with comfort and advanced technology.
          </p>
        </div>

        <div className="space-y-3">
          <div className="text-sm font-bold text-slate-900">Contact</div>
          <ul className="space-y-2 text-sm text-slate-600">
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> 123 Dental Street, Suite 100</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +1 (555) 123-4567</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@dentalclinic.com</li>
          </ul>
        </div>

        <div className="space-y-3">
          <div className="text-sm font-bold text-slate-900">Quick Links</div>
          <ul className="space-y-2 text-sm text-slate-600">
            <li><a className="hover:text-slate-900" href="/">Home</a></li>
            <li><a className="hover:text-slate-900" href="/brightsmile">BrightSmile</a></li>
            <li><a className="hover:text-slate-900" href="/quiz/step-1">Book Online</a></li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-slate-100 py-6">
        <Container className="flex flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row">
          <div>© 2026 Dental Clinic. All rights reserved.</div>
          <div className="flex gap-5">
            <a className="hover:text-slate-900" href="/privacy">Privacy Policy</a>
            <a className="hover:text-slate-900" href="/terms">Terms</a>
          </div>
        </Container>
      </div>
    </footer>
  );
}