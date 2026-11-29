import type { MetadataRoute } from "next";
import { getCourseSitemapEntries } from "@/data/course-list";
import { absoluteUrl } from "@/lib/seo/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const courses = await getCourseSitemapEntries();

  // Pages that list courses change whenever any course changes.
  const latestCourseEdit = courses.reduce<string | undefined>(
    (latest, course) =>
      !latest || course._updatedAt > latest ? course._updatedAt : latest,
    undefined,
  );

  const courseEntries: MetadataRoute.Sitemap = courses.map((course) => ({
    url: absoluteUrl(`/courses/${course.slug}`),
    lastModified: course._updatedAt,
    changeFrequency: "weekly",
    priority: 0.9,
    ...(course.thumbnail && { images: [course.thumbnail] }),
  }));

  return [
    {
      url: absoluteUrl("/"),
      lastModified: latestCourseEdit,
      changeFrequency: "weekly",
      priority: 1,
      images: [absoluteUrl("/opengraph-image")],
    },
    {
      url: absoluteUrl("/courses"),
      lastModified: latestCourseEdit,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...courseEntries,
    {
      url: absoluteUrl("/free-seminar"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/about-us"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.6 },
    {
      url: absoluteUrl("/photo-gallery"),
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];
}
