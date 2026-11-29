import { client } from "./client";

/** Sanity `_type` names. The revalidate webhook refreshes data by these tags. */
export type ContentTag = "course" | "instructor" | "homeHero" | "aboutUs";

// Publishing in Studio refreshes content immediately through
// `/api/revalidate`; this interval is only the fallback for a missed webhook.
const REVALIDATE_SECONDS = 3600;

export const cachedFetch = async <T>(
  query: string,
  tags: ContentTag[],
  params: Record<string, unknown> = {},
): Promise<T> =>
  (await client.fetch(query, params, {
    next: { revalidate: REVALIDATE_SECONDS, tags },
  })) as T;
