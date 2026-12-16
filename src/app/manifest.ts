import type { MetadataRoute } from "next";

import { site } from "@/lib/brand";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.legalName}`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0a0b09",
    theme_color: "#0a0b09",
    icons: [
      {
        src: "/assets/brand/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/assets/brand/favicon-32.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
  };
}
