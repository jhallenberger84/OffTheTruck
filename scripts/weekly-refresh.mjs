#!/usr/bin/env node
// Weekly deal refresh helper. See docs/weekly-refresh.md.
// Token: env ADMIN_TOKEN, or the file at env ADMIN_TOKEN_FILE (default /home/box/agent-data/offthetruck/admin_token). Never printed.
//
//   node scripts/weekly-refresh.mjs report                 # counts, new this week, stale checks, featured
//   node scripts/weekly-refresh.mjs add deals.json         # POST each deal in a JSON array (skips slugs that exist)
//   node scripts/weekly-refresh.mjs images                 # active deals with no product photo (emails need one for every deal)
//   node scripts/weekly-refresh.mjs expire <slug> [...]    # mark expired (kept for history, hidden on site)
//   node scripts/weekly-refresh.mjs feature <slug> [...]   # unfeature everything else, feature these (3-4 picks/week)
import { readFileSync, existsSync } from "node:fs";

const BASE = process.env.OTT_BASE || "https://offthetruckhq.com";
const tokenFile = process.env.ADMIN_TOKEN_FILE || "/home/box/agent-data/offthetruck/admin_token";
const TOKEN = (process.env.ADMIN_TOKEN || (existsSync(tokenFile) ? readFileSync(tokenFile, "utf8") : "")).trim();
if (!TOKEN) { console.error("No admin token (set ADMIN_TOKEN or ADMIN_TOKEN_FILE)."); process.exit(1); }
const H = { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json", "User-Agent": "OTT-WeeklyRefresh", "X-OTT-Internal": "1" };

async function api(method, path, body) {
  const r = await fetch(`${BASE}/api/admin/${path}`, { method, headers: H, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${method} ${path} -> ${r.status} ${j.error ?? ""}`);
  return j;
}
const DAY = 86_400_000;
const ct = (iso) => new Date(iso).toLocaleString("en-US", { timeZone: "America/Chicago", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + " CT";

const [cmd, ...args] = process.argv.slice(2);
if (cmd === "report") {
  const { deals } = await api("GET", "deals?status=active");
  const now = Date.now();
  const fresh = deals.filter((d) => now - Date.parse(d.created_at) < 7 * DAY);
  const stale = deals.filter((d) => now - Date.parse(d.checked_at) > 3 * DAY);
  const byRetailer = {};
  for (const d of deals) byRetailer[d.retailer] = (byRetailer[d.retailer] || 0) + 1;
  console.log(`active: ${deals.length}  new in last 7 days: ${fresh.length}  not rechecked in 3+ days: ${stale.length}`);
  console.log("by retailer:", JSON.stringify(byRetailer));
  const noPhoto = deals.filter((d) => !d.image_url);
  console.log(`no product photo: ${noPhoto.length}${noPhoto.length ? "  (run: node scripts/weekly-refresh.mjs images)" : ""}`);
  console.log("featured:", deals.filter((d) => d.featured).map((d) => d.slug).join(", ") || "(none)");
  console.log("\nnew this week:");
  for (const d of fresh) console.log(`  ${ct(d.created_at)}  $${d.sale_price} (was $${d.list_price})  ${d.retailer}  ${d.slug}`);
  console.log("\nstale price checks (recheck or expire):");
  for (const d of stale) console.log(`  checked ${ct(d.checked_at)}  ${d.retailer}  ${d.slug}  ${d.url}`);
} else if (cmd === "add") {
  const list = JSON.parse(readFileSync(args[0], "utf8"));
  const { deals } = await api("GET", "deals?status=all");
  const have = new Set(deals.map((d) => d.slug));
  for (const d of list) {
    if (d.slug && have.has(d.slug)) { console.log(`skip (exists): ${d.slug}`); continue; }
    if (!d.url || !d.sale_price || !d.list_price) { console.log(`skip (missing url/price): ${d.title}`); continue; }
    const r = await api("POST", "deals", d); // the API auto-finds the retailer photo when image_url is missing
    console.log(`added: ${r.deal.slug}  $${r.deal.sale_price}  photo: ${r.deal.image_url ? "yes" : "NO PHOTO"}`);
    if (r.warning) console.log(`  !! ${r.slug ?? r.deal.slug}: ${r.warning}`);
  }
} else if (cmd === "images") {
  const { deals } = await api("GET", "deals?status=active");
  const none = deals.filter((d) => !d.image_url);
  console.log(`${deals.length - none.length}/${deals.length} active deals have a photo`);
  for (const d of none) console.log(`  NO PHOTO  ${d.retailer}  ${d.slug}  ${d.url}`);
  if (none.length) console.log('\nFix: PATCH /api/admin/deals {"slug","image_url"} with the retailer image of that exact item, then `python3 scripts/mirror-deal-images.py`, commit public/deal-images, push.');
} else if (cmd === "expire") {
  for (const slug of args) {
    const r = await api("DELETE", `deals?slug=${encodeURIComponent(slug)}`);
    console.log(`expired: ${r.deal.slug}`);
  }
} else if (cmd === "feature") {
  const want = new Set(args);
  const { deals } = await api("GET", "deals?status=active");
  for (const d of deals) {
    if (d.featured && !want.has(d.slug)) { await api("PATCH", "deals", { slug: d.slug, featured: false }); console.log(`unfeatured: ${d.slug}`); }
  }
  for (const slug of want) { await api("PATCH", "deals", { slug, featured: true }); console.log(`featured: ${slug}`); }
} else {
  console.log("usage: report | add <file.json> | images | expire <slug...> | feature <slug...>");
  process.exit(1);
}
