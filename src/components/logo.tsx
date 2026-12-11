/**
 * Brand mark: the shield with crossed spade and fork from the company's own
 * logo, redrawn as a single-colour line mark to suit this palette.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M24 2C17 5 10 6.5 3 6.5V28c0 13 9 21.5 21 26 12-4.5 21-13 21-26V6.5C38 6.5 31 5 24 2Z" />
      <g transform="rotate(34 24 28)">
        <path d="M24 9c-3 2-4.2 5-4.2 9.5h8.4C28.2 14 27 11 24 9Z" fill="currentColor" />
        <path d="M24 18.5V45M21 45h6" />
      </g>
      <g transform="rotate(-34 24 28)">
        <path d="M19.5 9.5V16c0 2.5 2 4 4.5 4s4.5-1.5 4.5-4V9.5M24 9.5V45M21 45h6" />
      </g>
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoMark className="h-11 w-auto shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.6rem] tracking-[-0.01em]">AJH</span>{" "}
        <span className="mt-1 text-[0.8rem] tracking-[0.02em]">Landscapes</span>
      </span>
    </span>
  );
}
