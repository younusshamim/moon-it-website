import type { Metadata } from "next";
import Mentors from "@/app/pages/about-us/mentors/mentors";
import AboutUsComp from "@/app/shared/about-us/about-us";
import Logos from "@/app/shared/logos/logos";
import PageHeading from "@/components/page-heading";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "আমাদের সম্পর্কে - মুন আইটি ফেনী | About Moon IT Training Institute, Feni",
  description:
    "মুন আইটি ট্রেনিং ইনস্টিটিউট ফেনীর বাংলাদেশ কারিগরি শিক্ষা বোর্ড (BTEB কোড- ৬৯০৩২) ও শিক্ষা মন্ত্রণালয় অনুমোদিত কম্পিউটার ও ভাষা শিক্ষা প্রতিষ্ঠান। আমাদের অভিজ্ঞ মেন্টর, অর্জন ও যাত্রা সম্পর্কে জানুন। Learn about Moon IT, a government-approved IT and language training institute in Feni, Bangladesh.",
  path: "/about-us",
  keywords: [
    "মুন আইটি সম্পর্কে",
    "about Moon IT Feni",
    "BTEB approved institute Feni",
  ],
});

const AboutUs = () => {
  return (
    <>
      <PageHeading label="আমাদের সম্পর্কে" />
      <AboutUsComp />
      <Logos />
      {/* <BTEBCertified /> */}
      <Mentors />
      {/* <Gallery /> */}
    </>
  );
};

export default AboutUs;
