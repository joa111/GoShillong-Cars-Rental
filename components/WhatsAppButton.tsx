import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export type WhatsAppButtonVariant = "primary" | "secondary";
export type WhatsAppButtonSize = "default" | "large";

export type WhatsAppButtonProps = {
  carName?: string;
  label?: string;
  children?: ReactNode;
  variant?: WhatsAppButtonVariant;
  size?: WhatsAppButtonSize;
  onDark?: boolean;
  fullWidth?: boolean;
  showIcon?: boolean;
  className?: string;
};

function WhatsAppIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

/**
 * Direct WhatsApp action link styled as a rectangular button or sliding-underline secondary link.
 */
export function WhatsAppButton({
  carName,
  label = "WhatsApp",
  children,
  variant = "primary",
  size = "default",
  onDark = false,
  fullWidth = false,
  showIcon = true,
  className = "",
}: WhatsAppButtonProps) {
  const href = buildWhatsAppLink({ carName });
  const content = children ?? label;
  const trimmedCarName = carName?.trim();
  const labelText = typeof content === "string" ? content : label;
  const needsCarContext =
    Boolean(trimmedCarName) &&
    !labelText.toLowerCase().includes(trimmedCarName!.toLowerCase());
  const needsHeaderContext = !trimmedCarName && labelText.trim() === "WhatsApp";
  const srContext = needsCarContext ? (
    <span className="sr-only"> about {trimmedCarName}</span>
  ) : needsHeaderContext ? (
    <span className="sr-only"> — message {site.shortName}</span>
  ) : null;

  if (variant === "secondary") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`link-slide gap-2 text-14 font-medium ${onDark ? "text-paper" : "text-ink"} ${className}`.trim()}
      >
        {showIcon && <WhatsAppIcon />}
        <span>
          {content}
          {srContext}
        </span>
      </a>
    );
  }

  const primarySurface = onDark
    ? "bg-rust text-paper hover:bg-paper hover:text-ink active:bg-mist active:text-ink"
    : "bg-rust text-paper hover:bg-ink hover:text-paper active:bg-pine active:text-paper";

  const sizeClasses =
    size === "large"
      ? "min-h-14 px-6 py-4 text-17"
      : "min-h-12 px-5 py-3 text-14";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-button text-center font-medium leading-snug transition-colors duration-200 ease-sheet ${sizeClasses} ${primarySurface} ${fullWidth ? "w-full" : ""} ${className}`.trim()}
    >
      {showIcon && <WhatsAppIcon />}
      <span>
        {content}
        {srContext}
      </span>
    </a>
  );
}
