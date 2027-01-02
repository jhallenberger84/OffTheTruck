import Link from "next/link";
import { notFound } from "next/navigation";
import { dailyLabel, getDailyPost, getDailyPosts, usd } from "@/lib/daily";
import { SignupBlock } from "@/components/SignupBlock";
import { ShareBar } from "@/components/ShareBar";
import { TopSignup } from "@/components/TopSignup";
import { DealCard } from "@/components/DealCard";
import { getActiveDeals } from "@/lib/deals";
import { existsSync } from "node:fs";
import { join } from "node:path";

// Test 24: show the deal's own product photo (our committed copy only, so it never breaks), linked to /go/<slug>.
const hasPhoto = (slug: string) => existsSync(join(process.cwd(), "public", "deal-images", `${slug}.jpg`));

// Allow on-demand regeneration after catalog invalidation; unknown dates still call notFound().
export const dynamicParams = true;
export const revalidate = 300;
export function generateStaticParams() {
  return getDailyPosts().map((p) => ({ date: p.date }));
}

export async function generateMetadata({ params }: { params: Promise<{ date: string }> }) {
  const p = getDailyPost((await params).date);
  if (!p) return {};
  return {
    title: p.subject,
    description: p.summary,
    alternates: { canonical: `/daily/${p.date}` },
    openGraph: { images: [{ url: `/daily/${p.date}/opengraph-image`, width: 1200, height: 630, alt: p.subject }] /* Test 39 (revert: "/opengraph-image") */, type: "article", title: p.subject, description: p.summary, publishedTime: `${p.date}T12:00:00Z` },
  };
}

