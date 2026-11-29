import Link from "next/link";
import Container from "@/components/container";
import GradientText from "@/components/gradient-text";
import { courseEnglishName } from "@/lib/seo/course-seo";
import { BUSINESS, fullAddressBn, fullAddressEn } from "@/lib/seo/site";
import type { Course } from "@/types/course";

/**
 * Bilingual (Bangla + English) local content block. Gives search engines
 * crawlable text that ties every course to Feni, plus internal links to each
 * course page.
 */
const LocalSeoSection = ({ courses }: { courses: Course[] }) => {
  return (
    <section className="py-14">
      <Container className="flex flex-col gap-8">
        <h2 className="text-center text-3xl font-extrabold text-foreground-dark lg:text-4xl">
          ফেনীতে কম্পিউটার ও <GradientText>ভাষা শিক্ষা</GradientText>
        </h2>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-3 rounded-card bg-background2 p-6 leading-relaxed">
            <h3 className="text-xl font-bold text-foreground-dark">
              কেন ফেনীতে মুন আইটি?
            </h3>
            <p>
              {BUSINESS.nameBn} ফেনী সদরের রেল গেইটে অবস্থিত বৃহত্তর ফেনী ও নোয়াখালীর
              সর্বোচ্চ আসন ও ডিপার্টমেন্ট সমৃদ্ধ কম্পিউটার ও ভাষা শিক্ষা প্রতিষ্ঠান। বাংলাদেশ
              কারিগরি শিক্ষা বোর্ড (BTEB) ও শিক্ষা মন্ত্রণালয় অনুমোদিত এই প্রতিষ্ঠানে অভিজ্ঞ
              মেন্টরদের কাছে হাতে-কলমে গ্রাফিক ডিজাইন, ডিজিটাল মার্কেটিং, ফ্রিল্যান্সিং, ওয়েব
              ডেভেলপমেন্ট, অটোক্যাড, স্পোকেন ইংলিশ, IELTS, জাপানিজ ও জার্মান ভাষা শিখতে
              পারবেন। ফেনী সদর, দাগনভূঞা, সোনাগাজী, ছাগলনাইয়া, পরশুরাম ও ফুলগাজী থেকে
              শিক্ষার্থীরা নিয়মিত এখানে ক্লাস করেন।
            </p>
            <p className="text-sm text-muted-foreground">
              ঠিকানা: {fullAddressBn}
            </p>
          </div>

          <div
            lang="en"
            className="flex flex-col gap-3 rounded-card bg-background2 p-6 leading-relaxed font-sans"
          >
            <h3 className="text-xl font-bold text-foreground-dark">
              Computer & Language Training Institute in Feni
            </h3>
            <p>
              {BUSINESS.nameEn} is a government-approved (BTEB) computer,
              freelancing and language training center at Rail Gate, Feni Sadar.
              Students from Feni, Daganbhuiyan, Sonagazi, Chhagalnaiya,
              Parshuram, Fulgazi and Noakhali join our hands-on courses in
              graphic design, digital marketing, web development, AutoCAD,
              office applications, networking, spoken English, IELTS, Japanese,
              German, Korean and Arabic — taught by experienced mentors with an
              updated curriculum.
            </p>
            <p className="text-sm text-muted-foreground">
              Address: {fullAddressEn} · Phone:{" "}
              {BUSINESS.phonesDisplay.join(", ")}
            </p>
          </div>
        </div>

        {courses.length > 0 && (
          <nav aria-label="Courses in Feni">
            <h3 className="mb-3 text-center text-lg font-bold text-foreground-dark">
              ফেনীতে আমাদের কোর্স সমূহ · Our courses in Feni
            </h3>
            <ul className="flex flex-wrap justify-center gap-2">
              {courses.map((course) => (
                <li key={course.slug}>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="inline-block rounded-full border border-muted px-3 py-1 text-sm transition-colors hover:border-primary hover:text-primary"
                    title={`${courseEnglishName(course)} course in Feni`}
                  >
                    {course.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </Container>
    </section>
  );
};

export default LocalSeoSection;
