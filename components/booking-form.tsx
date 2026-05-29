"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { whatsappUrl } from "@/lib/utils";

const fields = ["name", "phone", "service", "date"] as const;

export function BookingForm({ compact = false }: { compact?: boolean }) {
  const [form, setForm] = useState<Record<(typeof fields)[number], string>>({ name: "", phone: "", service: "", date: "" });
  const [error, setError] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (fields.some((field) => !form[field].trim())) {
      setError("Please complete all fields to request your appointment.");
      return;
    }
    setError("");
    const message = `Hello Sun Rise by Abeeha's Beauty Salon, I would like to book:\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nPreferred date: ${form.date}`;
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={submit} className={`glass rounded-[2rem] p-5 ${compact ? "space-y-3" : "space-y-4"}`}>
      <div>
        <p className="font-display text-2xl">Reserve Your Glow</p>
        <p className="mt-1 text-sm text-sunrise-ink/65 dark:text-white/65">Limited bridal and weekend slots available.</p>
      </div>
      <div className={`grid gap-3 ${compact ? "" : "sm:grid-cols-2"}`}>
        <input aria-label="Name" required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-2xl border border-sunrise-primary/20 bg-white/80 px-4 py-3 outline-none focus:ring-4 focus:ring-sunrise-primary/20 dark:bg-white/10" />
        <input aria-label="Phone" required placeholder="Phone number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="rounded-2xl border border-sunrise-primary/20 bg-white/80 px-4 py-3 outline-none focus:ring-4 focus:ring-sunrise-primary/20 dark:bg-white/10" />
        <select aria-label="Service" required value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="rounded-2xl border border-sunrise-primary/20 bg-white/80 px-4 py-3 outline-none focus:ring-4 focus:ring-sunrise-primary/20 dark:bg-[#2a211e]">
          <option value="">Select service</option>
          <option>Bridal Makeup</option>
          <option>Party Makeup</option>
          <option>Hair Treatment</option>
          <option>Facial & Skin</option>
          <option>Nails</option>
        </select>
        <input aria-label="Preferred date" required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="rounded-2xl border border-sunrise-primary/20 bg-white/80 px-4 py-3 outline-none focus:ring-4 focus:ring-sunrise-primary/20 dark:bg-white/10" />
      </div>
      {error && <p className="text-sm font-medium text-red-700 dark:text-red-300">{error}</p>}
      <button className="inline-flex w-full min-h-12 items-center justify-center gap-2 rounded-full bg-sunrise-ink px-5 font-semibold text-white transition hover:bg-sunrise-primary dark:bg-sunrise-primary dark:text-sunrise-ink">
        <Send size={17} />
        Book via WhatsApp
      </button>
    </form>
  );
}
