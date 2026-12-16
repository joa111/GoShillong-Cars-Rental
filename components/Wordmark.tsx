import { site } from "@/lib/site";

export type WordmarkProps = {
  className?: string;
};

/**
 * Temporary Newsreader wordmark isolated in one component for easy SVG replacement later.
 */
export function Wordmark({ className = "" }: WordmarkProps) {
  return (
    <span
      className={`font-display text-22 font-medium tracking-[-0.02em] leading-none text-current ${className}`.trim()}
    >
      {site.shortName}
    </span>
  );
}
