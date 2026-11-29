import { FaBookOpen } from "react-icons/fa6";
import Container from "@/components/container";
import ExpandableContent from "@/components/expandable-content";
import GradientText from "@/components/gradient-text";
import NumSpan from "@/components/num-span";
import { convertToBanglaNumber } from "@/lib/utils";
import type { CurriculumModule } from "@/types/course";

const CourseCurriculum = ({
  curriculum,
}: {
  curriculum: CurriculumModule[];
}) => {
  if (!curriculum.length) return null;

  return (
    <Container className="py-10">
      <h2 className="mb-8 text-center text-3xl font-extrabold text-foreground-dark lg:text-4xl">
        কোর্স <GradientText>ক্যারিকুলাম</GradientText>
      </h2>

      <ExpandableContent>
        <div className="flex flex-col gap-4 py-1">
          {curriculum.map((module) => {
            // Blank entries saved in the CMS would show as empty numbered rows
            const topics = module.topics.filter((topic) => topic?.trim());

            return (
              <div
                key={module.title}
                className="rounded-card border border-muted bg-background2 p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary-lighter to-primary text-lg text-white shadow-sm"
                  >
                    <FaBookOpen />
                  </span>
                  <h3 className="text-lg font-bold text-foreground-dark sm:text-xl">
                    {module.title}
                  </h3>
                </div>

                {topics.length > 0 && (
                  // Columns (not a grid) so the numbers read top to bottom
                  <ol className="mt-4 gap-x-6 border-t border-muted pt-4 sm:columns-2">
                    {topics.map((topic, index) => (
                      <li
                        key={topic}
                        className="flex break-inside-avoid items-start gap-3 pb-3 last:pb-0"
                      >
                        <span
                          aria-hidden="true"
                          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[hsla(var(--primary),0.1)] text-sm font-semibold text-primary"
                        >
                          <NumSpan>{convertToBanglaNumber(index + 1)}</NumSpan>
                        </span>
                        <p className="text-[16px] leading-6 text-foreground">
                          {topic}
                        </p>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            );
          })}
        </div>
      </ExpandableContent>
    </Container>
  );
};

export default CourseCurriculum;
