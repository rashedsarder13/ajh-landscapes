import type { ComponentProps } from "react";

const base =
  "inline-flex min-h-13 items-center justify-center gap-2.5 whitespace-nowrap rounded-[3px] px-7 py-3.5 text-center font-medium leading-tight transition-colors duration-300";

const variants = {
  /** For dark backgrounds and photographs. */
  stone: "bg-stone-300 text-forest-950 hover:bg-paper",
  /** For light backgrounds. */
  forest: "bg-forest-800 text-paper hover:bg-forest-950",
  outlineLight: "border border-paper/50 text-paper hover:border-paper hover:bg-paper/10",
  outlineDark: "border border-forest-800/35 text-forest-900 hover:border-forest-800 hover:bg-forest-800/5",
} as const;

export type ButtonVariant = keyof typeof variants;

export function buttonClasses(variant: ButtonVariant, className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

type Props = ComponentProps<"a"> & { variant: ButtonVariant; external?: boolean };

export function ButtonLink({ variant, external, className, children, ...props }: Props) {
  return (
    <a
      className={buttonClasses(variant, className)}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
