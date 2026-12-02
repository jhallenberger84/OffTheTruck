import { existsSync } from "node:fs";
import { join } from "node:path";

/** Email product photos are 600x450 (4:3, white background). Display sizes keep that ratio. */
export const IMG = { w: 600, h: 450, hero: { w: 520, h: 390 }, thumb: { w: 96, h: 72 } } as const;

/**
 * Public URL of a deal's email photo. Prefers our own committed copy (public/deal-images/<slug>.jpg, served as a static
 * file from offthetruckhq.com). Falls back to the /deal-image/<slug> route, which proxies the deal's image_url from the DB,
 * so a deal added today has a photo in tomorrow's email even before its file is committed.
 */
export function dealImageUrl(slug: string, siteUrl = "https://offthetruckhq.com", opts: { checkLocal?: boolean } = {}): string {
  const local = opts.checkLocal && existsSync(join(process.cwd(), "public", "deal-images", `${slug}.jpg`));
  return local ? `${siteUrl}/deal-images/${slug}.jpg` : `${siteUrl}/deal-image/${slug}.jpg`;
}

/** Returns the URL when it answers 200 with an image/* content type, else null. Used when rendering emails. */
export async function verifiedImageUrl(url: string): Promise<string | null> {
  try {
    const r = await fetch(url, { headers: { "User-Agent": "OTT-EmailRender", "X-OTT-Internal": "1" }, signal: AbortSignal.timeout(15000) });
    const ok = r.status === 200 && (r.headers.get("content-type") || "").startsWith("image/");
    await r.body?.cancel();
    return ok ? url : null;
  } catch {
    return null;
  }
}
