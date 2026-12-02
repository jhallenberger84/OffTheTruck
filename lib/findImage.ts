/**
 * Best-effort: find the retailer's own product photo for a deal's product page, so a new deal gets an image automatically.
 * Shopify stores (ToolNut, KC Tool): the product's first image from <product url>.js. Other pages (Tekton, ...): og:image.
 * Amazon and some stores block server fetches; those return null and the caller reports "no photo" so a human/worker adds one.
 */
const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36";

export async function findProductImage(pageUrl: string): Promise<string | null> {
  try {
    const u = new URL(pageUrl);
    const opts = { headers: { "User-Agent": UA, Accept: "text/html,application/json" }, redirect: "follow" as const, signal: AbortSignal.timeout(7000) };
    if (/(^|\.)(toolnut|kctool)\.com$/.test(u.hostname)) {
      const host = u.hostname.replace(/^www\.kctool\.com$/, "kctool.com");
      const r = await fetch(`https://${host}${u.pathname.replace(/\/$/, "")}.js`, opts);
      if (r.ok) {
        const j = (await r.json()) as { images?: string[] };
        const first = j.images?.[0];
        if (first) return first.startsWith("//") ? `https:${first}` : first;
      }
    }
    if (/(^|\.)amazon\./.test(u.hostname)) return null;
    const r = await fetch(u.toString(), opts);
    if (!r.ok) return null;
    const html = await r.text();
    const m = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
    if (!m) return null;
    const img = new URL(m[1].replace(/&amp;/g, "&"), u).toString();
    return img.startsWith("https://") ? img : null;
  } catch {
    return null;
  }
}
