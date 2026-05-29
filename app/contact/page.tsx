import { Metadata } from "next";
import { CalendarHeart, Clock, MapPin, Phone, Star } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { PrimaryButton } from "@/components/buttons";
import { Reveal } from "@/components/motion";
import { Section } from "@/components/section";
import { business, hours } from "@/lib/data";
import { whatsappUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Sun Rise by Abeeha's Beauty Salon in Vehari. Book by phone, WhatsApp or appointment form."
};

export default function ContactPage() {
  return (
    <>
      <Section className="bg-soft-radial" eyebrow="Contact" title="Book your beauty appointment" text="Call, WhatsApp or send an appointment request. Bridal and weekend slots are limited, so early booking is recommended.">
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <Reveal className="space-y-5">
            <div className="rounded-[2rem] bg-white p-7 shadow-luxury dark:bg-white/10">
              <MapPin className="mb-4 text-sunrise-primary" />
              <h2 className="font-display text-3xl">{business.name}</h2>
              <p className="mt-4 leading-8 text-sunrise-ink/70 dark:text-white/70">{business.address}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <a href={`tel:${business.phone}`} className="rounded-[1.5rem] bg-white p-5 shadow-sm transition hover:-translate-y-1 dark:bg-white/10">
                <Phone className="mb-3 text-sunrise-primary" />
                <p className="font-semibold">{business.phone}</p>
              </a>
              <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="rounded-[1.5rem] bg-white p-5 shadow-sm transition hover:-translate-y-1 dark:bg-white/10">
                <CalendarHeart className="mb-3 text-sunrise-primary" />
                <p className="font-semibold">Book via WhatsApp</p>
              </a>
            </div>
            <div className="rounded-[2rem] bg-white p-7 shadow-luxury dark:bg-white/10">
              <Clock className="mb-4 text-sunrise-primary" />
              <h3 className="font-display text-2xl">Business Hours</h3>
              <div className="mt-5 space-y-3">
                {hours.map(([day, time]) => (
                  <div key={day} className="flex items-center justify-between gap-4 border-b border-sunrise-primary/15 pb-3 text-sm">
                    <span>{day}</span>
                    <span className="font-semibold text-sunrise-primary">{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.12}><BookingForm /></Reveal>
        </div>
      </Section>

      <section className="pb-20">
        <div className="container-lux overflow-hidden rounded-[2rem] shadow-luxury">
          <iframe title="Google map for Sun Rise by Abeeha's Beauty Salon" src={`https://www.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&output=embed`} className="h-[470px] w-full border-0" loading="lazy" />
        </div>
      </section>

      <Section className="bg-sunrise-ink text-white" eyebrow="Stay connected" title="Follow the glow">
        <div className="mx-auto grid max-w-4xl gap-5 text-center md:grid-cols-3">
          {["Instagram", "Facebook", "Google Reviews"].map((item) => (
            <div key={item} className="rounded-[1.5rem] bg-white/10 p-6">
              <Star className="mx-auto mb-3 text-sunrise-accent" />
              <p className="font-semibold">{item}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center"><PrimaryButton message="Hello, I would like to book an appointment today.">Book Now</PrimaryButton></div>
      </Section>
    </>
  );
}
