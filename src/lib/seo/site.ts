/**
 * Single source of truth for the business details used in metadata and
 * structured data. Keep NAP (name, address, phone) identical to the Google
 * Business Profile, Facebook page and any directory listing — consistent NAP
 * is one of the strongest local-ranking signals.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_BASE_URL || "https://www.moonitfeni.com"
).replace(/\/$/, "");

export const absoluteUrl = (path = "/") =>
  path.startsWith("http")
    ? path
    : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const BUSINESS = {
  nameBn: "মুন আইটি ট্রেনিং ইনস্টিটিউট",
  nameEn: "Moon IT Training Institute",
  shortNameBn: "মুন আইটি",
  shortNameEn: "Moon IT",
  alternateNames: [
    "Moon IT",
    "MoonIT",
    "Moon IT Feni",
    "Moon IT Training Institute Feni",
    "মুন আইটি",
    "মুন আইটি ফেনী",
    "মুন আইটি ট্রেনিং ইনস্টিটিউট",
    "Moon Language Club",
  ],
  phones: ["+8801785882381", "+8801820008479"],
  phonesDisplay: ["01785-882381", "01820-008479"],
  email: "moon69032@gmail.com",
  address: {
    streetBn: "শরিফা প্লাজা ৩য় তলা (জনতা ব্যাংকের উপরে), রেল গেইট",
    streetEn: "Sharifa Plaza, 3rd Floor (Above Janata Bank), Rail Gate",
    localityBn: "ফেনী সদর",
    localityEn: "Feni Sadar",
    regionBn: "ফেনী",
    regionEn: "Feni",
    postalCode: "3900",
    country: "BD",
  },
  /**
   * Exact coordinates of the office. Copy them from the Google Business Profile
   * pin (right-click the pin in Google Maps → the first menu item). Leave `null`
   * rather than guessing — a wrong pin hurts local ranking.
   */
  geo: { latitude: 23.015235320917554, longitude: 91.40031077304427 } as {
    latitude: number;
    longitude: number;
  } | null,
  /** Google Maps share link of the office (optional, improves local signals). */
  mapUrl:
    "https://www.google.com/maps/place/Moon+IT+Training+Institute/@23.0152339,91.3977389,17z/data=!3m1!4b1!4m6!3m5!1s0x3753684b64dd2ec3:0xc39e07ab1aba2ef5!8m2!3d23.0152339!4d91.4003138!16s%2Fg%2F11g9nm25gv?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
  openingHours: {
    days: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
    opens: "09:00",
    closes: "20:00",
  },
  areaServed: [
    "Feni",
    "Feni Sadar",
    "Daganbhuiyan",
    "Sonagazi",
    "Chhagalnaiya",
    "Parshuram",
    "Fulgazi",
    "Noakhali",
    "Chattogram Division",
  ],
  sameAs: [
    "https://www.facebook.com/moon69032",
    "https://www.youtube.com/@MoonITFeni",
  ],
  logo: "/logo/logo.png",
} as const;

export const fullAddressBn = `${BUSINESS.address.streetBn}, ${BUSINESS.address.localityBn}, ${BUSINESS.address.regionBn}।`;
export const fullAddressEn = `${BUSINESS.address.streetEn}, ${BUSINESS.address.localityEn}, ${BUSINESS.address.regionEn} ${BUSINESS.address.postalCode}, Bangladesh`;

/** Site-wide keywords (Bangla + English) targeting Feni searches. */
export const SITE_KEYWORDS = [
  // Brand
  "Moon IT",
  "Moon IT Feni",
  "Moon IT Training Institute",
  "MoonIT Feni",
  "মুন আইটি",
  "মুন আইটি ফেনী",
  "মুন আইটি ট্রেনিং ইনস্টিটিউট",
  // English local intent
  "computer training center in Feni",
  "best computer training institute in Feni",
  "IT training institute Feni",
  "computer course in Feni",
  "language course in Feni",
  "freelancing course in Feni",
  "graphic design course in Feni",
  "digital marketing course in Feni",
  "web development course in Feni",
  "AutoCAD course in Feni",
  "spoken English course in Feni",
  "IELTS coaching in Feni",
  "Japanese language course in Feni",
  "German language course in Feni",
  "BTEB approved training center Feni",
  "computer training Noakhali",
  // Bangla local intent
  "ফেনীতে কম্পিউটার ট্রেনিং",
  "ফেনী কম্পিউটার ট্রেনিং সেন্টার",
  "ফেনীর সেরা কম্পিউটার ট্রেনিং ইনস্টিটিউট",
  "ফেনী আইটি ট্রেনিং",
  "ফেনীতে কম্পিউটার কোর্স",
  "ফেনীতে গ্রাফিক ডিজাইন কোর্স",
  "ফেনীতে ডিজিটাল মার্কেটিং কোর্স",
  "ফেনীতে ফ্রিল্যান্সিং কোর্স",
  "ফেনীতে ওয়েব ডিজাইন কোর্স",
  "ফেনীতে অটোক্যাড কোর্স",
  "ফেনীতে স্পোকেন ইংলিশ",
  "ফেনীতে আইইএলটিএস কোচিং",
  "ফেনীতে জাপানিজ ভাষা শিক্ষা",
  "ফেনীতে জার্মান ভাষা শিক্ষা",
  "ফেনী ভাষা শিক্ষা কেন্দ্র",
  "কারিগরি শিক্ষা বোর্ড অনুমোদিত ট্রেনিং সেন্টার ফেনী",
];

export const DEFAULT_TITLE =
  "মুন আইটি ফেনী - ফেনীর সেরা কম্পিউটার ও ভাষা শিক্ষা প্রতিষ্ঠান | Moon IT - Best Computer & Language Training Institute in Feni";

export const DEFAULT_DESCRIPTION =
  "মুন আইটি ফেনীর সর্বোচ্চ আসন ও ডিপার্টমেন্ট সমৃদ্ধ কারিগরি শিক্ষা বোর্ড অনুমোদিত কম্পিউটার ও ভাষা ট্রেনিং ইনস্টিটিউট। গ্রাফিক ডিজাইন, ডিজিটাল মার্কেটিং, ওয়েব ডেভেলপমেন্ট, অটোক্যাড, স্পোকেন ইংলিশ, IELTS, জাপানিজ ও জার্মান ভাষা কোর্স। Moon IT is the leading computer, freelancing & language training institute in Feni, Bangladesh. ☎ 01785-882381";
