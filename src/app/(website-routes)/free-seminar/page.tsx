import type { Metadata } from "next";
import PageHeader from "@/app/pages/free-seminar/page-header/page-header";
import SeminarContent from "@/app/pages/free-seminar/seminar-content/seminar-content";
import SeminarImageWrap from "@/app/pages/free-seminar/seminar-image-wrap/seminar-image-wrap";
import Container from "@/components/container";
import LineShapes from "@/components/shapes/line-shapes";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "ফ্রি সেমিনার - ফেনী | Free Career Seminar in Feni",
  description:
    "ফেনীতে মুন আইটির ফ্রি ক্যারিয়ার সেমিনারে অংশ নিয়ে ইন্ডাস্ট্রি এক্সপার্টদের থেকে কোর্স কারিকুলাম, ফ্রিল্যান্সিং ও ক্যারিয়ার সম্পর্কে জানুন এবং এক্সপার্ট কাউন্সেলরের সাথে কথা বলে উপযুক্ত কোর্স বেছে নিন। Join a free career and freelancing seminar at Moon IT Feni.",
  path: "/free-seminar",
  keywords: [
    "ফেনীতে ফ্রি সেমিনার",
    "ফ্রিল্যান্সিং সেমিনার ফেনী",
    "free seminar Feni",
    "free freelancing seminar in Feni",
  ],
});

const FreeSeminar = () => {
  return (
    <>
      <PageHeader />

      <Container className="py-10 flex flex-col lg:flex-row gap-10 items-center relative">
        <LineShapes />
        <SeminarContent />
        <SeminarImageWrap />
      </Container>
    </>
  );
};

export default FreeSeminar;
