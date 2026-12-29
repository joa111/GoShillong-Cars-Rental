export type BrandLogoProps = {
  surface?: "paper" | "pine";
  variant?: "wordmark" | "header";
  className?: string;
};

/**
 * GoShillong brand wordmark; uses a crisp typographic lockup in the header and SVG wordmarks elsewhere.
 */
export function BrandLogo({
  surface = "paper",
  variant = "wordmark",
  className = "",
}: BrandLogoProps) {
  if (variant === "header") {
    const textTone = surface === "pine" ? "text-paper" : "text-pine";

    return (
      <span
        className={`inline-flex flex-col items-center leading-none select-none ${textTone} ${className}`.trim()}
      >
        <span className="font-display text-[23px] font-normal leading-[1.05] tracking-[-0.02em] md:text-[28px]">
          GoShillong
        </span>{" "}
        <span className="mt-[2px] font-sans text-[10px] font-medium uppercase leading-none tracking-[0.21em] md:text-[10.5px]">
          Cars Rental
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 88 8"
          fill="none"
          className="mt-[3px] h-[5px] w-[72px] text-rust md:h-[6px] md:w-[86px]"
        >
          <path
            d="M2 5.2C16 2.2 29 1.6 43 3.2C56 4.7 69 7.1 80 4.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="2.5 4.2"
          />
          <circle cx="84.5" cy="3.6" r="2.3" fill="currentColor" />
        </svg>
      </span>
    );
  }

  const src =
    surface === "pine" ? "/brand/logo-light.svg" : "/brand/logo.svg";

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt="GoShillong Cars Rental"
      width={1390}
      height={436}
      loading="lazy"
      className={className}
    />
  );
}
