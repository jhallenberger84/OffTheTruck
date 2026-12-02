// Usage: RESEND_API_KEY=... npx tsx --tsconfig scripts/tsconfig.json scripts/render-daily.tsx <YYYY-MM-DD> <broadcast|test:<email>> [outfile.html]
// Writes <outfile>.html and .txt. "broadcast" keeps Resend's {{{RESEND_UNSUBSCRIBE_URL}}} placeholder; "test:<email>" uses a signed /unsubscribe link.
// For a Resend broadcast, do not paste the subject into a shell heredoc ($ amounts will be eaten). Use scripts/build-daily-broadcast.sh instead (see docs/daily-broadcast.md).
import { render } from "@react-email/render";
import { readFileSync, writeFileSync } from "node:fs";
import DailyEmail from "../emails/DailyPost";
import { unsubUrl } from "../lib/unsub";
import type { DailyPost } from "../lib/daily";
import { dealImageUrl, verifiedImageUrl } from "../lib/dealImage";

(async () => {
  const [date, mode = "broadcast", out = `/tmp/daily-${process.argv[2]}.html`] = process.argv.slice(2);
  const post = JSON.parse(readFileSync(`content/daily/${date}.json`, "utf8")) as DailyPost;
  // Every deal gets its product photo automatically: our own copy in public/deal-images, else the /deal-image/<slug> proxy.
  // The URL is checked live (200 + image/*); a deal with no working photo is rendered text-only and reported loudly.
  const noPhoto: string[] = [];
  for (const d of post.deals) {
    d.image = (await verifiedImageUrl(dealImageUrl(d.slug, "https://offthetruckhq.com", { checkLocal: true }))) ?? undefined;
    if (!d.image) noPhoto.push(d.slug);
  }
  if (noPhoto.length) console.error(`WARNING: no photo for ${noPhoto.join(", ")}. Add image_url to the deal (PATCH /api/admin/deals), run scripts/mirror-deal-images.py, push, or pick a deal that has a photo.`);
  const unsubscribeUrl = mode.startsWith("test:") ? unsubUrl(mode.slice(5)) : undefined;
  const el = DailyEmail({ post, unsubscribeUrl });
  writeFileSync(out, await render(el));
  writeFileSync(out.replace(/\.html$/, ".txt"), await render(el, { plainText: true }));
  console.log(JSON.stringify({ subject: post.subject, photos: post.deals.length - noPhoto.length + "/" + post.deals.length, html: out, text: out.replace(/\.html$/, ".txt") }));
})();
