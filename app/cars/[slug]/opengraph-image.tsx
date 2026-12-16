import { getCarBySlug } from "@/lib/cars";
import { copy } from "@/lib/copy";
import { formatDailyRate } from "@/lib/format";
import { OG_CONTENT_TYPE, OG_IMAGE_SIZE, renderOgImage } from "@/lib/og";
import { site } from "@/lib/site";
import { CAR_CATEGORY_LABELS } from "@/types/car";

export const alt = "Car rental in Shillong | GoShillong";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const car = await getCarBySlug(slug);

  if (!car) {
    return renderOgImage({
      eyebrow: copy.fleet.label,
      title: copy.fleet.title,
      subtitle: copy.meta.cars.description,
      footerRight: site.name,
    });
  }

  const categoryLabel = CAR_CATEGORY_LABELS[car.category];
  const eyebrow =
    car.seats !== null ? `${categoryLabel} · ${car.seats} seats` : categoryLabel;
  const rateText = formatDailyRate(car.dailyRate);

  return renderOgImage({
    eyebrow,
    title: car.name,
    subtitle: car.summary,
    footerRight: rateText,
  });
}
