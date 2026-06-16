import Image from "next/image";
import Container from "../../ui/Container";
import { Button } from "../../ui/Button";

const NavLink = ({ children, href }: { children: string; href: string }) => (
  <a className="text-sm font-medium text-slate-600 hover:text-slate-900" href={href}>
    {children}
  </a>
);

export default function DentalNavbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <a className="flex items-center gap-2" href="/">
          <Image
            src="/images/logo.svg"
            alt="Dental Clinic"
            width={36}
            height={36}
            className="h-9 w-9"
          />
          <div className="text-sm font-extrabold">
            Dental<span className="text-sky-600">Clinic</span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          <NavLink href="/#services">Services</NavLink>
          <NavLink href="/testimonials">Testimonials</NavLink>
          <NavLink href="/brightsmile">BrightSmile</NavLink>
          <NavLink href="/#contact">Contact</NavLink>
        </nav>

        <Button href="/quiz/step-1">Book Now</Button>
      </Container>
    </header>
  );
}