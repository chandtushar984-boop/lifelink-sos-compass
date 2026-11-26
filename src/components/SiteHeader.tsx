import { Link } from "@tanstack/react-router";
import { HeartPulse, Menu, X } from "lucide-react";
import { useState } from "react";

// The list of pages shown in the navigation bar.
const navLinks = [
  { to: "/", label: "Home" },
  { to: "/sos", label: "SOS" },
  { to: "/location", label: "Location" },
  { to: "/nearby", label: "Nearby Help" },
  { to: "/medical", label: "Medical Profile" },
  { to: "/contacts", label: "Contacts" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-navy-foreground/10 bg-navy/95 text-navy-foreground backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-emergency text-emergency-foreground">
            <HeartPulse className="h-5 w-5" />
          </span>
          Life Link
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              className="rounded-full px-3 py-2 text-sm text-navy-foreground/75 transition hover:bg-navy-foreground/10 hover:text-navy-foreground"
              activeProps={{ className: "bg-navy-foreground/10 !text-navy-foreground" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-navy-foreground/10 px-4 py-3 md:hidden">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-navy-foreground/80 hover:bg-navy-foreground/10">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-navy py-8 text-center text-sm text-navy-foreground/70">
      <p className="font-display font-semibold text-navy-foreground">Life Link</p>
      <p className="mt-1">A first-year Design Thinking project · Educational prototype only.</p>
      <p className="mt-1">In a real emergency, call your local emergency number (112 in India).</p>
    </footer>
  );
}
