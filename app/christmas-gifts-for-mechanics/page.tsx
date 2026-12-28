import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/christmas-gifts-for-mechanics";
export const metadata: Metadata = {
  title: "Christmas gifts for mechanics 2026: real tool deals under $25, $50, $100 and $250",
  description:
    "Buying tools for a mechanic this Christmas? Live tool deals sorted by budget (pliers, sockets, ratchets, bits, batteries, lights, storage), prices checked on the seller's page, plus the return windows at Amazon, ToolNut, KC Tool and Tekton if you guess wrong.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 5, 2026";
const AMAZON_RETURNS = "https://www.amazon.com/gp/help/customer/display.html?nodeId=GKM69DUUYKQWKWX7";
const TOOLNUT_RETURNS = "https://www.toolnut.com/pages/return-policies-the-tool-nut";
const TOOLNUT_SHIPPING = "https://www.toolnut.com/pages/shipping-policies-and-fees-tool-nut";
const KC_RETURNS = "https://kctool.com/policies/refund-policy";
const TEKTON_RETURNS = "https://www.tekton.com/returns";

/** Shop-floor tools only: skip woodworking/construction power tools that happen to be on sale. */
const NOT_A_SHOP_GIFT = /jigsaw|belt sander|band saw|rotary hammer|oscillating|sawzall|reciprocating|hammer drill/i;

const BANDS = [
  { id: "under-25", label: "Under $25", lo: 0, hi: 25 },
  { id: "25-50", label: "$25 to $50", lo: 25, hi: 50 },
  { id: "50-100", label: "$50 to $100", lo: 50, hi: 100 },
  { id: "100-250", label: "$100 to $250", lo: 100, hi: 250 },
];

/** Mac Tools list prices read from each mactools.com product page on CHECKED, for gift-priced deals that have a close truck-brand match. */
const MAC: Record<string, { sku: string; title: string; price: number; url: string }> = {
  "knipex-cobra-es-87-51-180": { sku: "P8TGA", title: "Mac Tools 8\" Tongue and Groove Pliers (P8TGA)", price: 45.99, url: "https://www.mactools.com/products/p8tga" },
  "knipex-85-51-250-c-click-hose-clamp-pliers": { sku: "HCP18001", title: "Mac Tools Clic R Hose Clamp Pliers (HCP18001)", price: 41.99, url: "https://www.mactools.com/products/hcp18001" },
  "tekton-trq99903-split-beam-torque-set-outlet": { sku: "TWV250P", title: "Mac Tools Split Beam Torque Wrench (TWV250P), one wrench", price: 459.99, url: "https://www.mactools.com/products/twv250p" },
  "hazet-195n-2-mechanics-creeper": { sku: "CR189VR", title: "Mac Tools Padded Steel Creeper, red (CR189VR)", price: 234.99, url: "https://www.mactools.com/products/cr189vr" },
  "hazet-2152-600-multimeter": { sku: "EM730", title: "Mac Tools Pro Digital Multimeter (EM730)", price: 299.99, url: "https://www.mactools.com/products/em730" },
};

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function ChristmasGiftsForMechanics() {
  const f = await catalogFacts();
  const gifts = f.deals.filter((d) => !NOT_A_SHOP_GIFT.test(d.title)).sort((a, b) => a.sale_price - b.sale_price);
  const bands = BANDS.map((b) => ({ ...b, deals: gifts.filter((d) => d.sale_price >= b.lo && d.sale_price < b.hi) }));
  const inBands = bands.reduce((n, b) => n + b.deals.length, 0);
  const over = gifts.filter((d) => d.sale_price >= 250).length;
  const checkedOn = latest(gifts);
  const vsTruck = gifts.filter((d) => MAC[d.slug] && d.sale_price < 250);
  const brandsHere = [...new Set(bands.flatMap((b) => b.deals.map((d) => d.brand)))].sort();

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Gift guide, prices updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Christmas gifts for mechanics: real tool deals by budget</h1>
        <p className="mt-3 max-w-3xl">
          Buying for a tech is hard because they already own the basics and they care about brand. So here&apos;s the honest version: the {inBands} shop-tool deal{inBands === 1 ? "" : "s"} under $250 we track right now, sorted by budget, prices last checked {checkedOn} on the seller&apos;s own page. Brands in this list: {brandsHere.join(", ")}. Every card links to the store we read the price from.
        </p>
        <nav aria-label="Jump to a budget" className="mt-3 flex flex-wrap gap-2 text-sm">
          {bands.map((b) => (
            <a key={b.id} href={`#${b.id}`} className="rounded border border-shop-700 px-2 py-1 text-safety-400 hover:border-safety-400">{b.label} ({b.deals.length})</a>
          ))}
          <a href="#returns" className="rounded border border-shop-700 px-2 py-1 text-safety-400 hover:border-safety-400">Returns if you guess wrong</a>
        </nav>
      </header>

      <TopSignup source="seo-top-christmas-gifts" />

      {bands.map((b) => (
        <section key={b.id} aria-labelledby={b.id}>
          <h2 id={b.id} className="mb-2 text-2xl font-black text-white">{b.label} ({b.deals.length})</h2>
          {b.deals.length ? <DealGrid deals={b.deals} /> : <p>Nothing in this range right now. <Link className="text-safety-400 hover:underline" href="/">See all {f.total} current deals</Link>.</p>}
        </section>
      ))}
      {over > 0 && (
        <p>Bigger budget? There {over === 1 ? "is" : "are"} {over} more shop-tool deal{over === 1 ? "" : "s"} at $250 and up on the <Link className="text-safety-400 hover:underline" href="/">home page</Link>.</p>
      )}

      {vsTruck.length > 0 && (
        <section aria-labelledby="truck">
          <h2 id="truck" className="mb-2 text-2xl font-black text-white">Same gift, truck-brand price</h2>
          <p className="mb-2">A few gift-sized deals have a close Mac Tools match. Mac list prices were read on mactools.com on {CHECKED}; the price on a truck can differ.</p>
          <ul className="list-disc space-y-2 pl-5">
            {vsTruck.map((d) => {
              const m = MAC[d.slug];
              const gap = Math.abs(m.price - d.sale_price);
              return (
                <li key={d.slug}>
                  <a className="text-safety-400 hover:underline" href={`/go/${d.slug}`} rel="nofollow sponsored noopener" target="_blank">{d.title}</a> at {d.retailer}: <span className="font-mono font-semibold text-safety-400">{usd(d.sale_price)}</span>. <a className="underline decoration-shop-600 underline-offset-2 hover:text-white" href={m.url} rel="nofollow noopener" target="_blank">{m.title}</a>: <span className="font-mono">{usd(m.price)}</span>. {d.sale_price < m.price ? <>Online is {usd(gap)} less.</> : <>Mac lists it {usd(gap)} lower, so the online deal isn&apos;t the cheaper pick here.</>}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section aria-labelledby="ask">
        <h2 id="ask" className="mb-2 text-2xl font-black text-white">Three things to find out before you buy</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Which battery platform?</strong> A Milwaukee M18 battery won&apos;t run a DeWALT 20V MAX tool, and the other way around. Look at the tools they already carry before you buy a battery, inflator, light or heat gun.</li>
          <li><strong className="text-white">Metric, SAE or both, and which drive size?</strong> Check the listing title: the sets above say 1/4&quot;, 3/8&quot; or 1/2&quot; drive and metric or SAE.</li>
          <li><strong className="text-white">What&apos;s already in the box?</strong> If you can, peek in their box or ask a coworker. Bits, pliers, lights and spare batteries for a platform they already use are easier guesses than a full set.</li>
        </ul>
      </section>

      <section aria-labelledby="returns">
        <h2 id="returns" className="mb-2 text-2xl font-black text-white">Returns and shipping if you guess wrong</h2>
        <p className="mb-2">From each store&apos;s own policy page, read {CHECKED}. Policies change, so check the page before you order.</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Amazon:</strong> &quot;For the 2026 holiday season, most items purchased between November 1 and December 31, 2026 can be returned through January 31, 2027.&quot; <a className="text-safety-400 hover:underline" href={AMAZON_RETURNS} rel="nofollow noopener" target="_blank">Amazon return policy</a>.</li>
          <li><strong className="text-white">ToolNut:</strong> non-defective items can be returned within 30 days of delivery with a Return Authorization form; return shipping is on the customer, and items must be new and unused in the original packaging. Pneumatic tools and tool bags are on its not-returnable list, and for Milwaukee batteries and chargers it points you to the manufacturer for warranty support. <a className="text-safety-400 hover:underline" href={TOOLNUT_RETURNS} rel="nofollow noopener" target="_blank">ToolNut return policy</a>. Shipping: &quot;Most orders over $139 ship for free&quot;, in-stock orders generally ship in 1-2 business days, ground delivery isn&apos;t guaranteed, and the page has a Christmas delivery map for in-stock items. <a className="text-safety-400 hover:underline" href={TOOLNUT_SHIPPING} rel="nofollow noopener" target="_blank">ToolNut shipping</a>.</li>
          <li><strong className="text-white">KC Tool:</strong> 30 days after you receive the item to request a return, no restocking fee if it&apos;s new, unused and in the original packaging, and the customer pays return shipping (bulk and special-order items carry a 25% restocking fee). <a className="text-safety-400 hover:underline" href={KC_RETURNS} rel="nofollow noopener" target="_blank">KC Tool return policy</a>.</li>
          <li><strong className="text-white">Tekton:</strong> &quot;Outlet items are nonreturnable.&quot; Regular-lineup items can come back within 30 days, unused, with a restocking fee of $10 up to $100 or 10% over $100 (waived if Tekton shipped the wrong or a damaged item). Deals sold by Tekton Outlet are Outlet items. <a className="text-safety-400 hover:underline" href={TEKTON_RETURNS} rel="nofollow noopener" target="_blank">Tekton returns</a>.</li>
        </ul>
      </section>

      <section aria-labelledby="more">
        <h2 id="more" className="mb-2 text-2xl font-black text-white">More ways to pick</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>By tool: <Link className="text-safety-400 hover:underline" href="/ratchet-sets-for-mechanics">ratchets</Link>, <Link className="text-safety-400 hover:underline" href="/wrench-sets-for-mechanics">wrenches</Link>, <Link className="text-safety-400 hover:underline" href="/screwdriver-sets-for-mechanics">screwdrivers and bits</Link>, <Link className="text-safety-400 hover:underline" href="/work-lights-for-mechanics">work lights</Link>, <Link className="text-safety-400 hover:underline" href="/cordless-tool-batteries-for-mechanics">batteries</Link>, <Link className="text-safety-400 hover:underline" href="/tool-carts-and-storage-for-mechanics">carts and storage</Link>, <Link className="text-safety-400 hover:underline" href="/torque-wrenches-for-mechanics">torque wrenches</Link>.</li>
          <li>By brand: <Link className="text-safety-400 hover:underline" href="/knipex-vs-tool-truck-pliers">Knipex vs truck pliers</Link>, <Link className="text-safety-400 hover:underline" href="/wera-vs-tool-truck-tools">Wera vs the truck</Link>, <Link className="text-safety-400 hover:underline" href="/hazet-vs-tool-truck-tools">Hazet vs the truck</Link>, <Link className="text-safety-400 hover:underline" href="/brands">all brands</Link>.</li>
          <li>Thinking of putting it on a truck account instead? Run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Deal prices: live from our deals database; each card links to the seller page it was read from, with the check date on the card. Compare-at prices are the retailer&apos;s own figures.</li>
          <li>Mac Tools: {Object.values(MAC).map((m, i) => (<span key={m.sku}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.sku}</a> ({usd(m.price)})</span>))}, read on mactools.com {CHECKED}.</li>
          <li>Return and shipping terms: <a className="text-safety-400 hover:underline" href={AMAZON_RETURNS} rel="nofollow noopener" target="_blank">Amazon</a>, <a className="text-safety-400 hover:underline" href={TOOLNUT_RETURNS} rel="nofollow noopener" target="_blank">ToolNut returns</a>, <a className="text-safety-400 hover:underline" href={TOOLNUT_SHIPPING} rel="nofollow noopener" target="_blank">ToolNut shipping</a>, <a className="text-safety-400 hover:underline" href={KC_RETURNS} rel="nofollow noopener" target="_blank">KC Tool</a>, <a className="text-safety-400 hover:underline" href={TEKTON_RETURNS} rel="nofollow noopener" target="_blank">Tekton</a>, read {CHECKED}.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-christmas-gifts" />
    </article>
  );
}
