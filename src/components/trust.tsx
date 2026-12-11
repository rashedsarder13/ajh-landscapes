import { ArrowUpRight } from "lucide-react";

import { Stars } from "@/components/icons";
import { business } from "@/content/business";

export function Trust() {
  const { rating, links } = business;

  return (
    <section aria-labelledby="trust-heading" className="bg-stone-100">
      <h2 id="trust-heading" className="sr-only">
        Why local homeowners trust {business.shortName}
      </h2>
      <div className="shell grid gap-x-16 gap-y-12 py-14 lg:grid-cols-[auto_1fr] lg:items-center lg:py-20">
        <div className="flex items-center gap-6 sm:gap-8">
          <p className="font-display text-[clamp(5.5rem,11vw,9.5rem)] leading-[0.8] tracking-[-0.05em] text-forest-800">
            {rating.score}
            <span className="sr-only"> out of {rating.outOf} on Google</span>
          </p>
          <div>
            <span className="text-forest-700">
              <Stars className="size-5" />
            </span>
            <p className="mt-2 text-lg font-medium">
              {rating.count} Google reviews
            </p>
            <p className="text-sage-600">Reported {rating.asOf}</p>
            <a
              href={links.googleListing}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 py-1 font-medium text-forest-800 underline decoration-forest-800/30 underline-offset-4 hover:decoration-forest-800"
            >
              Check them on Google
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:border-l lg:border-forest-900/15 lg:pl-16">
          <div>
            <h3 className="text-2xl leading-snug">Based in Bletchley</h3>
            <p className="mt-2 max-w-[36ch] leading-relaxed text-charcoal-soft">
              A local Milton Keynes landscaping business, so you’re talking to
              someone who knows the area.
            </p>
          </div>
          <div>
            <h3 className="text-2xl leading-snug">Built around you</h3>
            <p className="mt-2 max-w-[36ch] leading-relaxed text-charcoal-soft">
              A customer-focused approach that starts with how you want to use
              your garden.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
