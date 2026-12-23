export type BrandLogoProps = {
  surface?: "paper" | "pine";
  className?: string;
};

/**
 * GoShillong brand wordmark; uses logo-light.svg on dark pine surfaces.
 */
export function BrandLogo({
  surface = "paper",
  className = "",
}: BrandLogoProps) {
  const src =
    surface === "pine" ? "/brand/logo-light.svg" : "/brand/logo.svg";

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt="GoShillong Cars Rental"
      width={2006}
      height={1337}
      className={className}
    />
  );
}
