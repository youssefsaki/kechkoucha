import { cn } from "@/lib/utils";

interface KechkouchaSymbolProps {
  className?: string;
  title?: string;
}

/**
 * Petroglyph Kechkoucha mark — transparent and drawn to match the reference:
 * chunky base, narrow leg cutout, wide raised arms, floating head, five-ray crown.
 */
export function KechkouchaSymbol({
  className,
  title = "Kechkoucha",
}: KechkouchaSymbolProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("inline-block", className)}
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      <g fill="currentColor" stroke="currentColor">
        {/* Platform */}
        <rect x="5" y="86.5" width="90" height="10" rx="2.8" stroke="none" />

        {/* Torso with the small rounded leg cutout */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          stroke="none"
          d="M38.5 86.5 42.3 47.8c.25-2.8 2.2-4.8 5-4.8h5.4c2.8 0 4.75 2 5 4.8l3.8 38.7H38.5Zm8.8 0V75.2c0-3.25 2.15-5.9 4.7-5.9s4.7 2.65 4.7 5.9v11.3h-9.4Z"
        />

        {/* Wide raised arms, attached close to the shoulders */}
        <path
          d="M43.3 55.5C31.8 56.2 21.2 48 20 34.2"
          strokeWidth="12.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M56.7 55.5C68.2 56.2 78.8 48 80 34.2"
          strokeWidth="12.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Head */}
        <circle cx="50" cy="29.8" r="8.9" stroke="none" />

        {/* Crown arc and five blocky rays */}
        <path
          d="M36 24.6C37.2 16.4 42.8 12.1 50 12.1s12.8 4.3 14 12.5"
          strokeWidth="6.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path d="M50 12.3V3.8" strokeWidth="6.4" strokeLinecap="round" />
        <path d="M42.2 14.6 38.4 6.8" strokeWidth="6.4" strokeLinecap="round" />
        <path d="M57.8 14.6 61.6 6.8" strokeWidth="6.4" strokeLinecap="round" />
        <path d="M36.2 20.2 28.9 16" strokeWidth="6.4" strokeLinecap="round" />
        <path d="M63.8 20.2 71.1 16" strokeWidth="6.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}
