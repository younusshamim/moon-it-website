import { cachedFetch } from "@/sanity/lib/fetch";
import { INSTRUCTORS_QUERY } from "@/sanity/lib/queries";
import type { Instructor } from "@/types/course";

/** All instructors, ordered — for the mentors grid and course pages. */
export const getInstructors = () =>
  cachedFetch<Instructor[]>(INSTRUCTORS_QUERY, ["instructor"]);
