import dynamic from "next/dynamic";
import { HeroSection } from "@/components/HeroSection";
import { CredibilitySection } from "@/components/CredibilitySection";
import { ComparisonTable } from "@/components/ComparisonTable";
import { NouvelleApproche } from "@/components/NouvelleApproche";
import { HowItWorks } from "@/components/HowItWorks";
import { WhatsIncluded } from "@/components/WhatsIncluded";
import { OffersSection } from "@/components/OffersSection";
import { GuaranteeSection } from "@/components/GuaranteeSection";
import { FooterSection } from "@/components/FooterSection";
import { PacksReferencement } from "@/components/PacksReferencement";
import { Section } from "@/components/Section";
import Link from "next/link";
import { SectionCta } from "@/components/SectionCta";
import { getPortfolioImageNames } from "@/lib/portfolio";
import { TrackedSection } from "@/components/TrackedSection";
import { GoogleAdsTrackedSection } from "@/components/GoogleAdsTrackedSection";
import type { Metadata } from "next";

// Official URL of the home page for search engines.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const PortfolioSection = dynamic(
  () => import("@/components/PortfolioSection").then((m) => m.PortfolioSection),
  { ssr: true }
);
const FinalCta = dynamic(
  () => import("@/components/FinalCta").then((m) => m.FinalCta),
  { ssr: false }
);
const WhatsAppWidget = dynamic(
  () => import("@/components/WhatsAppWidget").then((m) => m.WhatsAppWidget),
  { ssr: false }
);
const ScrollAnimateInit = dynamic(
  () => import("@/components/ScrollAnimateInit").then((m) => m.ScrollAnimateInit),
  { ssr: false }
);

export default function HomePage() {
  const portfolioImages = getPortfolioImageNames();

  return (
    <div className="min-h-screen bg-dark-950 text-text-primary overflow-x-hidden relative">
      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      {/* Global ambient blobs — hidden on mobile for GPU perf */}
      <div className="hidden md:block fixed inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-[600px] h-[600px] bg-accent-lime/[0.03] rounded-full blur-[120px]" />
        <div className="absolute top-[50%] right-[5%] w-[500px] h-[500px] bg-accent-lime/[0.03] rounded-full blur-[100px]" />
        <div className="absolute top-[80%] left-[20%] w-[400px] h-[400px] bg-accent-lime/[0.02] rounded-full blur-[80px]" />
      </div>

      {/* Scroll animation observer (client-side) */}
      <ScrollAnimateInit />

      {/* === STRICT SECTION ORDER === */}

      {/* S1 — Hero */}
      <TrackedSection sectionName="hero">
        <HeroSection />
      </TrackedSection>

      {/* S2 — Portfolio */}
      <TrackedSection sectionName="portfolio">
        <PortfolioSection imageNames={portfolioImages} />
      </TrackedSection>

      {/* CTA after S2 */}
      <div className="relative z-10 -mt-8 pb-8">
        <SectionCta text="Recevoir mon design gratuit" />
      </div>

      {/* S3 — Ils nous ont fait confiance + Métiers */}
      <TrackedSection sectionName="credibility">
        <CredibilitySection />
      </TrackedSection>

      {/* S4 — Pourquoi Novaly ? (Tableau comparatif) */}
      <TrackedSection sectionName="comparison">
        <ComparisonTable />
      </TrackedSection>

      {/* S5 — Un site 100 % personnalisé */}
      <TrackedSection sectionName="nouvelle-approche">
        <NouvelleApproche />
      </TrackedSection>

      {/* CTA after S5 */}
      <div className="relative z-10 -mt-8 pb-8">
        <SectionCta text="Recevoir mon design gratuit" />
      </div>

      {/* S6 — Comment ça marche */}
      <TrackedSection sectionName="how-it-works">
        <HowItWorks />
      </TrackedSection>

      {/* S7 — L'offre complète (+ micro-conversion Google Ads) */}
      <TrackedSection sectionName="whats-included">
        <GoogleAdsTrackedSection sectionName="L'offre complète - Tout est inclus">
          <WhatsIncluded />
        </GoogleAdsTrackedSection>
      </TrackedSection>

      {/* CTA after S7 */}
      <div className="relative z-10 -mt-8 pb-8">
        <SectionCta text="Recevoir mon design gratuit" />
      </div>

      {/* S8 — Offre unique */}
      <TrackedSection sectionName="offers">
        <OffersSection />
      </TrackedSection>

      {/* S9 — Double garantie */}
      <TrackedSection sectionName="guarantee">
        <GuaranteeSection />
      </TrackedSection>

      {/* Packs de référencement, en option. Après la garantie, qui concerne le site. */}
      <TrackedSection sectionName="packs-referencement">
        <Section id="packs-referencement">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-10 md:mb-16 scroll-animate">
              <p className="text-accent-lime text-sm uppercase tracking-[0.25em] mb-4 font-medium">En option</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary mb-4">
                Être mieux trouvé <span className="text-accent-lime">sur Google</span>
              </h2>
              <p className="text-lg text-text-secondary max-w-xl mx-auto">
                Les bases sont comprises dans votre site. Ces packs sont pour aller plus loin.
              </p>
            </div>
            <PacksReferencement />
            <p className="text-center mt-6">
              <Link href="/referencement" className="text-accent-lime underline">Questions fréquentes sur les packs</Link>
            </p>
          </div>
        </Section>
      </TrackedSection>

      {/* S10 — Prise de rendez-vous (Cal.com) */}
      <TrackedSection sectionName="contact-form">
        <FinalCta />
      </TrackedSection>

      {/* Footer */}
      <FooterSection />

      {/* Global overlays */}
      <WhatsAppWidget />
    </div>
  );
}
