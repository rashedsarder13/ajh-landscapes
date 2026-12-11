import { ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { FacebookIcon, Stars } from "@/components/icons";
import { business, verifiedReviews } from "@/content/business";

export function Reviews() {
  const { rating, links } = business;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="section-y bg-forest-800 text-paper"
    >
      <div className="shell">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12 lg:items-end">
          <h2
            id="reviews-heading"
            className="text-[clamp(2.4rem,4.7vw,4.5rem)] leading-[1.05] tracking-[-0.025em] lg:col-span-7"
          >
            <span className="block">Don’t take our word for it.</span>{" "}
            <span className="block">Read what customers wrote.</span>
          </h2>
          <div className="lg:col-span-5">
            <span className="text-stone-300">
              <Stars className="size-6" />
            </span>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-sage-200">
              Rated {rating.score}/{rating.outOf} across {rating.count} Google
              reviews, as reported in {rating.asOf}. They’re public, so you can
              read them in full at the source.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href={links.googleListing} external variant="stone">
                Read Google reviews
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={links.facebook} external variant="outlineLight">
                <FacebookIcon className="size-4.5" />
                Facebook
              </ButtonLink>
            </div>
          </div>
        </div>

        {verifiedReviews.length > 0 && (
          <ul className="mt-16 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {verifiedReviews.map((review) => (
              <li key={review.sourceUrl} className="border-t border-paper/25 pt-6">
                <figure>
                  <blockquote className="text-lg leading-relaxed">
                    {review.text}
                  </blockquote>
                  <figcaption className="mt-5 text-sage-200">
                    {review.author},{" "}
                    <a
                      href={review.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4"
                    >
                      via Google
                    </a>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