export default async function DailyPostPage({ params }: { params: Promise<{ date: string }> }) {
  const p = getDailyPost((await params).date);
  if (!p) notFound();
  // Test 25: older posts (often shared on Facebook) point readers to the newest list, since old prices may have ended.
  const latest = getDailyPosts()[0];
  // Test 26: show 6 live deals (site ranking, minus this post's own) under the post, so visitors from old shared posts see current prices.
  const postSlugs = new Set(p.deals.map((d) => d.slug));
  const allLive = await getActiveDeals().catch(() => []);
  const liveNow = allLive.filter((d) => !postSlugs.has(d.slug)).slice(0, 6);
  // Test 43: older posts show whether each archived deal is still listed, with its current price.
  const isOlder = !!latest && latest.date !== p.date;
  const liveBySlug = new Map(allLive.map((d) => [d.slug, d]));
  return (
    <article className="mx-auto max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-widest text-steel-400">
        <Link href="/daily" className="hover:text-white">Daily deals</Link> · {dailyLabel(p.date)}
      </p>
      <h1 className="mt-1 text-3xl font-black leading-tight text-white">{p.subject}</h1>
      {latest && latest.date !== p.date && (
        <Link href={"/daily/" + latest.date} className="mt-3 block rounded-md border border-safety-500 bg-shop-900 px-3 py-2 text-sm text-steel-300 hover:border-safety-400">
          This list is from {dailyLabel(p.date)}, so some of these prices may have ended.{" "}
          <span className="font-bold text-safety-400">See the newest list ({dailyLabel(latest.date)}) →</span>
        </Link>
      )}
      {/* Test 36: jump straight to the deal cards (Facebook visitors land here wanting the deal, not the write-up). */}
      {p.deals.length > 0 && (
        <a href="#deals" className="mt-3 inline-block rounded-md bg-safety-500 px-4 py-2 text-sm font-black uppercase tracking-wide text-black hover:bg-safety-400">
          Jump to the {p.deals.length === 1 ? "deal" : `${p.deals.length} deals`} &darr;
        </a>
      )}
      <div className="mt-4">
        <TopSignup source={`daily-top-${p.date}`} />
      </div>
      {p.sponsor && (
        <p className="mt-4 rounded-md bg-safety-500 px-3 py-2 text-sm font-semibold text-black">
          Sponsored by <a href="/go/sponsor?p=daily" rel="sponsored nofollow" className="underline">{p.sponsor.headline || p.sponsor.name}</a>
        </p>
      )}
      <div className="mt-4 space-y-3 text-steel-300">
        {p.body.map((para, i) => <p key={i}>{para}</p>)}
      </div>
      <div id="deals" className="mt-6 scroll-mt-28 space-y-3">
        {p.deals.map((d) => (
          <div key={d.slug} className="rounded-lg border border-shop-700 bg-shop-900 p-4">
            {hasPhoto(d.slug) && (
              <a href={`/go/${d.slug}`} rel="sponsored nofollow noopener" target="_blank" className="mb-3 block overflow-hidden rounded-md bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/deal-images/${d.slug}.jpg`} alt={d.title} width={600} height={450} loading="lazy" className="mx-auto h-auto max-h-56 w-auto max-w-full object-contain" />
              </a>
            )}
            <a href={`/go/${d.slug}`} rel="sponsored nofollow noopener" target="_blank" className="font-bold text-white underline decoration-safety-500 underline-offset-2">{d.title}</a>
            <p className="mt-1 text-sm text-steel-300">
              <span className="font-mono font-bold text-safety-400">{usd(d.sale_price)}</span> at {d.retailer}
              {d.list_price ? ` (list ${usd(d.list_price)})` : ""}
            </p>
            {d.truck_price && d.truck_brand && (
              <p className="mt-1 text-sm text-steel-300">
                {d.truck_brand}: {d.truck_url ? <a href={d.truck_url} target="_blank" rel="nofollow noopener" className="underline">{d.truck_title || "comparable tool"}</a> : d.truck_title || "comparable tool"}{" "}
                <span className="font-mono">{usd(d.truck_price)}</span>
              </p>
            )}
            {d.truck_price && d.truck_brand && d.truck_price > d.sale_price ? (
              <p className="mt-2 inline-block rounded bg-safety-500 px-2 py-0.5 text-xs font-black text-black">
                Save {usd(d.truck_price - d.sale_price)} ({Math.round(((d.truck_price - d.sale_price) / d.truck_price) * 100)}%) vs. {d.truck_brand}
              </p>
            ) : d.list_price && d.list_price > d.sale_price ? (
              <p className="mt-1.5 text-sm font-bold text-green-400">
                Save {usd(d.list_price - d.sale_price)} ({Math.round(((d.list_price - d.sale_price) / d.list_price) * 100)}% off)
              </p>
            ) : null}
            {isOlder && allLive.length > 0 && (() => {
              const current = liveBySlug.get(d.slug);
              if (current) {
                const checkedDay = new Date(current.checked_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "America/Chicago" });
                return (
                  <p data-daily-current="live" className="mt-2 rounded-md border border-green-500/40 bg-shop-950 px-3 py-2 text-sm text-steel-300">
                    <span className="font-bold text-green-400">Still on our live deals list.</span>{" "}
                    Latest listed price: <span className="font-mono font-bold text-white">{usd(current.sale_price)}</span> at {current.retailer} (checked {checkedDay}).
                  </p>
                );
              }
              const alternatives = allLive.filter((x) => !postSlugs.has(x.slug));
              const title = d.title.toLowerCase();
              const alt = alternatives.find((x) => title.startsWith(x.brand.toLowerCase() + " ")) || alternatives[0];
              return (
                <div data-daily-current="ended" className="mt-2 rounded-md border border-shop-600 bg-shop-950 px-3 py-2 text-sm text-steel-300">
                  <p className="font-bold text-amber-300">This deal is no longer on our live deals list.</p>
                  {alt && (
                    <p className="mt-1">
                      On sale now:{" "}
                      <a href={`/go/${alt.slug}`} rel="sponsored nofollow noopener" target="_blank" className="font-semibold text-safety-400 underline underline-offset-2 hover:text-safety-300">
                        {alt.title}, {usd(alt.sale_price)} at {alt.retailer} →
                      </a>
                    </p>
                  )}
                </div>
              );
            })()}
            <p className="mt-1 text-xs text-steel-400">Prices checked {new Date(d.checked_at).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/Chicago" })} CT. They can change fast.</p>
            <a href={`/go/${d.slug}`} rel="sponsored nofollow noopener" target="_blank" className="mt-3 block w-full rounded-md bg-safety-500 px-3 py-2 text-center text-sm font-bold text-black hover:bg-safety-400">Check price at {d.retailer} →</a>
          </div>
        ))}
      </div>
      {liveNow.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-xl font-black uppercase tracking-tight text-white">
            Live deals <span className="text-safety-500">right now</span>
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">{liveNow.map((d) => <DealCard key={d.slug} d={d} />)}</div>
        </section>
      )}
      {/* Test 40: share bar moved below "Live deals right now", so readers of old shared posts reach current deals sooner. */}
      <ShareBar path={`/daily/${p.date}`} text={p.subject} source={`daily-${p.date}`} />
      {/* Test 38: the end-of-post link is a full-width button with the live deal count. */}
      <Link href="/" className="mt-6 block w-full rounded-md border border-safety-500 px-3 py-2 text-center text-sm font-bold text-safety-400 hover:bg-shop-900">
        {allLive.length > 0 ? `See all ${allLive.length} live deals →` : "See all deals on Off the Truck →"}
      </Link>
      <SignupBlock source={`daily-${p.date}`} />
    </article>
  );
}
