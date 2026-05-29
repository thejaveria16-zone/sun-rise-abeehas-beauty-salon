import { Metadata } from "next";
import { Section } from "@/components/section";
import { ServiceFilter } from "@/components/service-filter";

export const metadata: Metadata = {
  title: "Services",
  description: "Browse bridal makeup, party makeup, hair, facial, nails, spa, waxing and threading services in Vehari."
};

export default function ServicesPage() {
  return (
    <Section className="bg-soft-radial" eyebrow="Salon menu" title="Premium beauty services in Vehari" text="Filter by category, explore service details and book directly through WhatsApp. Prices are placeholders and confirmed after consultation.">
      <ServiceFilter />
    </Section>
  );
}
