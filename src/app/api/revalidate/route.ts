import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

/**
 * Sanity webhook target. Expires the cached data tagged with the changed
 * document's `_type`, so the next visitor gets fresh content.
 */
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  // Without a secret the signature can't be checked, so refuse everything.
  if (!secret) {
    console.error("SANITY_REVALIDATE_SECRET is not set");
    return NextResponse.json({ message: "Not configured" }, { status: 500 });
  }

  try {
    const { body, isValidSignature } = await parseBody<{ _type?: string }>(
      request,
      secret,
    );

    if (!isValidSignature) {
      return NextResponse.json(
        { message: "Invalid signature" },
        { status: 401 },
      );
    }

    if (!body?._type) {
      return NextResponse.json({ message: "Missing _type" }, { status: 400 });
    }

    revalidateTag(body._type, { expire: 0 });

    return NextResponse.json({ revalidated: body._type });
  } catch (error) {
    console.error("revalidate webhook error:", error);
    return NextResponse.json(
      { message: "Revalidation failed" },
      { status: 500 },
    );
  }
}
