import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "../env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Next.js caches the results (see `fetch.ts`). Reading from the CDN could
  // re-cache stale content right after a webhook revalidation.
  useCdn: false,
});
