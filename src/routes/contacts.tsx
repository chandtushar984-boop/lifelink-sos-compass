import { createFileRoute } from "@tanstack/react-router";
import { BellRing, Phone, Star, Users } from "lucide-react";
import { useState } from "react";
import { DemoNotice, PageHeader } from "@/components/PageHeader";
import { emergencyContacts } from "@/lib/sample-data";

export const Route = createFileRoute("/contacts")({
  head: () => ({
    meta: [
      { title: "Emergency Contacts — Life Link" },
      { name: "description", content: "Sample trusted contacts that Life Link notifies during an emergency." },
      { property: "og:title", content: "Emergency Contacts — Life Link" },
      { property: "og:description", content: "Sample trusted contacts that Life Link notifies during an emergency." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactsPage,
});

function ContactsPage() {
  const [notified, setNotified] = useState(false);
  const [called, setCalled] = useState<string | null>(null);
  return (
    <>
      <PageHeader icon={<Users className="h-3.5 w-3.5" />} eyebrow="Emergency Contacts" title="Your trusted circle" text="These people are alerted automatically when you trigger an SOS." />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <button onClick={() => setNotified(true)} className="flex items-center gap-2 rounded-full bg-emergency px-6 py-3 font-medium text-emergency-foreground transition hover:opacity-90">
          <BellRing className="h-4 w-4" /> Notify all contacts (demo)
        </button>
        {notified && <p className="mt-4 animate-fade-up rounded-2xl bg-accent p-4 text-sm text-accent-foreground">Demo: all {emergencyContacts.length} contacts would receive your alert and location. No messages were sent.</p>}
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {emergencyContacts.map((c) => (
            <div key={c.name} className="flex items-center gap-4 rounded-3xl border border-border bg-card p-5 shadow-card">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground">
                {c.name.split(" ").map((w) => w[0]).join("")}
              </span>
              <div className="flex-1">
                <p className="flex items-center gap-2 font-semibold">{c.name} {c.primary && <Star className="h-4 w-4 fill-emergency text-emergency" />}</p>
                <p className="text-sm text-muted-foreground">{c.relation} · {c.phone}</p>
                {called === c.name && <p className="text-xs text-accent-foreground">Demo — no call placed.</p>}
              </div>
              <button onClick={() => setCalled(c.name)} aria-label={`Call ${c.name}`} className="grid h-11 w-11 place-items-center rounded-full bg-success/15 text-success transition hover:bg-success hover:text-primary-foreground">
                <Phone className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>
      </section>
      <DemoNotice />
    </>
  );
}
