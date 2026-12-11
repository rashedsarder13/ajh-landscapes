import { Contact } from "@/components/contact";
import { FinalCta } from "@/components/final-cta";
import { Hero } from "@/components/hero";
import { MobileCta } from "@/components/mobile-cta";
import { Portfolio } from "@/components/portfolio";
import { Process } from "@/components/process";
import { Reviews } from "@/components/reviews";
import { ServiceArea } from "@/components/service-area";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { Trust } from "@/components/trust";
import { WhyUs } from "@/components/why-us";

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <a
        href="#main"
        className="sr-only z-50 bg-paper px-5 py-3 text-forest-900 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Trust />
        <Services />
        <Portfolio />
        <WhyUs />
        <Reviews />
        <Process />
        <ServiceArea />
        <Contact />
        <FinalCta />
      </main>
      <SiteFooter />
      <MobileCta />
    </>
  );
}
