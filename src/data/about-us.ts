import { cachedFetch } from "@/sanity/lib/fetch";
import { ABOUT_US_QUERY } from "@/sanity/lib/queries";
import type { AboutUs } from "@/types/about-us";

/** Editable About Us content, or `null` before the singleton is created. */
export const getAboutUs = () =>
  cachedFetch<AboutUs | null>(ABOUT_US_QUERY, ["aboutUs"]);
