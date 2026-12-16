import { copy } from "@/lib/copy";
import { OG_CONTENT_TYPE, OG_IMAGE_SIZE, renderOgImage } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = copy.meta.contact.title;
export const size = OG_IMAGE_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OpenGraphImage() {
  return renderOgImage({
    eyebrow: `${copy.contact.title} · ${site.hoursLabel}`,
    title: copy.meta.contact.title,
    subtitle: copy.meta.contact.description,
    footerRight: site.name,
  });
}
