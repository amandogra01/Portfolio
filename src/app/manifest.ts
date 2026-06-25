import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aman Dogra | Portfolio",
    short_name: "Aman Dogra",
    description:
      "Frontend developer and UI/UX designer crafting digital experiences.",
    start_url: "/",
    display: "standalone",
    background_color: "#0A0A0A",
    theme_color: "#0A0A0A",
  };
}
