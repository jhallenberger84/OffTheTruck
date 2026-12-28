import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/die-grinders-and-cut-off-tools-for-mechanics";
export const metadata: Metadata = {
  title: "Die grinders and cut-off tools for mechanics: cordless deals vs Mac Tools air prices",
  description:
    "Cordless or air die grinder? Live DeWALT ATOMIC die grinder, Milwaukee M12 FUEL cut-off and DeWALT 4-1/2\" grinder deals next to Mac Tools air die grinder, cut-off tool and grinder prices read from mactools.com, with what's in the box and the warranty line from each page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 2, 2026";

/** Mac Tools air tools, read from each product page on mactools.com (price, warranty line) on CHECKED. Specs from the same page. */
const MAC_TOOLS = [
  { sku: "AG14", url: "https://www.mactools.com/products/ag14", title: "Mac Tools 1/4\" Collet Straight Air Die Grinder (AG14)", price: 129.99, what: "Air tool, 1/4\" collet, straight, 4-3/4\" long, ball-bearing construction, regulator button for speed. 1 year warranty" },
  { sku: "AG14AH", url: "https://www.mactools.com/products/ag14ah", title: "Mac Tools 1/4\" Collet 90° Air Die Grinder (AG14AH)", price: 149.99, what: "Air tool, 1/4\" collet, 90° head, 4-7/8\" long, front exhaust, regulator button for speed. 1 year warranty" },
  { sku: "ATQP30", url: "https://www.mactools.com/products/atqp30", title: "Mac Tools 3\" Low-Noise Air Cut-Off Tool (ATQP30)", price: 189.99, what: "Air tool, 3\" wheel, low-noise (81 dBA listed), 8\" long, rear air regulator, safety throttle lever. 1 year warranty" },
  { sku: "AT35A", url: "https://www.mactools.com/products/at35a", title: "Mac Tools Flex-Head Air Cut-Off Tool 3\" (AT35A)", price: 329.99, what: "Air tool, 3\" wheel, head locks 22-1/2° off center either way, rear exhaust, built-in regulator. 1 year warranty" },
  { sku: "AG4500B", url: "https://www.mactools.com/products/ag4500b", title: "Mac Tools Air Sander/Grinder 4-1/2\" (AG4500B)", price: 369.99, what: "Air tool, 4-1/2\" angle grinder/sander, two-position side handle, 9\" long. 1 year warranty" },
];

/** What each online deal's seller page says (read on CHECKED). */
const DEAL_NOTES: Record<string, string> = {
  "dewalt-dcg422b-right-angle-die-grinder-battery": "20V MAX ATOMIC brushless right angle die grinder, 1/4\" collet, variable speed trigger, electronic brake listed at under 1 second. Comes with one DCB240 4.0Ah battery; charger sold separately.",
  "dewalt-dewalt-20v-max-atomic-right-angle-die-grinder-dcg422b-2x-5-0ah-batteries": "Same DCG422B die grinder with two DCB205 5.0Ah batteries (the bare grinder ships without one). No charger included.",
  "milwaukee-2522-20-m12-fuel-cut-off": "M12 FUEL brushless, 3\" wheel on a 3/8\" arbor, 20,000 RPM listed, reversible blade rotation, LED, tool-free guard. Tool only: battery and charger not included.",
  "dewalt-dewalt-20v-max-brushless-4-1-2-in-paddle-switch-grinder-tool-only-promo-d": "20V MAX brushless 4-1/2\" angle grinder with paddle switch. Tool only: battery and charger not included.",
};

const isGrinderOrCutoff = (d: Deal) => /die grinder|cut ?-?off tool|paddle-switch grinder|angle grinder/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function DieGrindersCutOff() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isGrinderOrCutoff).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const by = (slug: string) => tools.find((d) => d.slug === slug);
  const dg4 = by("dewalt-dcg422b-right-angle-die-grinder-battery");
  const dg5 = by("dewalt-dewalt-20v-max-atomic-right-angle-die-grinder-dcg422b-2x-5-0ah-batteries");
  const cutoff = by("milwaukee-2522-20-m12-fuel-cut-off");
  const grinder = by("dewalt-dewalt-20v-max-brushless-4-1-2-in-paddle-switch-grinder-tool-only-promo-d");
  const [ag14, ag14ah, atqp30, at35a, ag4500b] = MAC_TOOLS;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Die grinders and cut-off tools for mechanics: cordless vs air</h1>
        <p className="mt-3 max-w-3xl">
          Every shop has air, so the question usually isn&apos;t air or nothing. It&apos;s whether a cordless die grinder or cut-off tool is worth buying when the truck sells air versions. Below are the {tools.length} cordless grinder and cut-off deal{tools.length === 1 ? "" : "s"} we track right now, prices last checked {checkedOn} on the seller&apos;s own page, next to five Mac Tools air tools from Mac&apos;s own website. They are not the same tools, so read what each one includes.
        </p>
      </header>

      <TopSignup source="seo-top-grinders-cutoff" />

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Die grinder and cut-off prices, today</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Tool</th><th className="py-2 pr-3">What the seller page says</th><th className="py-2">Price</th>
              </tr>
            </thead>
            <tbody>
              {tools.map((d) => (
                <tr key={d.slug} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="text-safety-400 hover:underline" href={`/go/${d.slug}`} rel="nofollow sponsored noopener" target="_blank">{d.title}</a> at {d.retailer}</td>
                  <td className="py-2 pr-3">{DEAL_NOTES[d.slug] ?? "See the seller page for specs and what's in the box"}</td>
                  <td className="py-2 font-mono font-semibold text-safety-400">{usd(d.sale_price)}</td>
                </tr>
              ))}
              {MAC_TOOLS.map((m) => (
                <tr key={m.sku} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="underline decoration-shop-600 underline-offset-2 hover:text-white" href={m.url} rel="nofollow noopener" target="_blank">{m.title}</a> on mactools.com</td>
                  <td className="py-2 pr-3">{m.what}.</td>
                  <td className="py-2 font-mono font-semibold">{usd(m.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-steel-400">
          Online prices are live from our deals database. Mac Tools prices, specs and warranty lines were read from mactools.com on {CHECKED}; the price on a truck can differ. We searched mactools.com for cordless die grinders and cut-off tools that day and only found air versions, so this is cordless vs air, not a like-for-like match.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {cutoff && (
            <li><strong className="text-white">3&quot; cut-off tool.</strong> Milwaukee&apos;s M12 FUEL 2522-20 is {usd(cutoff.sale_price)} bare at {cutoff.retailer} today. Mac&apos;s 3&quot; low-noise air cut-off (ATQP30) lists at {usd(atqp30.price)} and the flex-head AT35A at {usd(at35a.price)}. If you already own M12 packs, the cordless one is {usd(atqp30.price - cutoff.sale_price)} less than the cheaper Mac and you can take it to the car instead of dragging a hose under it.</li>
          )}
          {(dg4 || dg5) && (
            <li><strong className="text-white">Right angle die grinder.</strong> DeWALT&apos;s DCG422B is {dg4 ? <>{usd(dg4.sale_price)} with one 4.0Ah battery</> : null}{dg4 && dg5 ? " or " : null}{dg5 ? <>{usd(dg5.sale_price)} with two 5.0Ah batteries</> : null} at ToolNut, no charger. Mac&apos;s 90° air die grinder (AG14AH) is {usd(ag14ah.price)} and the straight AG14 is {usd(ag14.price)}. Here the air tool is the cheaper buy{dg4 ? <> by {usd(dg4.sale_price - ag14ah.price)}</> : null}. The cordless one only makes sense if you want it off the hose (exhaust, cleanup in the car, mobile work) or you&apos;re already on DeWALT 20V.</li>
          )}
          {grinder && (
            <li><strong className="text-white">4-1/2&quot; grinder.</strong> DeWALT&apos;s DCG408B paddle-switch grinder is {usd(grinder.sale_price)} bare at {grinder.retailer}. Mac&apos;s 4-1/2&quot; air sander/grinder (AG4500B) lists at {usd(ag4500b.price)}. That&apos;s a {usd(ag4500b.price - grinder.sale_price)} gap before batteries.</li>
          )}
        </ul>
      </section>

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live die grinder and cut-off deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No die grinder or cut-off deals are live right now. <Link className="text-safety-400 hover:underline" href="/c/impacts-power">See impacts and power tools</Link>.</p>}
      </section>

      <section aria-labelledby="warranty">
        <h2 id="warranty" className="mb-2 text-2xl font-black text-white">Warranty, from the pages we read</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Tool</th><th className="py-2">What the page says</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">Mac Tools AG14, AG14AH, ATQP30, AT35A, AG4500B</td>
                <td className="py-2">&quot;1 Year Warranty&quot; on each product page.</td>
              </tr>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">DeWALT DCG422B die grinder</td>
                <td className="py-2">ToolNut&apos;s pages: &quot;3 Year Limited Warranty, 1 Year Free Service, and 90 Day Satisfaction Guaranteed&quot;. The bundled DCB240 and DCB205 batteries also show a 3 year limited warranty.</td>
              </tr>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">Milwaukee M12 FUEL 2522-20 cut-off</td>
                <td className="py-2">ToolNut&apos;s page: &quot;5 Year Limited Warranty&quot;.</td>
              </tr>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">DeWALT DCG408B grinder</td>
                <td className="py-2">ToolNut&apos;s page doesn&apos;t state a warranty term, so check DeWALT&apos;s before you rely on one.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm">The practical point: the Mac air tools above all show 1 year on mactools.com, while the cordless ones we could read show 3 to 5 years on the seller&apos;s page.</p>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Air is still the cheap, light option at the bench.</strong> If your stall has a good air drop, an air die grinder is cheaper up front and has no battery to wear out. Use a regulator and oil it.</li>
          <li><strong className="text-white">Cordless wins away from the hose.</strong> Exhaust work under the car, rusted bolts in the wheel well, road calls, or a shop with weak air: that&apos;s where a cordless cut-off pays for itself.</li>
          <li><strong className="text-white">Stay on one battery platform.</strong> A bare tool on batteries you already own is the real deal. Buying a new platform just for one grinder rarely is. See <Link className="text-safety-400 hover:underline" href="/cordless-tool-batteries-for-mechanics">battery prices per Ah</Link>.</li>
          <li><strong className="text-white">Do the payment math.</strong> If one of these is going on a truck account, put the price and weekly payment into the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/c/impacts-power">impacts and power tool deals</Link>, <Link className="text-safety-400 hover:underline" href="/impact-wrenches-for-mechanics">impact wrenches</Link>, <Link className="text-safety-400 hover:underline" href="/milwaukee-vs-dewalt-for-mechanics">Milwaukee vs DeWALT</Link>, <Link className="text-safety-400 hover:underline" href="/work-lights-for-mechanics">work lights</Link>, <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online prices: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Specs and warranty lines from the ToolNut product pages on the cards, read {CHECKED}.</li>
          <li>Mac Tools: {MAC_TOOLS.map((m, i) => (<span key={m.sku}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.sku}</a> ({usd(m.price)})</span>))}. Price, specs and warranty line read from each product page on {CHECKED}.</li>
          <li>Terms can change; read the full warranty text before you rely on it.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-grinders-cutoff" />
    </article>
  );
}
