import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/matco-vs-mac-tools-prices";
export const metadata: Metadata = {
  title: "Matco vs Mac Tools prices: which tool truck is cheaper?",
  description:
    "Seven everyday tools priced on matcotools.com and mactools.com the same day (3/8\" and 1/2\" ratchets, groove-joint pliers, 1/2\" torque wrench, metric wrench set, multimeter, creeper), next to the closest live online deal.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 8, 2026";
const MATCO_WARRANTY = "https://www.matcotools.com/customercare/warranty-info";
const MAC_WARRANTY = "https://www.mactools.com/pages/warranty-and-returns";

type Side = { sku: string; title: string; price: number; url: string; spec: string };
type Row = { id: string; tool: string; matco: Side; mac: Side; onlineSlug?: string; online?: string; note: string };

/** Both truck sides read from each product page on matcotools.com and mactools.com on CHECKED (price, features/specs, and the warranty line on Mac's page). Online side is the live deal from our database. */
const ROWS: Row[] = [
  {
    id: "r38",
    tool: "3/8\" fine-tooth ratchet",
    matco: { sku: "BFR88", title: "Matco 3/8\" Drive 8\" eighty8 Tooth Fixed Ratchet (BFR88)", price: 139.95, url: "https://www.matcotools.com/catalog/product/bfr88/3-8-drive-8-eighty8-tooth-fixed-ratchet", spec: "88 teeth, swing arc \"just over 4°\", 8\", made in USA" },
    mac: { sku: "XR790S", title: "Mac Tools Max90 3/8\" Ratchet, 7\" metal (XR790S)", price: 144.99, url: "https://www.mactools.com/products/xr790s", spec: "90 teeth, 4° swing, 7\", Limited Lifetime Warranty" },
    onlineSlug: "hazet-8816hp-3-8-fine-tooth-ratchet",
    online: "90 teeth, 4° swing, 200 mm (about 7.9\"), made in Germany",
    note: "Close match on all three: fixed head, about 4° swing, 7 to 8 inches.",
  },
  {
    id: "r12",
    tool: "1/2\" fine-tooth ratchet",
    matco: { sku: "CFR108", title: "Matco 1/2\" Drive 10\" eighty8 Tooth Fixed Ratchet (CFR108)", price: 199.95, url: "https://www.matcotools.com/catalog/product/cfr108/1-2-drive-10-eighty8-tooth-fixed-ratchet", spec: "88 teeth, swing arc \"just over 4°\", 10\", made in USA" },
    mac: { sku: "VR1190K", title: "Mac Tools 1/2\" Drive Axis Metal-Handle Ratchet, 11\" (VR1190K)", price: 194.99, url: "https://www.mactools.com/products/vr1190k", spec: "4° swing arc, 11\", made in USA, Limited Lifetime Warranty" },
    onlineSlug: "hazet-916hp-1-2-fine-tooth-ratchet",
    online: "90 teeth, 4° swing, 275 mm (10.8\"), made in Germany",
    note: "Close match. Mac's page gives the 4° swing but no tooth count.",
  },
  {
    id: "pliers",
    tool: "12\" groove-joint pliers",
    matco: { sku: "PGJ12M", title: "Matco 12\" Groove Joint Pliers (PGJ12M)", price: 56.95, url: "https://www.matcotools.com/catalog/product/pgj12m/12-groove-joint-pliers", spec: "12\", jaw opens 0 to 2-3/8\"" },
    mac: { sku: "P12TGA", title: "Mac Tools 12\" Tongue and Groove Pliers (P12TGA)", price: 54.99, url: "https://www.mactools.com/products/p12tga", spec: "12\", 6 adjustment positions, Limited Lifetime Warranty" },
    note: "No 12\" pliers deal is live right now. The closest is the 7-1/4\" Knipex Cobra ES (narrow jaws), listed below the table.",
  },
  {
    id: "torque",
    tool: "1/2\" torque wrench, about 50-250 ft-lb",
    matco: { sku: "TRC250K", title: "Matco 1/2\" Drive Fixed 50-250 ft-lb Torque Wrench (TRC250K)", price: 479.95, url: "https://www.matcotools.com/catalog/product/trc250k/1-2-drive-fixed-50-250-ft-lbs-torque-wrench", spec: "click type, 72-tooth reversible head, 3% CW / 5% CCW" },
    mac: { sku: "TWV250P", title: "Mac Tools Split Beam Torque Wrench, 40-250 ft-lb (TWV250P)", price: 459.99, url: "https://www.mactools.com/products/twv250p", spec: "split beam, flex head, +/-4% clockwise, 1 Year Warranty" },
    onlineSlug: "tekton-trq99903-split-beam-torque-set-outlet",
    online: "two split-beam wrenches: 3/8\" 26-130 Nm and 1/2\" 70-350 Nm (Tekton's page)",
    note: "Loose match: the Tekton price buys two wrenches (3/8\" and 1/2\"), the truck prices are for one.",
  },
  {
    id: "wrenches",
    tool: "Metric combination wrench set",
    matco: { sku: "SMCLM132A", title: "Matco 13 pc Long Metric Combination Wrench Set (SMCLM132A)", price: 299.95, url: "https://www.matcotools.com/catalog/product/smclm132a/13-piece-long-metric-combination-wrench-set", spec: "7-19 mm, no skipped sizes, long pattern" },
    mac: { sku: "SCLM14RBRT12", title: "Mac Tools 14 pc Metric R.B.R.T. Combination Wrench Set, 12 pt (SCLM14RBRT12)", price: 349.99, url: "https://www.mactools.com/products/sclm14rbrt12", spec: "6-19 mm, 12 pt box end" },
    onlineSlug: "capri-combination-wrench-set-metric-19pc",
    online: "19 pc, 6-24 mm, with tray",
    note: "Loose match on piece count. Matco's standard-length 15 pc set (SMCM152K, 6-20 mm) is $469.95.",
  },
  {
    id: "meter",
    tool: "Digital multimeter",
    matco: { sku: "MDDMM300", title: "Matco 1,000V AC/DC Multimeter (MDDMM300)", price: 199.95, url: "https://www.matcotools.com/catalog/product/mddmm300/1-000v-ac-dc-multimeter", spec: "True RMS, CAT IV 600V / CAT III 1,000V, 10 A" },
    mac: { sku: "EM730", title: "Mac Tools Pro Digital Multimeter (EM730)", price: 299.99, url: "https://www.mactools.com/products/em730", spec: "CAT III 1000V / CAT IV 600V, 10 A, 3 Year Warranty" },
    onlineSlug: "hazet-2152-600-multimeter",
    online: "True RMS, CAT III 600 V, 10 A (KC Tool's page)",
    note: "Same safety rating on the two truck meters; Matco's is $100 less. Matco's cheaper MD251 is $164.95.",
  },
  {
    id: "creeper",
    tool: "Padded creeper",
    matco: { sku: "MTCV6ADJ", title: "Matco 40\" Adjustable Headrest Creeper, red (MTCV6ADJ)", price: 260.95, url: "https://www.matcotools.com/catalog/product/mtcv6adj/40-adjustable-headrest-creeper-red", spec: "570 lb, six 2-1/2\" rollers, adjustable headrest" },
    mac: { sku: "CR189VR", title: "Mac Tools Padded Steel Creeper, red (CR189VR)", price: 234.99, url: "https://www.mactools.com/products/cr189vr", spec: "570 lb, six 2-1/2\" casters, 1 Year Warranty" },
    onlineSlug: "hazet-195n-2-mechanics-creeper",
    online: "one-piece plastic body, 330 lb limit",
    note: "The two truck creepers are a close match. The Hazet is a different build with a lower weight limit.",
  },
];

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function MatcoVsMacTools() {
  const f = await catalogFacts();
  const bySlug = (s?: string) => (s ? f.deals.find((d) => d.slug === s) : undefined);
  const rows = ROWS.map((r) => ({ ...r, deal: bySlug(r.onlineSlug) }));
  const extra = bySlug("knipex-cobra-es-87-51-180");
  const matched = [...rows.map((r) => r.deal), extra].filter((d): d is Deal => Boolean(d));
  const checkedOn = matched.length ? latest(matched) : null;
  const matcoTotal = ROWS.reduce((s, r) => s + r.matco.price, 0);
  const macTotal = ROWS.reduce((s, r) => s + r.mac.price, 0);
  const matcoLess = ROWS.filter((r) => r.matco.price < r.mac.price);
  const macLess = ROWS.filter((r) => r.mac.price < r.matco.price);
  const gap = (a: number, b: number) => Math.abs(a - b);
  const r38 = rows.find((r) => r.id === "r38");
  const r12 = rows.find((r) => r.id === "r12");

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Truck vs truck, prices read {CHECKED}</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Matco vs Mac Tools: which tool truck is cheaper?</h1>
        <p className="mt-3 max-w-3xl">
          If you&apos;ve got both a Matco and a Mac truck stopping at the shop, the honest answer is that it depends on the tool. We priced seven everyday tools on matcotools.com and mactools.com on the same day. Added up, the Matco side comes to {usd(matcoTotal)} and the Mac side to {usd(macTotal)}, a {usd(gap(matcoTotal, macTotal))} difference across all seven, and the multimeter alone accounts for {usd(gap(ROWS[5].matco.price, ROWS[5].mac.price))} of it. Next to each pair is the closest deal we track online{checkedOn ? <>, prices last checked {checkedOn} on the seller&apos;s own page</> : null}.
        </p>
      </header>

      <TopSignup source="seo-top-matco-vs-mac" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live online deals that match these tools ({matched.length})</h2>
        {matched.length ? <DealGrid deals={matched} /> : <p>None of the matching deals are live right now. <Link className="text-safety-400 hover:underline" href="/">See all {f.total} current deals</Link>.</p>}
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Matco vs Mac Tools vs online, tool by tool</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Tool</th><th className="py-2 pr-3">Matco (matcotools.com)</th><th className="py-2 pr-3">Mac Tools (mactools.com)</th><th className="py-2 pr-3">Closest online deal</th><th className="py-2">Notes</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-shop-800 align-top">
                  <td className="py-2 pr-3 font-semibold text-white">{r.tool}</td>
                  <td className="py-2 pr-3"><a className="underline decoration-shop-600 underline-offset-2 hover:text-white" href={r.matco.url} rel="nofollow noopener" target="_blank">{r.matco.title}</a>: <span className="font-mono font-semibold">{usd(r.matco.price)}</span><br /><span className="text-xs text-steel-400">{r.matco.spec}</span></td>
                  <td className="py-2 pr-3"><a className="underline decoration-shop-600 underline-offset-2 hover:text-white" href={r.mac.url} rel="nofollow noopener" target="_blank">{r.mac.title}</a>: <span className="font-mono font-semibold">{usd(r.mac.price)}</span><br /><span className="text-xs text-steel-400">{r.mac.spec}</span></td>
                  <td className="py-2 pr-3">{r.deal ? <><a className="text-safety-400 hover:underline" href={`/go/${r.deal.slug}`} rel="nofollow sponsored noopener" target="_blank">{r.deal.title}</a> at {r.deal.retailer}: <span className="font-mono font-semibold text-safety-400">{usd(r.deal.sale_price)}</span>{r.online ? <><br /><span className="text-xs text-steel-400">{r.online}</span></> : null}</> : <span className="text-steel-400">No matching deal live right now</span>}</td>
                  <td className="py-2">{r.matco.price === r.mac.price ? "Same price. " : r.matco.price < r.mac.price ? <>Matco {usd(gap(r.matco.price, r.mac.price))} less. </> : <>Mac {usd(gap(r.matco.price, r.mac.price))} less. </>}{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-steel-400">
          Truck prices are the list price on each brand&apos;s own website, read {CHECKED}. The price on the truck can differ (distributors run their own deals), so ask your dealer. Online prices are live from our deals database; each card links to the seller&apos;s page. Snap-on&apos;s online store didn&apos;t show prices when we loaded it, so Snap-on isn&apos;t in this table.
        </p>
      </section>

      <section aria-labelledby="takeaways">
        <h2 id="takeaways" className="mb-2 text-2xl font-black text-white">What the numbers say</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Neither truck is cheaper across the board.</strong> Matco listed lower on {matcoLess.map((r) => r.tool.toLowerCase()).join(", ")}. Mac listed lower on {macLess.map((r) => r.tool.toLowerCase()).join(", ")}.</li>
          <li><strong className="text-white">On most hand tools the two trucks are within a few dollars.</strong> The 3/8&quot; ratchets are {usd(gap(ROWS[0].matco.price, ROWS[0].mac.price))} apart, the 1/2&quot; ratchets {usd(gap(ROWS[1].matco.price, ROWS[1].mac.price))}, the 12&quot; pliers {usd(gap(ROWS[2].matco.price, ROWS[2].mac.price))}. Pick the truck on the tool you like and the dealer you trust, not the sticker.</li>
          <li><strong className="text-white">The big gaps are electronics and sets.</strong> The two truck multimeters carry the same CAT III 1000V / CAT IV 600V rating, and Matco&apos;s is {usd(gap(ROWS[5].matco.price, ROWS[5].mac.price))} less. On wrench sets, compare sizes, not piece counts: the Mac set starts at 6 mm, the Matco long set at 7 mm.</li>
          {r38?.deal && r12?.deal && <li><strong className="text-white">Online beats both on the ratchets.</strong> Hazet&apos;s 90-tooth 3/8&quot; is {usd(r38.deal.sale_price)} and its 1/2&quot; is {usd(r12.deal.sale_price)} at {r12.deal.retailer} right now, against {usd(Math.min(ROWS[1].matco.price, ROWS[1].mac.price))} or more for a 1/2&quot; on either truck. What you give up is the swap in the bay: online, warranty claims go through the seller or the brand.</li>}
          <li><strong className="text-white">Warranty lines differ by tool, not just by brand.</strong> On Mac&apos;s pages the ratchets and pliers say Limited Lifetime Warranty, the multimeter 3 years, and the torque wrench and creeper 1 year. Matco&apos;s product pages list a free warranty return on items bought on matcotools.com and send you to your Matco distributor for purchases made offline. We compared both brands&apos; terms in <Link className="text-safety-400 hover:underline" href="/tool-warranties-for-mechanics">tool warranties for mechanics</Link>.</li>
          <li><strong className="text-white">Both sell online now.</strong> Matco&apos;s product pages show free shipping on orders over $75 and a 30-day return on most items bought on matcotools.com (toolboxes, tool carts, diagnostics, welders, shop equipment and items over 150 lb excluded). Mac sells on mactools.com too, though some items, like the EM730 meter, showed as not available to order online when we checked.</li>
        </ul>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to use this, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Get the other truck&apos;s price before you sign.</strong> The website price is a fair starting point to bring to either dealer.</li>
          <li><strong className="text-white">Buy the wear-and-tear basics where they&apos;re cheapest.</strong> Ratchets, wrenches and pliers have long warranties from most brands. See <Link className="text-safety-400 hover:underline" href="/ratchet-sets-for-mechanics">ratchet sets</Link>, <Link className="text-safety-400 hover:underline" href="/wrench-sets-for-mechanics">wrench sets</Link>, <Link className="text-safety-400 hover:underline" href="/torque-wrenches-for-mechanics">torque wrenches</Link> and <Link className="text-safety-400 hover:underline" href="/hazet-vs-tool-truck-tools">Hazet vs the truck</Link>.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, run the price and weekly payment through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, <Link className="text-safety-400 hover:underline" href="/vs">truck vs online, item by item</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Matco: {ROWS.map((r, i) => (<span key={r.matco.sku}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={r.matco.url} rel="nofollow noopener" target="_blank">{r.matco.sku}</a> ({usd(r.matco.price)})</span>))}, plus <a className="text-safety-400 hover:underline" href="https://www.matcotools.com/catalog/product/smcm152k/15-piece-metric-combination-wrench-set" rel="nofollow noopener" target="_blank">SMCM152K</a> ($469.95) and <a className="text-safety-400 hover:underline" href="https://www.matcotools.com/catalog/product/md251/matco-basic-digital-multimeter" rel="nofollow noopener" target="_blank">MD251</a> ($164.95). Price, features and specs read from each product page on {CHECKED}. <a className="text-safety-400 hover:underline" href={MATCO_WARRANTY} rel="nofollow noopener" target="_blank">Matco warranty info</a>.</li>
          <li>Mac Tools: {ROWS.map((r, i) => (<span key={r.mac.sku}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={r.mac.url} rel="nofollow noopener" target="_blank">{r.mac.sku}</a> ({usd(r.mac.price)})</span>))}. Price, features, specs and warranty line read from each product page on {CHECKED}. <a className="text-safety-400 hover:underline" href={MAC_WARRANTY} rel="nofollow noopener" target="_blank">Mac warranty and returns</a>.</li>
          <li>Online deals: live from our deals database, each linked to the seller&apos;s page with its check date. Specs from the KC Tool product pages (Hazet) and Tekton&apos;s TRQ99903 page, read {CHECKED}.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-matco-vs-mac" />
    </article>
  );
}
