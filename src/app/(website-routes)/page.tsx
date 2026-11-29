import type { Metadata } from "next";
import { getCourses } from "@/data/course-list";
import { getHomeHero } from "@/data/home-hero";
import { pageMetadata } from "@/lib/seo/metadata";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/seo/site";
import AffilietedBy from "../pages/home/affilieted-by/affilieted-by";
import Courses from "../pages/home/courses/courses";
import FreeSeminar from "../pages/home/free-seminar/free-seminar";
import HeroImageWrapper from "../pages/home/hero-image-wrapper/hero-image-wrapper";
import HeroSection from "../pages/home/hero-section/hero-section";
import Services from "../pages/home/services/services";
import AboutUs from "../shared/about-us/about-us";
import LocalSeoSection from "../shared/local-seo/local-seo-section";
import Logos from "../shared/logos/logos";
import Navbar from "../shared/navbar/navbar";

export const metadata: Metadata = pageMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

export default async function Home() {
  const [courses, hero] = await Promise.all([getCourses(), getHomeHero()]);

  return (
    <>
      <HeroImageWrapper>
        <Navbar />
        <HeroSection data={hero} />
        {/* <ServiceOverview /> */}
        <AffilietedBy />
      </HeroImageWrapper>

      <Courses courses={courses} />
      <Services />
      <AboutUs />
      <Logos />
      <LocalSeoSection courses={courses} />
      <FreeSeminar />
    </>
  );
}
