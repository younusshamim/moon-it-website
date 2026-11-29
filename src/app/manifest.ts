import type { MetadataRoute } from "next";
import { BUSINESS } from "@/lib/seo/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BUSINESS.nameBn} | ${BUSINESS.nameEn}`,
    short_name: BUSINESS.shortNameEn,
    description:
      "ফেনীর সেরা কম্পিউটার ও ভাষা শিক্ষা প্রতিষ্ঠান — Computer & language training institute in Feni.",
    lang: "bn",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1d4ed8",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
