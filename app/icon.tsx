import { renderBrandIcon } from "@/lib/og";

const ICON_SIZES = [32, 192, 512] as const;

export function generateImageMetadata() {
  return ICON_SIZES.map((dimension) => ({
    id: String(dimension),
    size: { width: dimension, height: dimension },
    contentType: "image/png",
  }));
}

export default async function Icon({
  id,
}: {
  id: Promise<string | number>;
}) {
  const iconId = Number(await id);
  const dimension = ICON_SIZES.includes(iconId as (typeof ICON_SIZES)[number])
    ? iconId
    : 32;
  return renderBrandIcon(dimension);
}
