"use client";

import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

import { buttonClasses } from "@/components/button-link";
import { EnquireLink } from "@/components/enquire-link";
import { business } from "@/content/business";
import {
  type ProjectCategory,
  projectCategories,
  projects,
} from "@/content/projects";

/** Mosaic positions for the unfiltered view, in project order. */
const mosaic = [
  "lg:col-span-7 lg:row-span-2",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-4 lg:row-span-2",
  "lg:col-span-8",
  "lg:col-span-8",
];

const hasIllustrative = projects.some((project) => project.illustrative);

export function Portfolio() {
  const [category, setCategory] = useState<ProjectCategory | "all">("all");
  const [openIndex, setOpenIndex] = useState(0);
  const lightboxRef = useRef<HTMLDialogElement>(null);

  const showAll = category === "all";
  const visible = showAll
    ? projects
    : projects.filter((project) => project.category === category);
  const current = visible[openIndex] ?? visible[0];

  const open = (index: number) => {
    setOpenIndex(index);
    lightboxRef.current?.showModal();
  };
  const step = (by: number) =>
    setOpenIndex((index) => (index + by + visible.length) % visible.length);

  return (
    <section
      id="our-work"
      aria-labelledby="work-heading"
      className="section-y bg-forest-900 text-paper"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 id="work-heading" className="heading-xl">
              Picture what your garden could become
            </h2>
            {hasIllustrative && (
              <p className="mt-6 max-w-[58ch] leading-relaxed text-sage-200">
                Photos marked “Illustrative” show the types of work we do. They
                are not completed {business.shortName} projects. You can follow
                our own work on{" "}
                <a
                  href={business.links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper underline decoration-paper/40 underline-offset-4 hover:decoration-paper"
                >
                  our Facebook page
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                .
              </p>
            )}
          </div>
          <div
            role="group"
            aria-label="Filter by type of work"
            className="flex flex-wrap gap-x-6 gap-y-1 lg:col-span-5 lg:justify-end"
          >
            {projectCategories.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={category === item.id}
                onClick={() => {
                  setCategory(item.id);
                  setOpenIndex(0);
                }}
                className="min-h-11 border-b border-transparent text-sage-200 transition-colors hover:text-paper aria-pressed:border-stone-300 aria-pressed:text-paper"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <p aria-live="polite" className="sr-only">
          Showing {visible.length} {visible.length === 1 ? "image" : "images"}
        </p>

        <ul
          className={`mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:gap-4 ${
            showAll ? "lg:auto-rows-[19rem] lg:grid-cols-12" : ""
          }`}
        >
          {visible.map((project, index) => (
            <li
              key={project.id}
              className={
                showAll
                  ? mosaic[index % mosaic.length]
                  : visible.length === 1
                    ? "sm:col-span-2"
                    : undefined
              }
            >
              <button
                type="button"
                onClick={() => open(index)}
                className={`group relative block h-80 w-full overflow-hidden rounded-[3px] bg-forest-800 text-left focus-visible:outline-stone-300 ${
                  showAll ? "lg:h-full" : "lg:h-[32rem]"
                }`}
              >
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 60vw, (min-width: 640px) 46vw, 92vw"
                  className="object-cover transition-transform duration-[1200ms] ease-settle group-hover:scale-[1.035]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgb(15_30_23/0.85)_0%,rgb(15_30_23/0.4)_24%,rgb(15_30_23/0)_46%)]"
                />
                {project.illustrative && (
                  <span className="absolute top-4 left-4 rounded-[2px] bg-forest-950/80 px-2.5 py-1 text-sm text-paper">
                    Illustrative
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 lg:p-6">
                  <span className="font-display text-2xl leading-tight">
                    {project.title}
                  </span>
                  <Expand className="mb-1 size-5 shrink-0" aria-hidden="true" />
                </span>
                <span className="sr-only">View larger image</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={lightboxRef}
        aria-label="Image viewer"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-forest-950 text-paper transition-opacity duration-300 starting:open:opacity-0"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-5 py-3 lg:px-8">
            <p aria-live="polite" className="tabular-nums text-sage-200">
              {visible.indexOf(current) + 1} of {visible.length}
            </p>
            <button
              type="button"
              aria-label="Close image viewer"
              onClick={() => lightboxRef.current?.close()}
              className="-mr-3 grid size-12 place-items-center"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>

          <div className="relative min-h-0 grow">
            <Image
              key={current.id}
              src={current.image}
              alt={current.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <div className="shell flex flex-col gap-5 py-5 sm:flex-row sm:items-center sm:justify-between lg:py-7">
            <div>
              <p className="font-display text-2xl leading-tight">
                {current.title}
              </p>
              <p className="mt-1.5 max-w-[60ch] text-sage-200">
                {current.description}
                {current.illustrative &&
                  ` Illustrative photo, not a completed ${business.shortName} project.`}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {visible.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() => step(-1)}
                    className="grid size-13 shrink-0 place-items-center rounded-[3px] border border-paper/40 transition-colors hover:bg-paper/10"
                  >
                    <ArrowLeft className="size-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => step(1)}
                    className="grid size-13 shrink-0 place-items-center rounded-[3px] border border-paper/40 transition-colors hover:bg-paper/10"
                  >
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </button>
                </>
              )}
              <EnquireLink
                serviceId={current.serviceId}
                onNavigate={() => lightboxRef.current?.close()}
                className={buttonClasses("stone", "grow")}
              >
                Ask about this
              </EnquireLink>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}
