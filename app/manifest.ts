import type { MetadataRoute } from "next";
import { copy } from "@/lib/copy";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: copy.meta.home.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F2EFE6",
    theme_color: "#1E3A2F",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
