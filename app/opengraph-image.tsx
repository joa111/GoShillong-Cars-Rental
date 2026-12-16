import { copy } from "@/lib/copy";
import { OG_CONTENT_TYPE, OG_IMAGE_SIZE, renderOgImage } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = copy.meta.home.title;
export const size = OG_IMAGE_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Self-drive car rental",
    title: copy.hero.title,
    subtitle: copy.meta.home.description,
    footerRight: site.name,
  });
}
