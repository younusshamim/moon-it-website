import type { Metadata } from "next";
import { BUSINESS, SITE_KEYWORDS } from "./site";

export const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Moon IT Training Institute, Feni — মুন আইটি ট্রেনিং ইনস্টিটিউট, ফেনী",
};

type PageSeo = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: { url: string; alt?: string; width?: number; height?: number };
  /** Skip the "| Moon IT Feni" suffix (title already contains the brand). */
  absoluteTitle?: boolean;
};

/**
 * Per-page metadata with canonical URL and full Open Graph / Twitter tags.
 * A page's `openGraph` replaces the layout's, so every field is set here.
 */
export const pageMetadata = ({
  title,
  description,
  path,
  keywords = [],
  image,
  absoluteTitle,
}: PageSeo): Metadata => {
  // Only the generated default image has known dimensions.
  const images = [image ?? DEFAULT_OG_IMAGE];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [...keywords, ...SITE_KEYWORDS],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: `${BUSINESS.nameBn} | ${BUSINESS.nameEn}`,
      locale: "bn_BD",
      alternateLocale: ["en_US"],
      url: path,
      title,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map((img) => img.url),
    },
  };
};
