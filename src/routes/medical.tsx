import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Droplet, HeartPulse, Pill, Shield, Stethoscope, User } from "lucide-react";
import { DemoNotice, PageHeader } from "@/components/PageHeader";
import { medicalProfile as p } from "@/lib/sample-data";

export const Route = createFileRoute("/medical")({
  head: () => ({
    meta: [
      { title: "Medical Profile — Life Link" },
      { name: "description", content: "A sample Life Link medical profile with blood group, allergies and conditions." },
      { property: "og:title", content: "Medical Profile — Life Link" },
      { property: "og:description", content: "A sample Life Link medical profile with blood group, allergies and conditions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MedicalPage,
});

function Tags({ items, tone }: { items: string[]; tone: "red" | "navy" }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {items.map((i) => (
        <span key={i} className={`rounded-full px-3 py-1 text-sm ${tone === "red" ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground"}`}>{i}</span>
      ))}
    </div>
  );
}

function MedicalPage() {
  return (
    <>
      <PageHeader icon={<HeartPulse className="h-3.5 w-3.5" />} eyebrow="Medical Profile" title="Vital info, ready when it matters" text="Responders instantly see what they need to treat you safely." />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 lg:grid-cols-3">
        <div className="rounded-3xl bg-navy p-8 text-navy-foreground shadow-card">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-navy-foreground/10"><User className="h-8 w-8" /></span>
          <h2 className="mt-5 text-2xl font-bold">{p.name}</h2>
          <p className="text-navy-foreground/70">{p.age} yrs · {p.gender}</p>
          <div className="mt-8 rounded-2xl bg-emergency p-6 text-center text-emergency-foreground">
            <Droplet className="mx-auto h-6 w-6" />
            <p className="mt-1 text-xs uppercase tracking-wider opacity-80">Blood group</p>
            <p className="font-display text-5xl font-bold">{p.bloodGroup}</p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 text-center text-sm">
            <div className="rounded-xl bg-navy-foreground/10 p-3"><p className="font-semibold">{p.heightCm} cm</p><p className="text-navy-foreground/60">Height</p></div>
            <div className="rounded-xl bg-navy-foreground/10 p-3"><p className="font-semibold">{p.weightKg} kg</p><p className="text-navy-foreground/60">Weight</p></div>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-2">
          <div className="rounded-3xl bg-card p-6 shadow-card"><h3 className="flex items-center gap-2 font-semibold"><AlertTriangle className="h-5 w-5 text-emergency" /> Allergies</h3><Tags items={p.allergies} tone="red" /></div>
          <div className="rounded-3xl bg-card p-6 shadow-card"><h3 className="flex items-center gap-2 font-semibold"><Stethoscope className="h-5 w-5 text-primary" /> Conditions</h3><Tags items={p.conditions} tone="navy" /></div>
          <div className="rounded-3xl bg-card p-6 shadow-card"><h3 className="flex items-center gap-2 font-semibold"><Pill className="h-5 w-5 text-primary" /> Medications</h3><Tags items={p.medications} tone="navy" /></div>
          <div className="rounded-3xl bg-card p-6 shadow-card">
            <h3 className="flex items-center gap-2 font-semibold"><Shield className="h-5 w-5 text-primary" /> Other</h3>
            <p className="mt-3 text-sm">Organ donor: <b>{p.organDonor ? "Yes" : "No"}</b></p>
            <p className="mt-1 text-sm text-muted-foreground">{p.insurance}</p>
          </div>
        </div>
      </section>
      <DemoNotice />
    </>
  );
}
