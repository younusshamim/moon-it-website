import type { CategoryName } from "@/data/categories";
import { convertToBanglaNumber } from "@/lib/utils";
import type { Course } from "@/types/course";
import { courseStartingFee } from "./json-ld";
import { BUSINESS, fullAddressBn, fullAddressEn } from "./site";

/**
 * English course names for the current catalogue. Editors can override any of
 * these (or name a new course) with the "English Name" field in Studio; courses
 * missing from both fall back to a title-cased slug.
 */
const ENGLISH_NAMES: Record<string, string> = {
  "graphic-design-with-freelancing": "Professional Graphic Design with AI",
  "digital-marketing-with-freelancing": "Digital Marketing with Freelancing",
  "autocad-2d-3d": "AutoCAD 2D & 3D",
  "computer-office-application-data-entry":
    "Computer Office Application & Data Entry",
  "computer-it-support-services": "Computer IT Support Services",
  "web-design-and-development": "Web Design & Development",
  "networking-ccna-mtcna": "Networking (CCNA, MTCNA)",
  "spoken-english": "Spoken English",
  "cd-ielts": "Computer-Delivered IELTS Preparation",
  "japanese-language": "Japanese Language",
  "german-language": "German Language",
  "italian-language": "Italian Language",
  "arabic-language": "Arabic Language",
  "korean-language": "Korean Language",
  "computer-technology-ict": "Computer Technology (ICT) — 1 Year",
  "fine-arts-technology": "Fine Arts Technology — 1 Year",
  "computer-science-technology":
    "Computer Science Technology (Industrial Attachment)",
  "data-telecommunication-network-technology":
    "Data Telecommunication & Network Technology",
  "civil-technology": "Civil Technology",
  "architecture-interior-technology": "Architecture & Interior Technology",
};

export const CATEGORY_LABELS_EN: Record<CategoryName, string> = {
  "it-course": "Professional IT & Computer Course",
  "language-course": "Language Course",
  "one-year-course": "Advanced Certificate Course",
  "industrial-course": "Diploma Industrial Training",
};

const titleCase = (slug: string) =>
  slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export const courseEnglishName = (course: Course) =>
  course.nameEn?.trim() || ENGLISH_NAMES[course.slug] || titleCase(course.slug);

/** Strip a trailing "কোর্স"/"Course" so suffixes never read "Course Course". */
const withoutCourseWord = (name: string) =>
  name.replace(/\s*(কোর্স|course)\s*$/i, "").trim();

export const courseSeoTitle = (course: Course) => {
  if (course.seoTitle?.trim()) return course.seoTitle.trim();
  const bn = withoutCourseWord(course.name);
  const en = withoutCourseWord(courseEnglishName(course));
  return `${bn} কোর্স ফেনী | ${en} Course in Feni - Moon IT`;
};

const feeTextBn = (fee: number | null) =>
  fee ? ` কোর্স ফি মাত্র ৳${convertToBanglaNumber(fee)}।` : "";

export const courseSeoDescription = (course: Course) => {
  if (course.seoDescription?.trim()) return course.seoDescription.trim();
  const en = courseEnglishName(course);
  const fee = courseStartingFee(course);
  const brief = course.briefDescription.trim().replace(/[।.]?$/, "।");
  return `ফেনীতে ${course.name} কোর্স — ${brief}${feeTextBn(fee)} Learn ${en} in Feni at Moon IT. ☎ ${BUSINESS.phonesDisplay[0]}`;
};

export const courseKeywords = (course: Course) => {
  const bn = withoutCourseWord(course.name);
  const en = withoutCourseWord(courseEnglishName(course));
  return [
    ...(course.seoKeywords ?? []),
    `${bn} কোর্স`,
    `ফেনীতে ${bn} কোর্স`,
    `${bn} কোর্স ফেনী`,
    `${bn} শিখুন ফেনীতে`,
    `ফেনীর সেরা ${bn} ট্রেনিং সেন্টার`,
    `${bn} কোর্স ফি`,
    `${en} course`,
    `${en} course in Feni`,
    `${en} training in Feni`,
    `best ${en} training center in Feni`,
    `${en} course fee in Feni`,
    `${en} course Bangladesh`,
    `${en} course Noakhali`,
    "Moon IT Feni",
    "মুন আইটি ফেনী",
  ];
};

export type Faq = { question: string; answer: string };

/**
 * Bilingual FAQs for a course page. Editor-written FAQs from Studio come first;
 * the generated ones are built only from facts already in the course data.
 */
export const courseFaqs = (course: Course): Faq[] => {
  const en = courseEnglishName(course);
  const fee = courseStartingFee(course);
  const faqs: Faq[] = [...(course.faqs ?? [])];

  faqs.push({
    question: `ফেনীতে ${course.name} কোর্স কোথায় করা যায়?`,
    answer: `ফেনীতে ${course.name} কোর্স করতে পারেন ${BUSINESS.nameBn}-এ। ঠিকানা: ${fullAddressBn} যোগাযোগ: ${BUSINESS.phonesDisplay.join(", ")}।`,
  });

  if (fee) {
    faqs.push({
      question: `মুন আইটি ফেনীতে ${course.name} কোর্সের ফি কত?`,
      answer: `${course.name} কোর্সের ফি বর্তমানে ৳${convertToBanglaNumber(fee)} থেকে শুরু। চলমান ডিসকাউন্ট ও কিস্তির বিস্তারিত জানতে কল করুন ${BUSINESS.phonesDisplay[0]} নম্বরে।`,
    });
  }

  if (course.isAffiliated) {
    faqs.push({
      question: `${course.name} কোর্স শেষে কি সরকারি সার্টিফিকেট পাওয়া যাবে?`,
      answer:
        "হ্যাঁ। মুন আইটি বাংলাদেশ কারিগরি শিক্ষা বোর্ড (BTEB কোড- ৬৯০৩২) অনুমোদিত প্রতিষ্ঠান, এই কোর্সের সার্টিফিকেট সরকার স্বীকৃত ও জাতীয়ভাবে গ্রহণযোগ্য।",
    });
  }

  faqs.push({
    question: `Where can I learn ${en} in Feni?`,
    answer: `You can join the ${en} course at ${BUSINESS.nameEn}, ${fullAddressEn}. Call ${BUSINESS.phonesDisplay.join(" or ")} for admission.`,
  });

  if (fee) {
    faqs.push({
      question: `What is the ${en} course fee in Feni?`,
      answer: `The ${en} course at Moon IT Feni currently starts from ৳${fee.toLocaleString("en-US")} (BDT). Call ${BUSINESS.phonesDisplay[0]} for current discounts and installment options.`,
    });
  }

  return faqs;
};
