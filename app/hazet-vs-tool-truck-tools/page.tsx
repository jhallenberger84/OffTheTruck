import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/hazet-vs-tool-truck-tools";
export const metadata: Metadata = {
  title: "Is Hazet worth it? Hazet vs Mac Tools truck prices for mechanics",
  description:
    "Live Hazet deals (90-tooth ratchets, click torque wrench, air impact, multimeter, creeper) with prices checked on the seller's page, matched to Mac Tools prices read from mactools.com, plus what Hazet's warranty says about ratchet internals.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 4, 2026";
const KC_WARRANTIES = "https://kctool.com/pages/lifetime-warranties";
const MAC_WARRANTY = "https://www.mactools.com/pages/warranty-and-returns";

type Pair = { hazetSlug: string; mac: { sku: string; title: string; price: number; url: string; warranty: string }; fit: "Close match" | "Loose match"; match: string };

/** Mac Tools side read from each mactools.com product page on CHECKED (price, features/specs, warranty line). Hazet side is the live deal from our database; specs from the KC Tool product page on CHECKED. */
const PAIRS: Pair[] = [
  {
    hazetSlug: "hazet-8816hp-3-8-fine-tooth-ratchet",
    mac: { sku: "XR990GR", title: "Mac Tools Max90 3/8\" Comfort-Grip Ratchet - 9\" (XR990GR)", price: 154.99, url: "https://www.mactools.com/products/xr990gr", warranty: "Limited Lifetime Warranty" },
    fit: "Close match",
    match: "Both are 3/8\" fixed-head ratchets with 90 teeth and a 4° swing. Hazet: 200 mm (about 7.9\") long, static torque 400 Nm per DIN 3122, made in Germany. Mac: 9\" long, Comfort-Grip handle.",
  },
  {
    hazetSlug: "hazet-863hp-1-4-fine-tooth-ratchet",
    mac: { sku: "MR990FPA", title: "Mac Tools 1/4\" Drive Axis 90-Tooth Flex-Head Comfort-Handle Ratchet - 9\" (MR990FPA)", price: 159.99, url: "https://www.mactools.com/products/mr990fpa", warranty: "Limited Lifetime Warranty" },
    fit: "Loose match",
    match: "Both are 1/4\" ratchets with 90 teeth and a 4° swing, but the Mac is a 9\" flex-head and the Hazet is a 116 mm (4.57\") fixed head. Hazet's page says it's tested to 120 Nm and the mechanism can be fully rebuilt with a rebuild kit. Mac's shorter 6\" round-head MRR6PA is $114.99; its page doesn't list a tooth count.",
  },
  {
    hazetSlug: "hazet-916hplg-1-2-extendable-ratchet",
    mac: { sku: "VR1217", title: "Mac Tools 1/2\" Drive Extendable Ratchet (VR1217)", price: 159.99, url: "https://www.mactools.com/products/vr1217", warranty: "Limited Lifetime Warranty" },
    fit: "Loose match",
    match: "Both are 1/2\" extendable ratchets. Hazet: 90 teeth, 4° swing, extends 16.3\" to 24.1\", rated 1,000 Nm. Mac: 72 teeth, 5° swing, extends 12\" to 17-1/4\" with 6 preset lengths. The Hazet is a lot longer.",
  },
  {
    hazetSlug: "hazet-5122-3ct-pd-torque-wrench-40-200nm",
    mac: { sku: "TWV150FC", title: "Mac Tools 1/2\" Micrometer Torque Wrench, 30-150 ft-lbs (TWV150FC)", price: 524.99, url: "https://www.mactools.com/products/twv150fc", warranty: "1 Year Warranty" },
    fit: "Close match",
    match: "Both are 1/2\" click-type wrenches for the wheel-torque range. Hazet: 40-200 Nm (about 30-148 ft-lbs), audible click plus tactile slip, reversible rebuildable ratchet; this one is a Porsche Motorsport limited edition. Mac: 30-150 ft-lbs, reversible ratchet head, ±4% clockwise / ±6% counterclockwise. KC Tool's page gives no accuracy figure for the Hazet.",
  },
  {
    hazetSlug: "hazet-9012m-1-extra-short-impact-wrench",
    mac: { sku: "AWP612Q", title: "Mac Tools 1/2\" Drive Quiet Composite Air Impact Wrench (AWP612Q)", price: 449.99, url: "https://www.mactools.com/products/awp612q", warranty: "2 Year Warranty" },
    fit: "Loose match",
    match: "Both are 1/2\" air impacts. Hazet: extra short (80 mm), 1,200 Nm (about 885 ft-lbs) max loosening, 678 Nm tightening, 92.2 dB(A). Mac: 1,175 ft-lbs max, quiet composite body, variable-speed trigger. The Mac has more breakaway on paper; the Hazet is built to fit where a normal gun won't. Mac's MPF980501 (6.4\" long, 1,180 ft-lbs) is $469.99.",
  },
  {
    hazetSlug: "hazet-2152-600-multimeter",
    mac: { sku: "EM730", title: "Mac Tools Pro Digital Multimeter (EM730)", price: 299.99, url: "https://www.mactools.com/products/em730", warranty: "3 Year Warranty" },
    fit: "Loose match",
    match: "Hazet: True RMS, CAT III 600 V, 10 A, temperature probe, capacitance, frequency, backlight. Mac: CAT III 1000 V / CAT IV 600 V, 10 A, 1000 V AC, large 80 mm screen. The Mac has the higher safety rating. Mac's site showed the EM730 as not available to order online when we checked.",
  },
  {
    hazetSlug: "hazet-195n-2-mechanics-creeper",
    mac: { sku: "CR189VR", title: "Mac Tools Padded Steel Creeper, red (CR189VR)", price: 234.99, url: "https://www.mactools.com/products/cr189vr", warranty: "1 Year Warranty" },
    fit: "Loose match",
    match: "Hazet: one-piece plastic body, 1030 x 480 mm, 70 mm casters, 330 lb limit. Mac: padded steel, six 2-1/2\" casters, 570 lb capacity.",
  },
];

/** What KC Tool's product page says for the Hazet items with no Mac pair above (read on CHECKED). */
const DEAL_NOTES: Record<string, string> = {
  "hazet-916hp-1-2-fine-tooth-ratchet": "1/2\" ratchet, 90 teeth, 4° swing, 275 mm (10.8\"), static torque 1,000 Nm per DIN 3122, made in Germany.",
  "hazet-903spc-3-lug-nut-impact-socket-set": "17, 19 and 21 mm 1/2\" impact sockets with plastic inserts and replaceable color-coded sleeves to protect alloy wheels.",
  "hazet-2200sc-3-smartcase-bit-set-96pc": "96 bits: Torx, security Torx, hex, Phillips, Pozidriv.",
};

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function HazetVsToolTruck() {
  const f = await catalogFacts();
  const hazet = f.deals.filter((d) => d.brand === "Hazet").sort((a, b) => a.sale_price - b.sale_price);
  const pairs = PAIRS.map((p) => ({ ...p, deal: hazet.find((d) => d.slug === p.hazetSlug) })).filter((p): p is Pair & { deal: Deal } => Boolean(p.deal));
  const checkedOn = latest(hazet);
  const cheaper = pairs.filter((p) => p.deal.sale_price < p.mac.price);
  const pricier = pairs.filter((p) => p.deal.sale_price >= p.mac.price);
  const r38 = pairs.find((p) => p.hazetSlug === "hazet-8816hp-3-8-fine-tooth-ratchet");
  const tq = pairs.find((p) => p.hazetSlug === "hazet-5122-3ct-pd-torque-wrench-40-200nm");
  const gap = (a: number, b: number) => Math.abs(a - b);

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Brand check, prices updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Is Hazet worth it? Hazet vs tool truck prices</h1>
        <p className="mt-3 max-w-3xl">
          Hazet is a German tool brand (KC Tool&apos;s pages list the ratchets, torque wrench and lug sockets as made in Germany), and the question techs ask is whether it&apos;s truck quality without the truck price. Here are the {hazet.length} Hazet deal{hazet.length === 1 ? "" : "s"} we track right now, prices last checked {checkedOn} on the seller&apos;s own page, matched where we could to a Mac Tools tool from Mac&apos;s own website. Hazet isn&apos;t cheaper on everything, and its warranty has one line every ratchet buyer should read.
        </p>
      </header>

      <TopSignup source="seo-top-hazet-vs-tool-truck" />

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Hazet vs Mac Tools, today</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Hazet (online)</th><th className="py-2 pr-3">Mac Tools (mactools.com)</th><th className="py-2 pr-3">Difference</th><th className="py-2">How close a match</th>
              </tr>
            </thead>
            <tbody>
              {pairs.map((p) => (
                <tr key={p.hazetSlug} className="border-b border-shop-800 align-top">
                  <td className="py-2 pr-3"><a className="text-safety-400 hover:underline" href={`/go/${p.deal.slug}`} rel="nofollow sponsored noopener" target="_blank">{p.deal.title}</a> at {p.deal.retailer}: <span className="font-mono font-semibold text-safety-400">{usd(p.deal.sale_price)}</span></td>
                  <td className="py-2 pr-3"><a className="underline decoration-shop-600 underline-offset-2 hover:text-white" href={p.mac.url} rel="nofollow noopener" target="_blank">{p.mac.title}</a>: <span className="font-mono font-semibold">{usd(p.mac.price)}</span></td>
                  <td className="py-2 pr-3 font-mono">{p.deal.sale_price < p.mac.price ? <>Hazet {usd(gap(p.mac.price, p.deal.sale_price))} less</> : <>Mac {usd(gap(p.deal.sale_price, p.mac.price))} less</>}</td>
                  <td className="py-2"><strong className="text-white">{p.fit}.</strong> {p.match}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-steel-400">
          Hazet prices are live from our deals database (KC Tool&apos;s sale price; the compare-at price on KC Tool is the retailer&apos;s own figure). Mac Tools prices, specs and warranty lines were read from mactools.com on {CHECKED}; the price on a truck can differ.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li><strong className="text-white">Where Hazet is cheaper today:</strong> {cheaper.length ? cheaper.map((p) => `${p.mac.sku} match (${usd(gap(p.mac.price, p.deal.sale_price))} less)`).join(", ") : "none of the pairs"}.</li>
          <li><strong className="text-white">Where Mac is cheaper today:</strong> {pricier.length ? pricier.map((p) => `${p.mac.sku} match (${usd(gap(p.deal.sale_price, p.mac.price))} less on mactools.com)`).join(", ") : "none of the pairs"}.</li>
          {r38 && <li><strong className="text-white">The cleanest comparison is the 3/8&quot; ratchet.</strong> Same 90 teeth and 4° swing on both pages. Hazet&apos;s 8816HP is {usd(r38.deal.sale_price)} at {r38.deal.retailer}; Mac&apos;s 9&quot; Max90 is {usd(r38.mac.price)}. The Hazet is about an inch shorter.</li>}
          {tq && <li><strong className="text-white">The biggest gap is the torque wrench.</strong> Hazet&apos;s 1/2&quot; click wrench is {usd(tq.deal.sale_price)}; Mac&apos;s 30-150 ft-lb micrometer wrench is {usd(tq.mac.price)} with a 1 year warranty on its page. Have any torque wrench checked on a calibration schedule either way.</li>}
        </ul>
      </section>

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live Hazet deals ({hazet.length})</h2>
        {Object.keys(DEAL_NOTES).some((s) => hazet.find((d) => d.slug === s)) && (
          <ul className="mb-3 list-disc space-y-1 pl-5 text-sm">
            {hazet.filter((d) => DEAL_NOTES[d.slug]).map((d) => (
              <li key={d.slug}><a className="text-safety-400 hover:underline" href={`/go/${d.slug}`} rel="nofollow sponsored noopener" target="_blank">{d.title}</a>, {usd(d.sale_price)}: {DEAL_NOTES[d.slug]}</li>
            ))}
          </ul>
        )}
        {hazet.length ? <DealGrid deals={hazet} /> : <p>No Hazet deals are live right now. <Link className="text-safety-400 hover:underline" href="/brands">See all brands</Link>.</p>}
      </section>

      <section aria-labelledby="warranty">
        <h2 id="warranty" className="mb-2 text-2xl font-black text-white">Warranty: read the ratchet line</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Hazet (as KC Tool publishes it):</strong> &quot;HAZET Limited Lifetime Warranty&quot;, with KC Tool repairing or replacing at its discretion with proof of purchase. The exclusions list includes bits, adapters, &quot;Parts designed to wear (e.g. ratchet internals)&quot;, hammering damage, worn PVC grips and handles, and damage from heat or welding. <a className="text-safety-400 hover:underline" href={KC_WARRANTIES} rel="nofollow noopener" target="_blank">KC Tool warranty page</a>.</li>
          <li><strong className="text-white">Mac Tools:</strong> the ratchet pages above say &quot;Limited Lifetime Warranty&quot;; the torque wrench and creeper pages say 1 year, the air impact 2 years and the multimeter 3 years. Mac&apos;s page says it handles warranty through its distributor network, and if no distributor serves you, you can mail tools to Mac in Columbus, Ohio. <a className="text-safety-400 hover:underline" href={MAC_WARRANTY} rel="nofollow noopener" target="_blank">Mac warranty and returns</a>.</li>
          <li><strong className="text-white">What that means in the bay:</strong> with Hazet bought online, a worn ratchet mechanism is on you; Hazet&apos;s 863HP page points to a rebuild kit. With Mac, the warranty goes through your Mac distributor. Price that in before you decide.</li>
        </ul>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Buy Hazet where the table shows it cheaper and you don&apos;t mind handling warranty yourself:</strong> {cheaper.length ? cheaper.map((p) => p.deal.title.replace(/^Hazet /, "").split(",")[0]).join("; ") : "none of the pairs today"}.</li>
          <li><strong className="text-white">Check the truck first where Mac lists lower:</strong> {pricier.length ? pricier.map((p) => p.deal.title.replace(/^Hazet /, "").split(",")[0]).join("; ") : "none of the pairs today"}.</li>
          <li><strong className="text-white">Compare more brands:</strong> <Link className="text-safety-400 hover:underline" href="/wera-vs-tool-truck-tools">Wera vs the truck</Link>, <Link className="text-safety-400 hover:underline" href="/knipex-vs-tool-truck-pliers">Knipex vs truck pliers</Link>, <Link className="text-safety-400 hover:underline" href="/gearwrench-vs-tekton-for-mechanics">GearWrench vs Tekton</Link>, <Link className="text-safety-400 hover:underline" href="/ratchet-sets-for-mechanics">ratchet sets</Link> and <Link className="text-safety-400 hover:underline" href="/torque-wrenches-for-mechanics">torque wrenches</Link>.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, put the price and weekly payment into the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/b/hazet">all Hazet deals</Link>, <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Hazet prices: each card links to the KC Tool page it was read from, with the check date on the card. Live data from our deals database. Specs from the KC Tool product pages, read {CHECKED}.</li>
          <li>Mac Tools: {PAIRS.map((p, i) => (<span key={p.mac.sku}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={p.mac.url} rel="nofollow noopener" target="_blank">{p.mac.sku}</a> ({usd(p.mac.price)})</span>))}, plus <a className="text-safety-400 hover:underline" href="https://www.mactools.com/products/mrr6pa" rel="nofollow noopener" target="_blank">MRR6PA</a> ($114.99) and <a className="text-safety-400 hover:underline" href="https://www.mactools.com/products/mpf980501" rel="nofollow noopener" target="_blank">MPF980501</a> ($469.99). Price, specs and warranty line read from each product page on {CHECKED}.</li>
          <li>Warranty: <a className="text-safety-400 hover:underline" href={KC_WARRANTIES} rel="nofollow noopener" target="_blank">KC Tool lifetime warranties (Hazet section)</a> and <a className="text-safety-400 hover:underline" href={MAC_WARRANTY} rel="nofollow noopener" target="_blank">Mac Tools warranty and returns</a>, read {CHECKED}. Terms can change; read the full text before you rely on it.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-hazet-vs-tool-truck" />
    </article>
  );
}
