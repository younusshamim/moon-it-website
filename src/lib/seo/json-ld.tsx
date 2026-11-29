import { getEffectivePrice } from "@/lib/utils/pricing";
import type { Course } from "@/types/course";
import { absoluteUrl, BUSINESS, DEFAULT_DESCRIPTION, SITE_URL } from "./site";

type JsonLdObject = Record<string, unknown>;

/** Renders structured data. `<` is escaped to prevent script injection. */
export const JsonLd = ({ data }: { data: JsonLdObject | JsonLdObject[] }) => (
  <script
    type="application/ld+json"
    // biome-ignore lint/security/noDangerouslySetInnerHtml: escaped JSON-LD payload
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(data).replace(/</g, "\\u003c"),
    }}
  />
);

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const postalAddress = (lang: "bn" | "en") => ({
  "@type": "PostalAddress",
  streetAddress:
    lang === "bn" ? BUSINESS.address.streetBn : BUSINESS.address.streetEn,
  addressLocality:
    lang === "bn" ? BUSINESS.address.localityBn : BUSINESS.address.localityEn,
  addressRegion:
    lang === "bn" ? BUSINESS.address.regionBn : BUSINESS.address.regionEn,
  postalCode: BUSINESS.address.postalCode,
  addressCountry: BUSINESS.address.country,
});

/** The institute as both an EducationalOrganization and a LocalBusiness. */
export const organizationJsonLd = (): JsonLdObject => ({
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  "@id": ORGANIZATION_ID,
  name: BUSINESS.nameEn,
  alternateName: [BUSINESS.nameBn, ...BUSINESS.alternateNames],
  url: SITE_URL,
  logo: absoluteUrl(BUSINESS.logo),
  image: absoluteUrl("/opengraph-image"),
  description: DEFAULT_DESCRIPTION,
  email: BUSINESS.email,
  telephone: BUSINESS.phones[0],
  contactPoint: BUSINESS.phones.map((telephone) => ({
    "@type": "ContactPoint",
    telephone,
    contactType: "admissions",
    areaServed: "BD",
    availableLanguage: ["Bengali", "English"],
  })),
  address: postalAddress("en"),
  ...(BUSINESS.geo && {
    geo: { "@type": "GeoCoordinates", ...BUSINESS.geo },
  }),
  ...(BUSINESS.mapUrl && { hasMap: BUSINESS.mapUrl }),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: BUSINESS.openingHours.days,
    opens: BUSINESS.openingHours.opens,
    closes: BUSINESS.openingHours.closes,
  },
  areaServed: BUSINESS.areaServed.map((name) => ({
    "@type": "AdministrativeArea",
    name,
  })),
  priceRange: "৳৳",
  currenciesAccepted: "BDT",
  knowsLanguage: ["bn", "en", "ja", "de", "ko", "ar"],
  sameAs: BUSINESS.sameAs,
});

export const websiteJsonLd = (): JsonLdObject => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: BUSINESS.nameEn,
  alternateName: [BUSINESS.nameBn, BUSINESS.shortNameEn, BUSINESS.shortNameBn],
  inLanguage: ["bn-BD", "en"],
  publisher: { "@id": ORGANIZATION_ID },
});

export const breadcrumbJsonLd = (
  items: { name: string; path: string }[],
): JsonLdObject => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const faqJsonLd = (
  faqs: { question: string; answer: string }[],
): JsonLdObject => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
});

/** All selectable prices of a course (the single price or every variation). */
const coursePrices = (course: Course) => {
  if (course.priceModel === "variations" && course.variations?.length) {
    return course.variations.map((variation) => ({
      name: variation.name,
      price: getEffectivePrice(variation.pricing),
    }));
  }
  return course.pricing
    ? [{ name: course.name, price: getEffectivePrice(course.pricing) }]
    : [];
};

/** Lowest current fee of a course in BDT, or `null` when it has no price. */
export const courseStartingFee = (course: Course) => {
  const fees = coursePrices(course).map(({ price }) =>
    price.isDiscountActive ? price.feeAfterDiscount : price.fee,
  );
  return fees.length ? Math.min(...fees) : null;
};

export const courseJsonLd = (
  course: Course,
  englishName: string,
): JsonLdObject => {
  const url = absoluteUrl(`/courses/${course.slug}`);
  const offers = coursePrices(course).map(({ name, price }) => ({
    "@type": "Offer",
    name,
    category: "Paid",
    price: price.isDiscountActive ? price.feeAfterDiscount : price.fee,
    priceCurrency: "BDT",
    availability: "https://schema.org/InStock",
    url,
    ...(price.isDiscountActive &&
      price.discount?.endDate && { priceValidUntil: price.discount.endDate }),
  }));

  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${url}#course`,
    name: course.name,
    alternateName: `${englishName} Course in Feni`,
    description: course.briefDescription,
    url,
    image: course.thumbnail,
    inLanguage: "bn",
    educationalCredentialAwarded: "Certificate",
    provider: { "@id": ORGANIZATION_ID },
    ...(course.curriculum?.length && {
      syllabusSections: course.curriculum.map((module) => ({
        "@type": "Syllabus",
        name: module.title,
        ...(module.topics?.length && {
          description: module.topics.join(", "),
        }),
      })),
      teaches: course.curriculum.map((module) => module.title),
    }),
    ...(offers.length && { offers }),
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Onsite",
      location: {
        "@type": "Place",
        name: BUSINESS.nameEn,
        address: postalAddress("en"),
      },
      ...(course.instructors?.length && {
        instructor: course.instructors.map((instructor) => ({
          "@type": "Person",
          name: instructor.name,
          image: instructor.picture,
        })),
      }),
    },
  };
};

export const courseListJsonLd = (courses: Course[]): JsonLdObject => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Courses at Moon IT Feni — মুন আইটি ফেনীর কোর্স সমূহ",
  itemListElement: courses.map((course, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: absoluteUrl(`/courses/${course.slug}`),
    name: course.name,
  })),
});
