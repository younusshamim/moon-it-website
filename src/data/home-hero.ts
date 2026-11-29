import { cachedFetch } from "@/sanity/lib/fetch";
import { HOME_HERO_QUERY } from "@/sanity/lib/queries";
import type { HomeHero } from "@/types/home-hero";

/** Editable home hero content, or `null` before the singleton is created. */
export const getHomeHero = () =>
  cachedFetch<HomeHero | null>(HOME_HERO_QUERY, ["homeHero"]);
