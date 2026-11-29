import Image from "next/image";
import { FaCircleCheck } from "react-icons/fa6";
import Container from "@/components/container";
import GradientText from "@/components/gradient-text";
import type { Instructor } from "@/types/course";

const InstructorCard = ({ instructor }: { instructor: Instructor }) => {
  // Blank entries saved in the CMS would show as a lone check icon
  const highlights =
    instructor.highlights?.filter((highlight) => highlight?.trim()) ?? [];

  return (
    <article className="group flex w-full max-w-[300px] flex-col overflow-hidden rounded-2xl border border-muted bg-background2 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[hsla(var(--primary),0.4)] hover:shadow-xl">
      <div className="relative h-[250px] overflow-hidden bg-gradient-to-b from-white to-sky-50">
        {/* Light backdrop behind the cut-out portrait. It stays light in dark
            mode too, so every photo sits on the same background. */}
        <div aria-hidden="true">
          {/* Arch framing the portrait, with a thin outline around it */}
          <span className="absolute bottom-0 left-1/2 h-[222px] w-[236px] -translate-x-1/2 origin-bottom rounded-t-full border border-b-0 border-[hsla(var(--primary),0.14)] transition-transform duration-500 group-hover:scale-105" />
          <span className="absolute bottom-0 left-1/2 h-[204px] w-[204px] -translate-x-1/2 rounded-t-full bg-gradient-to-b from-[hsla(var(--primary-lighter),0.18)] to-[hsla(var(--primary-lighter),0.04)]" />
        </div>

        <div className="absolute inset-x-0 bottom-0 top-4">
          <Image
            className="object-contain object-bottom drop-shadow-lg transition-transform duration-500 group-hover:scale-105 origin-bottom"
            fill
            sizes="300px"
            src={instructor.picture}
            alt={instructor.name}
          />
        </div>
      </div>

      {/* Brand-colour seam between the portrait and the details */}
      <div
        aria-hidden="true"
        className="relative h-1 bg-gradient-to-r from-primary via-primary-lighter to-secondary"
      />

      <div className="flex flex-1 flex-col items-center px-4 py-3.5 text-center">
        <h3 className="text-lg font-extrabold text-foreground-dark transition-colors duration-300 group-hover:text-primary">
          {instructor.name}
        </h3>

        {highlights.length > 0 && (
          <ul className="mt-2.5 flex w-full flex-col gap-1.5 border-t border-dashed border-muted pt-2.5 text-left">
            {highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2">
                <FaCircleCheck
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-sm text-primary"
                />
                <span className="text-sm leading-[22px] text-foreground">
                  {highlight}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
};

const CourseInstructors = ({ instructors }: { instructors: Instructor[] }) => {
  if (!instructors.length) return null;

  return (
    <section className="bg-card/50 py-12">
      <Container>
        <h2 className="mb-8 text-center text-3xl font-extrabold text-foreground-dark lg:text-4xl">
          কোর্স <GradientText>ইনস্ট্রাক্টর</GradientText>
        </h2>

        <div className="flex flex-wrap justify-center gap-6 pt-2">
          {instructors.map((instructor) => (
            <InstructorCard key={instructor.name} instructor={instructor} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default CourseInstructors;
