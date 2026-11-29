import type { Metadata } from "next";
import Address from "@/app/pages/contact/address/address";
import PageHeading from "@/components/page-heading";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "যোগাযোগ ও ঠিকানা - মুন আইটি ফেনী | Contact Moon IT Feni",
  description:
    "মুন আইটি ফেনী — শরিফা প্লাজা ৩য় তলা (জনতা ব্যাংকের উপরে), রেল গেইট, ফেনী সদর, ফেনী। ফোন: 01785-882381, 01820-008479। শনিবার - বৃহস্পতিবার সকাল ৯টা - রাত ৮টা। Moon IT address: Sharifa Plaza (3rd Floor), Rail Gate, Feni Sadar, Feni.",
  path: "/contact",
  keywords: [
    "মুন আইটি ঠিকানা",
    "মুন আইটি ফোন নাম্বার",
    "Moon IT Feni address",
    "Moon IT Feni phone number",
    "computer training center near Feni rail gate",
  ],
});

const Contact = () => {
  return (
    <>
      <PageHeading label="যোগাযোগ" />
      <Address />
    </>
  );
};

export default Contact;
