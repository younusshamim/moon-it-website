import type { Metadata } from "next";
import CategoryAndCourseWrapper from "@/app/pages/courses/category-and-course-wrapper/category-and-course-wrapper";
import TrustBar from "@/app/shared/affiliation/trust-bar";
import LocalSeoSection from "@/app/shared/local-seo/local-seo-section";
import Container from "@/components/container";
import PageHeading from "@/components/page-heading";
import { getCourses } from "@/data/course-list";
import { breadcrumbJsonLd, courseListJsonLd, JsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "ফেনীতে কম্পিউটার, ফ্রিল্যান্সিং ও ভাষা শিক্ষা কোর্স সমূহ | All Courses in Feni",
  description:
    "ফেনীতে গ্রাফিক ডিজাইন, ডিজিটাল মার্কেটিং, ওয়েব ডেভেলপমেন্ট, অটোক্যাড, অফিস অ্যাপ্লিকেশন, নেটওয়ার্কিং, স্পোকেন ইংলিশ, IELTS, জাপানিজ, জার্মান, কোরিয়ান ও আরবি ভাষা কোর্স এবং ১ বছর মেয়াদী ICT ও ফাইন আর্টস কোর্স। Browse every computer, freelancing and language course at Moon IT Feni with fees.",
  path: "/courses",
  keywords: [
    "ফেনীতে কোর্স সমূহ",
    "ফেনী কম্পিউটার কোর্স লিস্ট",
    "all computer courses in Feni",
    "course fee in Feni",
  ],
});

const Courses = async () => {
  const courses = await getCourses();

  return (
    <>
      <JsonLd
        data={[
          courseListJsonLd(courses),
          breadcrumbJsonLd([
            { name: "হোম", path: "/" },
            { name: "কোর্স সমূহ", path: "/courses" },
          ]),
        ]}
      />
      <PageHeading label="ফেনীতে কোর্স সমূহ" />
      <Container>
        <TrustBar className="-mt-2 mb-2" />
      </Container>
      <CategoryAndCourseWrapper courses={courses} />
      <LocalSeoSection courses={courses} />
    </>
  );
};

export default Courses;
