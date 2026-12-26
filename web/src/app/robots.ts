import type { MetadataRoute } from "next";
import { noindex } from "@/lib/gate";

// Read per request, so switching FAIRVALUE_NOINDEX needs a restart, not a rebuild.
export const dynamic = "force-dynamic";

// Filtered and sequenced views of pages that are open to crawlers without the query. Each one links
// to more, so a crawler never runs out: one was opening tens of thousands a day, all rendered on
// request. Not every "?" can go: share images (/opengraph-image?…) carry one too.
export const ENDLESS = ["/terminal?", "/terminal/*?", "/players/*?from=", "/players/*?seq="];

export default function robots(): MetadataRoute.Robots {
  if (noindex(process.env)) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ENDLESS } };
}
