import type { Metadata } from "next";

import { ButtonLink } from "@/components/button-link";
import { LogoMark } from "@/components/logo";
import { business } from "@/content/business";

export const metadata: Metadata = { title: "Page not found", alternates: {} };

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-forest-900 text-paper">
      <div className="shell py-20 text-center">
        <LogoMark className="mx-auto h-16 w-auto text-stone-300" />
        <h1 className="heading-xl mt-8">We couldn’t find that page</h1>
        <p className="mx-auto mt-4 max-w-[40ch] text-lg leading-relaxed text-sage-200">
          The link may be out of date. Everything about our landscaping work is
          on the home page.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" variant="stone">
            Go to the home page
          </ButtonLink>
          <ButtonLink href={business.phone.href} variant="outlineLight">
            Call {business.phone.display}
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
