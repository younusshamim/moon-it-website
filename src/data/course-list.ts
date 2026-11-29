import { cache } from "react";
import { cachedFetch } from "@/sanity/lib/fetch";
import {
  COURSE_BY_SLUG_QUERY,
  COURSE_OPTIONS_QUERY,
  COURSE_SITEMAP_QUERY,
  COURSE_SLUGS_QUERY,
  COURSES_QUERY,
} from "@/sanity/lib/queries";
import type { Course, CourseOption } from "@/types/course";

/** All courses (card fields), ordered for grids and the home carousel. */
export const getCourses = () =>
  cachedFetch<Course[]>(COURSES_QUERY, ["course"]);

/**
 * Full course for the detail page, or `null` when the slug is unknown.
 * Memoized per request: the page and `generateMetadata` both call it.
 */
export const getCourseBySlug = cache((slug: string) =>
  cachedFetch<Course | null>(
    COURSE_BY_SLUG_QUERY,
    // The query dereferences instructors, so their edits must refresh it too.
    ["course", "instructor"],
    { slug },
  ),
);

/** Lightweight list for the admission + seminar dropdowns. */
export const getCourseOptions = () =>
  cachedFetch<CourseOption[]>(COURSE_OPTIONS_QUERY, ["course"]);

/** Course slugs for generateStaticParams and the sitemap. */
export const getCourseSlugs = async (): Promise<string[]> => {
  const rows = await cachedFetch<{ slug: string }[]>(COURSE_SLUGS_QUERY, [
    "course",
  ]);
  return rows.map((row) => row.slug);
};

/** Slug, last edit and thumbnail of every course for the sitemap. */
export const getCourseSitemapEntries = () =>
  cachedFetch<{ slug: string; _updatedAt: string; thumbnail?: string }[]>(
    COURSE_SITEMAP_QUERY,
    ["course"],
  );
