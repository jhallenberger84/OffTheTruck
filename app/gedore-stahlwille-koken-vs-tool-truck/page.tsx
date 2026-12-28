import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/gedore-stahlwille-koken-vs-tool-truck";
export const metadata: Metadata = {
  title: "Gedore, Stahlwille and Koken vs tool truck prices (Mac Tools)",
  description:
    "Are German and Japanese hand tools cheaper than the truck? Six tools (32 mm socket, spark plug socket, 14 mm ratcheting wrench, side cutters, bit ratchet, thin-wall wheel socket) from Gedore, Stahlwille and Koken next to the closest Mac Tools price.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 9, 2026";
const MAC_WARRANTY = "https://www.mactools.com/pages/warranty-and-returns";

type Truck = { sku: string; title: string; price: number; url: string; spec: string };
type Row = { id: string; tool: string; slug: string; online: string; mac: Truck; note: string };

/** Mac side read from each product page on mactools.com on CHECKED (price, features, specs, warranty line). Online side is the live deal from our database; specs from the seller's product page (KC Tool) or the deal title (Amazon). */
const ROWS: Row[] = [
  {
    id: "axle",
    tool: "1/2\" drive 32 mm socket (axle nuts)",
    slug: "gedore-19-32-axle-nut-socket-32mm",
    online: "DIN 3124 hand socket, knurled grip, 31CrV3 vanadium steel, chrome-plated",
    mac: { sku: "V232MMR", title: "Mac Tools 1/2\" Drive Socket 32mm (V232MMR)", price: 55.99, url: "https://www.mactools.com/products/v232mmr", spec: "Mac-Drive design, made in USA, Limited Lifetime Warranty" },
    note: "Both are standard hand sockets. Mac's extra-long 1/2\" axle nut socket 32mm (454732) is $39.99 if you need the reach.",
  },
  {
    id: "plug",
    tool: "13/16\" (20.8 mm) spark plug socket",
    slug: "gedore-52-mh-magnetic-spark-plug-socket-20-8mm",
    online: "3/8\" drive, two magnets in the hex hold the plug, wide opening",
    mac: { sku: "SC2632R", title: "Mac Tools Spark Plug Socket 13/16\" (SC2632R)", price: 19.99, url: "https://www.mactools.com/products/sc2632r", spec: "2.75\" long, knurled, Limited Lifetime Warranty" },
    note: "Mac's page doesn't say how its socket holds the plug. Here the truck is cheaper, and we say so.",
  },
  {
    id: "ratchwrench",
    tool: "14 mm ratcheting combination wrench, 12-point",
    slug: "stahlwille-17f-ratcheting-wrench-14mm",
    online: "72 tooth, 5° swing, flip the wrench to reverse (no switch), flat ring end",
    mac: { sku: "RWO214MMPTA", title: "Mac Tools Reversible Ratcheting Wrench 14mm 12-PT (RWO214MMPTA)", price: 43.99, url: "https://www.mactools.com/products/rwo214mmpta", spec: "12-pt fine-tooth box end, 5° swing, reversible, Limited Lifetime Warranty" },
    note: "Close match. Mac's has a reversing switch; the Stahlwille flips over.",
  },
  {
    id: "cutters",
    tool: "Diagonal side cutters, about 6\"",
    slug: "stahlwille-6600-vde-side-cutters-140-mm-dip-coated",
    online: "140 mm (5.5\"), VDE insulated dip-coated handles, edges about 63 HRC",
    mac: { sku: "P6DCA", title: "Mac Tools Diagonal Cutter Pliers 6.25\" (P6DCA)", price: 33.99, url: "https://www.mactools.com/products/p6dca", spec: "6.25\", plastisol-dipped handles, Limited Lifetime Warranty" },
    note: "Mac's page lists no insulation rating, so the Stahlwille VDE cutter is the higher-spec tool here.",
  },
  {
    id: "bitratchet",
    tool: "1/4\" hex bit ratchet",
    slug: "gedore-671-m-003-bit-ratchet-set",
    online: "3 pc set: 60-tooth bit ratchet with 180° swivel head, extension/T-handle, 1/4\" square adapter, 4.65\" long",
    mac: { sku: "MR5BD", title: "Mac Tools 1/4\" Hex Bit Ratchet (MR5BD)", price: 74.99, url: "https://www.mactools.com/products/mr5bd", spec: "Ultra-compact, high tooth count, Limited Lifetime Warranty" },
    note: "Not identical: the Gedore is a multi-use set, the Mac a single compact ratchet. Mac's 5\" MRBD4F is $87.99.",
  },
  {
    id: "wheel",
    tool: "1/2\" drive 22 mm thin-wall wheel nut socket",
    slug: "koken-14145pm-22mm-wheel-nut-socket",
    online: "Thin-wall, 110 mm long (from the listing title)",
    mac: { sku: "DTS-22M", title: "Mac Tools 1/2\" Drive Thin-Wall Impact Socket 22mm (DTS-22M)", price: 56.99, url: "https://www.mactools.com/products/dts-22m", spec: "Thin wall for lug nuts where standard sockets won't fit, Limited Lifetime Warranty" },
    note: "Same job. Amazon prices move often, so check the card for the latest.",
  },
];

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function GermanJapaneseVsTruck() {
  const f = await catalogFacts();
  const rows = ROWS.map((r) => ({ ...r, deal: f.deals.find((d) => d.slug === r.slug) }));
  const live = rows.filter((r): r is typeof r & { deal: Deal } => Boolean(r.deal));
  const brandDeals = f.deals.filter((d) => ["Gedore", "Stahlwille", "Koken"].includes(d.brand));
  const checkedOn = brandDeals.length ? latest(brandDeals) : null;
  const onlineTotal = live.reduce((s, r) => s + r.deal.sale_price, 0);
  const macTotal = live.reduce((s, r) => s + r.mac.price, 0);
  const onlineLess = live.filter((r) => r.deal.sale_price < r.mac.price);
  const macLess = live.filter((r) => r.mac.price < r.deal.sale_price);
  const gap = (a: number, b: number) => Math.abs(a - b);

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Brand check, truck prices read {CHECKED}</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Gedore, Stahlwille and Koken vs the tool truck</h1>
        <p className="mt-3 max-w-3xl">
          Gedore and Stahlwille are German hand-tool makers and Koken is Japanese. Their tools rarely show up on a truck, but some of them sell online for less than the truck brand&apos;s own list price.{live.length > 0 && <> We matched {live.length} of their tools on sale right now with the closest Mac Tools tool. Added up, the online side is {usd(onlineTotal)} and the Mac side {usd(macTotal)}{macLess.length > 0 ? <>, and on {macLess.length === 1 ? "one of them" : `${macLess.length} of them`} the truck is cheaper</> : null}.</>} Online prices are live from our deals database{checkedOn ? <>, last checked {checkedOn} on the seller&apos;s own page</> : null}.
        </p>
      </header>

      <TopSignup source="seo-top-german-japanese-vs-truck" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live Gedore, Stahlwille and Koken deals ({brandDeals.length})</h2>
        {brandDeals.length ? <DealGrid deals={brandDeals} /> : <p>None of these brands have a deal live right now. <Link className="text-safety-400 hover:underline" href="/">See all {f.total} current deals</Link>.</p>}
        <p className="mt-3 text-xs text-steel-400">&ldquo;Compare-at&rdquo; and list prices are the retailer&apos;s own figure, so treat the percent-off as a hint. Prices can change after we check.</p>
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Tool by tool: online vs Mac Tools</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Tool</th><th className="py-2 pr-3">Online (live deal)</th><th className="py-2 pr-3">Mac Tools (mactools.com)</th><th className="py-2">Notes</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-shop-800 align-top">
                  <td className="py-2 pr-3 font-semibold text-white">{r.tool}</td>
                  <td className="py-2 pr-3">{r.deal ? <><a className="text-safety-400 hover:underline" href={`/go/${r.deal.slug}`} rel="nofollow sponsored noopener" target="_blank">{r.deal.title}</a> at {r.deal.retailer}: <span className="font-mono font-semibold text-safety-400">{usd(r.deal.sale_price)}</span><br /><span className="text-xs text-steel-400">{r.online}</span></> : <span className="text-steel-400">Deal not live right now</span>}</td>
                  <td className="py-2 pr-3"><a className="underline decoration-shop-600 underline-offset-2 hover:text-white" href={r.mac.url} rel="nofollow noopener" target="_blank">{r.mac.title}</a>: <span className="font-mono font-semibold">{usd(r.mac.price)}</span><br /><span className="text-xs text-steel-400">{r.mac.spec}</span></td>
                  <td className="py-2">{r.deal ? (r.deal.sale_price < r.mac.price ? <>Online {usd(gap(r.deal.sale_price, r.mac.price))} less. </> : r.deal.sale_price > r.mac.price ? <>Mac {usd(gap(r.deal.sale_price, r.mac.price))} less. </> : "Same price. ") : null}{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-steel-400">
          Mac prices are the list price on mactools.com, read {CHECKED}; the price on the truck can differ, so ask your dealer. We matched on size and job, not brand prestige, and the notes say where the match isn&apos;t exact.
        </p>
      </section>

      <section aria-labelledby="takeaways">
        <h2 id="takeaways" className="mb-2 text-2xl font-black text-white">What the numbers say</h2>
        <ul className="list-disc space-y-2 pl-5">
          {onlineLess.length > 0 && <li><strong className="text-white">Online is cheaper on {onlineLess.length} of {live.length}.</strong> {onlineLess.map((r) => r.tool.split(" (")[0].toLowerCase()).join("; ")}.</li>}
          {macLess.length > 0 && <li><strong className="text-white">Not every truck price loses.</strong> On the {macLess.map((r) => r.tool.toLowerCase()).join(", ")}, the Mac list price is lower. The Gedore has magnets to hold the plug; if you don&apos;t need that, the truck socket is the better buy.</li>}
          <li><strong className="text-white">Single sockets and wrenches are where the big gaps hide.</strong> A one-off 32 mm or 22 mm socket on the truck runs $40 to $57 on Mac&apos;s site. Those are the tools you buy once for one job, so they&apos;re a good place to shop around.</li>
          <li><strong className="text-white">Warranty is the trade-off.</strong> Every Mac page above says Limited Lifetime Warranty, and the dealer can swap it in the bay. Online, a claim goes through the seller or the brand. See <Link className="text-safety-400 hover:underline" href="/tool-warranties-for-mechanics">tool warranties for mechanics</Link> before you decide.</li>
        </ul>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to use this, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Buy the oddball sizes online.</strong> Axle nut sockets, thin-wall wheel sockets and spark plug sockets are easy to match by size.</li>
          <li><strong className="text-white">Check the deal date.</strong> KC Tool and Amazon prices move. Each card shows when we last checked it.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More brand checks: <Link className="text-safety-400 hover:underline" href="/hazet-vs-tool-truck-tools">Hazet vs the truck</Link>, <Link className="text-safety-400 hover:underline" href="/wera-vs-tool-truck-tools">Wera vs the truck</Link>, <Link className="text-safety-400 hover:underline" href="/knipex-vs-tool-truck-pliers">Knipex vs truck pliers</Link>, <Link className="text-safety-400 hover:underline" href="/matco-vs-mac-tools-prices">Matco vs Mac Tools</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Mac Tools: {ROWS.map((r, i) => (<span key={r.mac.sku}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={r.mac.url} rel="nofollow noopener" target="_blank">{r.mac.sku}</a> ({usd(r.mac.price)})</span>))}, plus <a className="text-safety-400 hover:underline" href="https://www.mactools.com/products/454732" rel="nofollow noopener" target="_blank">454732</a> ($39.99) and <a className="text-safety-400 hover:underline" href="https://www.mactools.com/products/mrbd4f" rel="nofollow noopener" target="_blank">MRBD4F</a> ($87.99). Price, features, specs and warranty line read from each product page on {CHECKED}. <a className="text-safety-400 hover:underline" href={MAC_WARRANTY} rel="nofollow noopener" target="_blank">Mac warranty and returns</a>.</li>
          <li>Online deals: live from our deals database, each linked to the seller&apos;s page with its check date. Gedore and Stahlwille specs from the KC Tool product pages, read {CHECKED}; Koken spec from the Amazon listing title.</li>
          <li>Brand background: <a className="text-safety-400 hover:underline" href="https://www.gedore.com/" rel="nofollow noopener" target="_blank">gedore.com</a> (Remscheid, Germany), <a className="text-safety-400 hover:underline" href="https://stahlwille.com/de_de" rel="nofollow noopener" target="_blank">stahlwille.com</a> (&ldquo;Made-in-Germany&rdquo; hand tools), <a className="text-safety-400 hover:underline" href="https://www.koken-tool.co.jp/en/" rel="nofollow noopener" target="_blank">koken-tool.co.jp</a> (Kakegawa, Shizuoka, Japan), read {CHECKED}.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-german-japanese-vs-truck" />
    </article>
  );
}
