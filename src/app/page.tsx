import { CTASection } from "@/components/landing/CTASection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { WhatIsApplyIQ } from "@/components/landing/WhatIsApplyIQ";
import { Logo } from "@/components/Logo";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <WhatIsApplyIQ />
      <HowItWorks />
      <FeaturesSection />
      <CTASection />
      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <Logo size="sm" />
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} ApplyIQ — Turn your CV into opportunities.
          </p>
        </div>
      </footer>
    </main>
  );
}
