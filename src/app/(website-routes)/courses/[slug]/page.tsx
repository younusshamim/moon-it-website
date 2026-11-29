import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseAbout from "@/app/pages/course-details/course-about/course-about";
import CourseCurriculum from "@/app/pages/course-details/course-curriculum/course-curriculum";
import CourseFaq from "@/app/pages/course-details/course-faq/course-faq";
import CourseHero from "@/app/pages/course-details/course-hero/course-hero";
import CourseInstructors from "@/app/pages/course-details/course-instructors/course-instructors";
import { categoryList } from "@/data/categories";
import { getCourseBySlug, getCourseSlugs } from "@/data/course-list";
import {
  courseEnglishName,
  courseFaqs,
  courseKeywords,
  courseSeoDescription,
  courseSeoTitle,
} from "@/lib/seo/course-seo";
import {
  breadcrumbJsonLd,
  courseJsonLd,
  faqJsonLd,
  JsonLd,
} from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

type PropsTypes = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getCourseSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PropsTypes): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) return {};

  return pageMetadata({
    title: courseSeoTitle(course),
    description: courseSeoDescription(course),
    path: `/courses/${course.slug}`,
    keywords: courseKeywords(course),
    absoluteTitle: true, // the title already names Moon IT and Feni
    image: course.thumbnail
      ? {
          url: course.thumbnail,
          alt: `${course.name} কোর্স ফেনী - ${courseEnglishName(course)} course in Feni`,
        }
      : undefined,
  });
}

const Course = async ({ params }: PropsTypes) => {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) {
    return notFound();
  }

  const categoryLabel = categoryList.find(
    (category) => category.name === course.category,
  )?.label;

  const faqs = courseFaqs(course);

  return (
    <>
      <JsonLd
        data={[
          courseJsonLd(course, courseEnglishName(course)),
          breadcrumbJsonLd([
            { name: "হোম", path: "/" },
            { name: "কোর্স সমূহ", path: "/courses" },
            { name: course.name, path: `/courses/${course.slug}` },
          ]),
          faqJsonLd(faqs),
        ]}
      />
      <CourseHero course={course} categoryLabel={categoryLabel} />
      <CourseAbout course={course} />
      {course.curriculum && <CourseCurriculum curriculum={course.curriculum} />}
      {course.instructors && (
        <CourseInstructors instructors={course.instructors} />
      )}
      <CourseFaq faqs={faqs} />
    </>
  );
};

export default Course;
