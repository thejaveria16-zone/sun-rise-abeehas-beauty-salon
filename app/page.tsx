import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { PrimaryButton, SecondaryButton } from "@/components/buttons";
import { BookingForm } from "@/components/booking-form";
import { GalleryGrid } from "@/components/gallery-grid";
import { Reveal } from "@/components/motion";
import { Section } from "@/components/section";
import { TestimonialsCarousel } from "@/components/testimonials";
import { business, featuredServices, reasons, stats } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-soft-radial">
        <div className="container-lux grid min-h-[calc(100vh-5rem)] items-center gap-10 py-12 lg:grid-cols-[1.05fr_.95fr]">
          <Reveal>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sunrise-primary/30 bg-white/60 px-4 py-2 text-sm font-semibold shadow-sm backdrop-blur dark:bg-white/10">
              <Star size={16} fill="currentColor" className="text-sunrise-accent" />
              {business.rating} rated luxury salon in Vehari
            </div>
            <h1 className="font-display text-5xl leading-[0.98] sm:text-7xl lg:text-8xl">
              Luxury Beauty & Bridal Studio in <span className="gold-text">Vehari</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-sunrise-ink/72 dark:text-white/72">
              Bridal makeup, hair artistry, glowing facials, nails and spa experiences crafted with premium Pakistani salon elegance.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton message="Hello, I want to book an appointment at Sun Rise by Abeeha's Beauty Salon." />
              <SecondaryButton href="/services">Explore Services</SecondaryButton>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="relative">
            <div className="absolute -inset-6 rounded-full bg-rose-gold opacity-20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2.4rem] luxury-ring">
              <Image src={business.heroImage} alt="Luxury bridal makeup model" width={920} height={1120} priority className="h-[560px] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-sunrise-ink/55 via-transparent to-sunrise-accent/10" />
              <div className="absolute bottom-5 left-5 right-5">
                <BookingForm compact />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {stats.map((stat) => (
            <Reveal key={stat.label} className="rounded-[1.75rem] bg-white p-7 text-center shadow-luxury dark:bg-white/10">
              <p className="font-display text-5xl gold-text">{stat.value}</p>
              <p className="mt-2 font-semibold">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section eyebrow="Signature services" title="Everything for a polished beauty moment" text="From soft bridal glam to high-shine hair and clinical facials, each service is designed for comfort, confidence and camera-ready elegance.">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 0.05} className="rounded-[1.75rem] bg-white p-6 shadow-luxury transition hover:-translate-y-1 dark:bg-white/10">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-sunrise-secondary text-sunrise-primary dark:bg-white/10">
                  <Icon size={24} />
                </div>
                <h3 className="font-display text-2xl">{service.title}</h3>
                <p className="mt-3 leading-7 text-sunrise-ink/68 dark:text-white/68">{service.text}</p>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <section className="overflow-hidden bg-sunrise-ink py-16 text-white sm:py-24">
        <div className="container-lux grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sunrise-accent">Bridal spotlight</p>
            <h2 className="font-display text-4xl leading-tight sm:text-6xl">Cinematic bridal looks for nikkah, mehndi and walima.</h2>
            <p className="mt-5 leading-8 text-white/72">Soft skin, sculpted features, dupatta setting and long-wear finish shaped around your outfit, jewelry and event lighting.</p>
            <Link href="/bridal" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-sunrise-ink transition hover:bg-sunrise-secondary">
              View Bridal Packages <ArrowRight size={18} />
            </Link>
          </Reveal>
          <Reveal delay={0.12} className="grid grid-cols-2 gap-4">
            {[
              "https://images.unsplash.com/photo-1610173827043-62c4f7e34909?auto=format&fit=crop&w=760&q=82",
              "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=760&q=82"
            ].map((src, index) => (
              <Image key={src} src={src} alt="Pakistani bridal makeup inspiration" width={520} height={700} className={`h-[430px] rounded-[2rem] object-cover ${index === 1 ? "mt-12" : ""}`} />
            ))}
          </Reveal>
        </div>
      </section>

      <Section eyebrow="Before and after" title="Visible transformations, softly elevated" text="Beauty work that feels refined in person and photographs beautifully on every occasion.">
        <div className="grid gap-5 lg:grid-cols-2">
          {["Before", "After"].map((label, index) => (
            <Reveal key={label} className="relative h-[420px] overflow-hidden rounded-[2rem] shadow-luxury">
              <Image src={index === 0 ? "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=82" : "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=82"} alt={`${label} beauty showcase`} fill className="object-cover" />
              <span className="absolute left-5 top-5 rounded-full bg-white/85 px-4 py-2 text-sm font-bold backdrop-blur">{label}</span>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section eyebrow="Why choose us" title="Luxury service with a human touch">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.title} className="rounded-[1.75rem] bg-white p-6 shadow-sm dark:bg-white/10">
                <Icon className="mb-5 text-sunrise-primary" size={28} />
                <h3 className="font-display text-2xl">{reason.title}</h3>
                <p className="mt-3 leading-7 text-sunrise-ink/68 dark:text-white/68">{reason.text}</p>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section eyebrow="Client love" title="Trusted by beauty clients in Vehari">
        <TestimonialsCarousel />
      </Section>

      <Section eyebrow="Instagram-style gallery" title="A visual taste of the studio">
        <GalleryGrid limit={6} />
      </Section>

      <Section className="bg-white/45 dark:bg-white/5" eyebrow="Visit us" title="Book your appointment today">
        <div className="grid gap-8 lg:grid-cols-[.95fr_1.05fr]">
          <Reveal className="rounded-[2rem] bg-white p-7 shadow-luxury dark:bg-white/10">
            <MapPin className="mb-4 text-sunrise-primary" />
            <h3 className="font-display text-3xl">{business.name}</h3>
            <p className="mt-4 leading-8 text-sunrise-ink/70 dark:text-white/70">{business.address}</p>
            <p className="mt-3 font-semibold text-sunrise-primary">{business.phone}</p>
          </Reveal>
          <Reveal delay={0.1} className="overflow-hidden rounded-[2rem] shadow-luxury">
            <iframe title="Sun Rise by Abeeha location map" src={`https://www.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&output=embed`} className="h-[360px] w-full border-0" loading="lazy" />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
