import type { Metadata } from "next";
import Gallery from "@/app/pages/about-us/gallery/gallery";
import PageHeading from "@/components/page-heading";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "ফটো গ্যালারী - মুন আইটি ফেনী | Photo Gallery",
  description:
    "মুন আইটি ফেনীর ক্লাসরুম, শিক্ষার্থী, প্রোগ্রাম, সেমিনার, ট্যুর ও বিদায় অনুষ্ঠানের ছবি। Photos of classes, students and events at Moon IT Training Institute, Feni.",
  path: "/photo-gallery",
});

const PhotoGallery = () => {
  return (
    <>
      <PageHeading label="ফটো গ্যালারী" />
      <Gallery />
    </>
  );
};

export default PhotoGallery;
