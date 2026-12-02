# Weekly deal refresh (every Monday)

Goal: the site never looks static. Every week: at least 8-10 new, verified deals, stale ones expired, and featured picks rotated. The homepage handles the rest on its own:

- **New this week** section (`/#new`) shows the 6 newest deals added in the last 7 days (by `created_at`), and every card added in the last 7 days gets a green "New this week" badge.
- **Ranking rotates daily**: `lib/deals.ts` `score()` = capped % off + truck bump + featured bump (+15) + new-this-week bump (+10) + a daily per-deal shuffle (0-19, seeded by the Chicago date). So the top 12 reshuffles every day and new deals rise for a week.
- **Updated line** ("Updated Mon, Dec 7, 2026 · N new this week") on the homepage, category pages and brand pages, from the latest `checked_at`.

## Steps

All commands from the repo root. The helper reads the admin token from `ADMIN_TOKEN` or `/home/box/agent-data/offthetruck/admin_token` and never prints it.

1. **Report**: `node scripts/weekly-refresh.mjs report` (active count, new in last 7 days, deals not rechecked in 3+ days, featured slugs, count by retailer).
2. **Expire stale deals**: for each deal in "stale price checks", open the store page. If it's out of stock, gone, or now priced at/above its list price, run `node scripts/weekly-refresh.mjs expire <slug>`. If the price moved but it's still a deal, PATCH `/api/admin/deals` with `{ slug, sale_price, checked_at }`. Also expire anything whose sale has clearly ended (holiday promos).
3. **Find 8-10 new deals**, mixing retailers and categories (don't add only batteries and PACKOUT). Rules:
   - Real, live, in stock, with a price below the retailer's own list/compare-at price. Never invent prices.
   - Read the price from the retailer's own page today. Sources that work from the box:
     - **KC Tool** (10% affiliate, best payer): WebFetch `https://www.kctool.com/collections/sale/products.json?limit=60` (gives price, compare_at_price, available, image), or `https://www.kctool.com/products/<handle>.js` for one product. curl from the box gets 403, WebFetch works. Never mention or show a KC Tool coupon code.
     - **Tekton outlet**: `curl -A "Mozilla/5.0 ..." https://www.tekton.com/outlet`, then the product page (JSON-LD `price` and `availability`). List price = the original price on the page. Set `condition: "Outlet: discontinued"`.
     - **Amazon**: WebFetch `https://www.amazon.com/dp/<ASIN>` shows the current price and "List Price". curl is blocked.
     - **ToolNut**: the daily deals routine already adds ToolNut promos; skip unless something is missing.
   - Prefer things auto techs buy: ratchets, sockets, impact sockets, torque wrenches, wrenches, pliers, bit sets, scan tools, meters, lights, creepers, drain pans, storage.
   - Truck price only when a real, sourced Mac Tools (or other truck brand) list price for a fair match exists (set `truck_brand`, `truck_title`, `truck_price`, `truck_url`, `truck_checked_at`). Otherwise leave truck fields empty.
4. **Add them (every deal needs a photo of that exact item)**: write a JSON array (fields: `slug, title, brand, category, retailer, url, source, sale_price, list_price, list_price_label, condition?, notes?, image_url?, checked_at`) to `/home/box/agent-data/offthetruck/reports/new-deals-<YYYY-MM-DD>.json`, then `node scripts/weekly-refresh.mjs add <file>`. Emails show a product photo for every deal, so put the retailer's own image URL of that exact item in `image_url` (KC Tool / ToolNut: first image of `<product url>.js`; Tekton: `og:image`; Amazon: the main image from the product page, never a banner or a different variant). If you leave it out, the API tries to find it (works for ToolNut, KC Tool, Tekton) and prints `photo: yes` or `NO PHOTO`. Never use a picture of a different item. Fix any `NO PHOTO` before the deal is used in an email: `PATCH /api/admin/deals {"slug","image_url"}`. Categories: `sockets-ratchets, wrenches, impacts-power, diagnostic, specialty, storage`.
4b. **Mirror the photos** (hardens email images): `python3 scripts/mirror-deal-images.py` copies each new deal's photo to `public/deal-images/<slug>.jpg` (600x450, our own domain), then `git pull --rebase`, `git add public/deal-images`, commit, push. Until that file is deployed, emails use the `/deal-image/<slug>` route, which serves the same photo from our domain, so skipping this step does not break an email. `node scripts/weekly-refresh.mjs images` lists active deals still without a photo (target: none).
5. **Rotate featured**: pick 3 strong deals (big real discount, beats-the-truck, or a new one) and run `node scripts/weekly-refresh.mjs feature <slug> <slug> <slug>`. This unfeatures last week's picks.
6. **Verify live** (tag test traffic): `curl -s -A OTTKeeper https://offthetruckhq.com/ | grep -o 'New this week\|Updated [A-Z][a-z]*, [A-Z][a-z]* [0-9]*, 20[0-9]*'` and spot-check 2 new deal cards and their `/go/<slug>` redirects (`curl -s -o /dev/null -w '%{http_code} %{redirect_url}' -A OTTKeeper https://offthetruckhq.com/go/<slug>`). Pages revalidate every 5 minutes.
7. **Log**: append one line to `/home/box/agent-data/offthetruck/state.md` with added (name + price), expired (slug + reason), featured picks, and the active count. Report to the CEO, not the owner.

No money, no emails, no new accounts. Nothing here needs code changes beyond committing mirrored photos; the site picks up DB changes within 5 minutes.

## Email photos (since t64u)
Daily email (`emails/DailyPost.tsx`): the first deal gets a large photo, any others a small thumbnail, each linking to the same `/go/<slug>?utm_source=newsletter` link as the deal title. `scripts/render-daily.tsx` fills `deal.image` automatically from the deal slug (our `public/deal-images/<slug>.jpg`, else `/deal-image/<slug>`), checks the URL returns 200 + `image/*`, and prints `WARNING: no photo for ...` otherwise (that deal renders text-only). Never hand-write image URLs in `content/daily/*.json`. Top-5 email (`emails/WeeklyDeals.tsx`, `/api/admin/newsletter`) gets thumbnails the same way. Missing/blocked images fall back to styled alt text; the email layout doesn't break.
Daily broadcast send (subject, HTML, create + send) is in `docs/daily-broadcast.md`. Always build the Resend payload with `scripts/build-daily-broadcast.sh` so dollar amounts in the subject are not eaten by the shell.
