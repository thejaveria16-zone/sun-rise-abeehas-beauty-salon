import Image from "next/image";
import { Metadata } from "next";
import { Section } from "@/components/section";
import { Reveal } from "@/components/motion";
import { PrimaryButton } from "@/components/buttons";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Sun Rise by Abeeha's Beauty Salon, a premium beauty salon and bridal makeup studio in Vehari."
};

export default function AboutPage() {
  return (
    <>
      <Section className="bg-soft-radial" eyebrow="Our story" title="A warm, premium salon experience for women in Vehari" text="Sun Rise by Abeeha's Beauty Salon brings bridal artistry, skin care, hair transformations and nails into one refined space built around confidence, comfort and detail." />
      <section className="pb-20">
        <div className="container-lux grid items-center gap-10 lg:grid-cols-2">
          <Reveal className="relative h-[560px] overflow-hidden rounded-[2.4rem] shadow-luxury">
            <Image src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1100&q=82" alt="Luxury salon interior" fill className="object-cover" />
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sunrise-primary">Mission</p>
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">Beauty that feels personal, polished and memorable.</h2>
            <p className="mt-5 leading-8 text-sunrise-ink/70 dark:text-white/70">
              The salon is built for brides, party clients, skincare guests and hair transformation customers who want a premium result without losing the warmth of a trusted local studio. Every consultation considers event timing, skin comfort, outfit color, face shape and the finish that will suit photography.
            </p>
            <p className="mt-4 leading-8 text-sunrise-ink/70 dark:text-white/70">
              Abeeha's philosophy is simple: listen carefully, work cleanly, and create looks that make women feel beautifully themselves.
            </p>
            <div className="mt-7"><PrimaryButton message="Hello, I would like to book a consultation at Sun Rise by Abeeha's Beauty Salon." /></div>
          </Reveal>
        </div>
      </section>
      <Section eyebrow="Expertise" title="Bridal specialists with full-salon care">
        <div className="grid gap-5 md:grid-cols-3">
          {["Professional beauty expertise", "Luxury atmosphere", "Customer-first philosophy"].map((title) => (
            <Reveal key={title} className="rounded-[1.75rem] bg-white p-7 shadow-luxury dark:bg-white/10">
              <h3 className="font-display text-2xl">{title}</h3>
              <p className="mt-3 leading-7 text-sunrise-ink/68 dark:text-white/68">Thoughtful consultation, premium finishes and calm service from the first message to the final mirror check.</p>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
