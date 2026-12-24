import type { ReactNode } from "react";

export type SectionSurface = "paper" | "mist" | "pine";
export type SectionSpacing = "default" | "compact" | "none";

export type SectionProps = {
  id?: string;
  surface?: SectionSurface;
  transparent?: boolean;
  spacing?: SectionSpacing;
  ruled?: boolean;
  "aria-labelledby"?: string;
  "aria-label"?: string;
  "aria-busy"?: boolean;
  className?: string;
  children: ReactNode;
};

const surfaceClasses: Record<SectionSurface, string> = {
  paper: "bg-paper text-ink",
  mist: "bg-mist text-ink",
  pine: "bg-pine text-paper",
};

const transparentTextClasses: Record<SectionSurface, string> = {
  paper: "text-ink",
  mist: "text-ink",
  pine: "text-paper",
};

const spacingClasses: Record<SectionSpacing, string> = {
  default: "py-section",
  compact: "py-section-compact",
  none: "",
};

/**
 * Page section band enforcing palette surfaces, hairline dividers, and mobile-first vertical rhythm.
 */
export function Section({
  id,
  surface = "paper",
  transparent = false,
  spacing = "default",
  ruled = false,
  "aria-labelledby": ariaLabelledBy,
  "aria-label": ariaLabel,
  "aria-busy": ariaBusy,
  className = "",
  children,
}: SectionProps) {
  const ruleClass = ruled
    ? surface === "pine"
      ? "border-t border-rule-dark"
      : "border-t border-rule"
    : "";
  const surfaceClass = transparent
    ? transparentTextClasses[surface]
    : surfaceClasses[surface];

  return (
    <section
      id={id}
      data-surface={surface}
      aria-labelledby={ariaLabelledBy}
      aria-label={ariaLabel}
      aria-busy={ariaBusy}
      className={`${surfaceClass} ${spacingClasses[spacing]} ${ruleClass} ${className}`.trim()}
    >
      {children}
    </section>
  );
}
