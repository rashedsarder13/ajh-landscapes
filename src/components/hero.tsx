import Image from "next/image";

import heroGarden from "@/assets/images/brand/hero-garden.jpg";
import { ButtonLink } from "@/components/button-link";
import { Stars } from "@/components/icons";
import { business } from "@/content/business";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[max(40rem,100svh)] flex-col justify-end overflow-hidden bg-forest-950 text-paper"
    >
      <Image
        src={heroGarden}
        alt="Stone terrace with a white garden table and parasol, surrounded by deep flower borders in an English garden"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        placeholder="blur"
        className="hero-image -z-20 object-cover object-[38%_50%] md:object-center lg:origin-right"
      />
      {/* Darkens only where text sits, leaving the terrace clear. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(15_30_23/0.92)_0%,rgb(15_30_23/0.66)_45%,rgb(15_30_23/0.42)_72%,rgb(15_30_23/0.12)_86%,rgb(15_30_23/0.5)_100%)] lg:bg-[linear-gradient(to_right,rgb(15_30_23/0.9)_0%,rgb(15_30_23/0.68)_34%,rgb(15_30_23/0)_66%),linear-gradient(to_top,rgb(15_30_23/0.75)_0%,rgb(15_30_23/0)_32%,rgb(15_30_23/0)_76%,rgb(15_30_23/0.55)_100%)]"
      />

      <div className="shell pt-32 pb-10 lg:pb-14">
        <p className="text-lg">Landscaping in Milton Keynes</p>
        <h1 className="mt-4 max-w-[13ch] text-[clamp(2.7rem,6.4vw,5.9rem)] leading-[1.01] tracking-[-0.025em]">
          Transform Your Garden Into Somewhere You’ll Love.
        </h1>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-paper/90 lg:text-xl lg:leading-relaxed">
          From beautifully crafted patios to complete garden makeovers,{" "}
          {business.shortName} brings your outdoor vision to life across Milton
          Keynes and surrounding areas.
        </p>

        <div className="mt-9 flex flex-col gap-x-10 gap-y-7 lg:flex-row lg:items-center">
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#contact" variant="stone">
              Request a Free Quote
            </ButtonLink>
            <ButtonLink href="#our-work" variant="outlineLight">
              Explore Our Work
            </ButtonLink>
          </div>
          <a
            href={business.links.googleListing}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex flex-wrap items-center gap-x-3 gap-y-1 self-start lg:self-auto"
          >
            <span className="text-stone-300">
              <Stars />
            </span>
            <span className="underline decoration-paper/40 underline-offset-4 transition-colors group-hover:decoration-paper">
              Rated {business.rating.score}/{business.rating.outOf} by customers
              on Google
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
