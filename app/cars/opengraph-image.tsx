import { copy } from "@/lib/copy";
import { OG_CONTENT_TYPE, OG_IMAGE_SIZE, renderOgImage } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = copy.meta.cars.title;
export const size = OG_IMAGE_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OpenGraphImage() {
  return renderOgImage({
    eyebrow: copy.fleet.label,
    title: copy.fleet.title,
    subtitle: copy.meta.cars.description,
    footerRight: site.name,
  });
}
