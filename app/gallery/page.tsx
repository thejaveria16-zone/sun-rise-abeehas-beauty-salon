import { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery-grid";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Explore bridal makeup, hair, nails, facial and makeup gallery from Sun Rise by Abeeha's Beauty Salon."
};

export default function GalleryPage() {
  return (
    <Section className="bg-soft-radial" eyebrow="Gallery" title="Luxury beauty work, styled for inspiration" text="Browse bridal, hair, makeup, nails and facial visuals with Instagram-style previews.">
      <GalleryGrid />
    </Section>
  );
}
