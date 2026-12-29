import { copy } from "@/lib/copy";
import { OG_CONTENT_TYPE, OG_IMAGE_SIZE, renderOgImage } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = copy.meta.meghalaya.title;
export const size = OG_IMAGE_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OpenGraphImage() {
  return renderOgImage({
    eyebrow: `${site.serviceArea} · ${site.hoursLabel}`,
    title: "Self-drive car rental in Meghalaya",
    subtitle: copy.meta.meghalaya.description,
    footerRight: site.name,
  });
}
