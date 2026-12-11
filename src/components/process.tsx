import { processSteps } from "@/content/business";

export function Process() {
  return (
    <section
      aria-labelledby="process-heading"
      className="section-y bg-stone-100"
    >
      <div className="shell">
        <h2
          id="process-heading"
          className="heading-xl max-w-[18ch] text-forest-900"
        >
          Four simple steps to a better garden
        </h2>
        <ol className="mt-12 grid sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12 lg:mt-20 lg:grid-cols-4 lg:gap-x-0">
          {processSteps.map((step, index) => (
            <li
              key={step.title}
              className="relative grid grid-cols-[4rem_1fr] pb-10 last:pb-0 sm:block sm:pb-0 lg:pr-10"
            >
              {/* Connecting line: vertical on phones, horizontal on desktop. */}
              {index < processSteps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-14 bottom-3 left-[1.35rem] w-px bg-forest-900/20 sm:hidden lg:top-[1.35rem] lg:right-3 lg:bottom-auto lg:left-14 lg:block lg:h-px lg:w-auto"
                />
              )}
              <span
                aria-hidden="true"
                className="grid size-11 place-items-center rounded-full bg-forest-800 font-display text-lg text-paper"
              >
                {index + 1}
              </span>
              <div className="sm:mt-6">
                <h3 className="text-2xl leading-snug text-forest-900">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[34ch] leading-relaxed text-charcoal-soft">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
