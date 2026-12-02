import { getDealBySlug } from "@/lib/deals";

export const dynamic = "force-dynamic";

const MAX_BYTES = 3_000_000;

/** Ask the retailer CDN for a ~600px version when it supports that, so emails stay light. */
function sized(raw: string): string {
  try {
    const u = new URL(raw);
    if (u.hostname === "cdn.shopify.com" || u.hostname.endsWith(".myshopify.com")) {
      u.searchParams.set("width", "600");
    } else if (u.hostname === "m.media-amazon.com") {
      u.pathname = u.pathname.replace(/(\/images\/I\/[^./]+)(\.[^/]*)?(\.\w+)$/, "$1._AC_SL600_$3");
    }
    return u.toString();
  } catch {
    return raw;
  }
}

/**
 * GET /deal-image/<slug>.jpg: the deal's product photo, proxied from its image_url on our own domain so email clients
 * don't have to hotlink the retailer. Cached by the CDN for a week. Static copies in /deal-images/<slug>.jpg are preferred.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug.replace(/\.(jpe?g|png|webp)$/i, "");
  const deal = await getDealBySlug(slug);
  const src = deal?.image_url;
  if (!src || !/^https:\/\//.test(src)) return new Response("no image", { status: 404, headers: { "cache-control": "public, max-age=300" } });
  try {
    const r = await fetch(sized(src), { headers: { "User-Agent": "Mozilla/5.0 (compatible; OffTheTruckImageProxy/1.0)" }, signal: AbortSignal.timeout(10000) });
    const type = r.headers.get("content-type") || "";
    if (!r.ok || !type.startsWith("image/")) return new Response("bad upstream", { status: 502, headers: { "cache-control": "public, max-age=60" } });
    const buf = await r.arrayBuffer();
    if (buf.byteLength > MAX_BYTES) return new Response("too large", { status: 502, headers: { "cache-control": "public, max-age=60" } });
    return new Response(buf, { headers: { "content-type": type, "cache-control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" } });
  } catch {
    return new Response("upstream error", { status: 502, headers: { "cache-control": "public, max-age=60" } });
  }
}
