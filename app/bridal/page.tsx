import Image from "next/image";
import { Metadata } from "next";
import { Check, Crown } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { FAQ } from "@/components/faq";
import { GalleryGrid } from "@/components/gallery-grid";
import { PrimaryButton } from "@/components/buttons";
import { Reveal } from "@/components/motion";
import { Section } from "@/components/section";
import { packages } from "@/lib/data";

export const metadata: Metadata = {
  title: "Bridal Makeup",
  description: "Luxury bridal makeup in Vehari for nikkah, mehndi, engagement and walima brides."
};

export default function BridalPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-sunrise-ink text-white">
        <Image src="https://images.unsplash.com/photo-1610173827043-62c4f7e34909?auto=format&fit=crop&w=1600&q=85" alt="Luxury Pakistani bridal makeup" fill priority className="absolute inset-0 -z-10 object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-sunrise-ink via-sunrise-ink/78 to-transparent" />
        <div className="container-lux grid min-h-[650px] items-center py-16 lg:grid-cols-[.92fr_1fr]">
          <Reveal>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-sm font-semibold backdrop-blur">
              <Crown size={17} className="text-sunrise-accent" />
              Limited bridal slots this season
            </div>
            <h1 className="font-display text-5xl leading-tight sm:text-7xl">Signature bridal makeup for unforgettable events.</h1>
            <p className="mt-6 max-w-xl leading-8 text-white/74">Nikkah, mehndi, engagement and walima looks created with luminous skin, elegant eyes and a long-lasting finish.</p>
            <div className="mt-8"><PrimaryButton message="Hello, I want bridal makeup package details and availability." /></div>
          </Reveal>
        </div>
      </section>

      <Section eyebrow="Bridal packages" title="Compare your perfect bridal experience">
        <div className="grid gap-6 lg:grid-cols-3">
          {packages.map((item) => (
            <Reveal key={item.name} className={`rounded-[2rem] p-7 shadow-luxury ${item.highlight ? "bg-sunrise-ink text-white ring-4 ring-sunrise-accent/30" : "bg-white dark:bg-white/10"}`}>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-sunrise-primary">{item.highlight ? "Most booked" : "Package"}</p>
              <h2 className="font-display text-3xl">{item.name}</h2>
              <p className="mt-3 font-semibold text-sunrise-primary">{item.price}</p>
              <div className="mt-6 space-y-3">
                {item.points.map((point) => (
                  <p key={point} className="flex items-center gap-3"><Check size={17} className="text-sunrise-accent" /> {point}</p>
                ))}
              </div>
              <div className="mt-7"><PrimaryButton message={`Hello, I want to book the ${item.name} bridal package.`}>Book Package</PrimaryButton></div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-white/45 dark:bg-white/5" eyebrow="Makeup styles" title="Choose the mood for your day">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {["Nikkah Makeup", "Mehndi Makeup", "Engagement Makeup", "Walima Makeup"].map((style, index) => (
            <Reveal key={style} className="group overflow-hidden rounded-[1.75rem] bg-white shadow-luxury dark:bg-white/10">
              <div className="relative h-72 overflow-hidden">
                <Image src={index % 2 === 0 ? "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=82" : "https://images.unsplash.com/photo-1610173827043-62c4f7e34909?auto=format&fit=crop&w=800&q=82"} alt={style} fill className="object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <h3 className="font-display text-2xl">{style}</h3>
                <p className="mt-2 text-sm leading-6 text-sunrise-ink/68 dark:text-white/68">Styled around your dress, jewelry, venue light and personal comfort.</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section eyebrow="Bridal gallery" title="Elegant, camera-ready inspiration">
        <GalleryGrid limit={6} />
      </Section>

      <Section className="bg-soft-radial" eyebrow="Bridal booking" title="Request your bridal date">
        <div className="mx-auto max-w-3xl"><BookingForm /></div>
      </Section>

      <Section eyebrow="FAQ" title="Bridal questions, answered">
        <FAQ />
      </Section>
    </>
  );
}
