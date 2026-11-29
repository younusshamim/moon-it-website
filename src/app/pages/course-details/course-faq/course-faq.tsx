import { FaChevronDown } from "react-icons/fa6";
import Container from "@/components/container";
import GradientText from "@/components/gradient-text";
import type { Faq } from "@/lib/seo/course-seo";

/**
 * Native <details> keeps every answer in the HTML, so search engines read the
 * same text that the FAQPage structured data describes.
 */
const CourseFaq = ({ faqs }: { faqs: Faq[] }) => {
  if (!faqs.length) return null;

  return (
    <Container className="py-10">
      <h2 className="mb-6 text-3xl font-extrabold text-foreground-dark lg:text-4xl">
        সাধারণ <GradientText>জিজ্ঞাসা</GradientText>{" "}
        <span className="text-xl font-bold text-muted-foreground lg:text-2xl">
          (FAQ)
        </span>
      </h2>

      <div className="flex flex-col gap-3">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-card border border-muted bg-background2 px-5 py-4"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-foreground-dark [&::-webkit-details-marker]:hidden">
              <h3>{faq.question}</h3>
              <FaChevronDown className="shrink-0 text-sm text-primary transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 leading-relaxed text-foreground">{faq.answer}</p>
          </details>
        ))}
      </div>
    </Container>
  );
};

export default CourseFaq;
