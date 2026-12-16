import type { ReactNode } from "react";

type LabelTag = "span" | "p" | "div" | "dt" | "h2";
type LabelTone = "muted" | "ink" | "rust" | "on-dark";

export type LabelProps = {
  as?: LabelTag;
  tone?: LabelTone;
  "aria-hidden"?: boolean;
  className?: string;
  children: ReactNode;
};

const toneClasses: Record<LabelTone, string> = {
  muted: "text-ink-2",
  ink: "text-ink",
  rust: "text-rust",
  "on-dark": "text-mist",
};

/**
 * Monospaced uppercase cartographic label for rates, distances, elevation, and step numbers.
 */
export function Label({
  as: Tag = "span",
  tone = "muted",
  "aria-hidden": ariaHidden,
  className = "",
  children,
}: LabelProps) {
  return (
    <Tag
      aria-hidden={ariaHidden}
      className={`font-mono text-12 font-normal uppercase tracking-[0.06em] leading-snug ${toneClasses[tone]} ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}
