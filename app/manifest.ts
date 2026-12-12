import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/deprecated",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#f7f7f5",
    icons: [
      {
        src: "/assets/atom-mark-favicon.png",
        type: "image/png",
      },
      {
        src: "/assets/atom-mark-favicon.png",
        type: "image/png",
      },
    ],
  };
}
