import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/wrench-sets-for-mechanics";
export const metadata: Metadata = {
  title: "Wrench sets for mechanics: online deals vs Mac Tools truck prices",
  description:
    "Is a $765 truck wrench set worth it? Live combination, open-end, offset box and ratcheting wrench deals (Capri, Stahlwille, GearWrench, Wera) next to Mac Tools metric wrench set prices read from mactools.com, plus what each warranty says.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "November 29, 2026";
/** Mac Tools metric wrench sets, read from each product page on mactools.com (price, sizes, features) on CHECKED. */
const MAC_WRENCHES = [
  { sku: "SMB19KS", url: "https://www.mactools.com/products/smb19ks", title: "Mac Tools 19 pc Metric Knuckle Saver Combination Wrench Set, 12-pt (SMB19KS)", price: 764.99, what: "19 combination wrenches, 6-24 mm, long standard length, pouch" },
  { sku: "SMB14K2KS", url: "https://www.mactools.com/products/smb14k2ks", title: "Mac Tools 14 pc Knuckle Saver Metric Combination Wrench Set (SMB14K2KS)", price: 494.99, what: "14 combination wrenches, 6-19 mm, 12-pt box, anti-slip open end, extended length" },
  { sku: "SCLM14RBRT12", url: "https://www.mactools.com/products/sclm14rbrt12", title: "Mac Tools 14 pc Metric R.B.R.T. Combination Wrench Set, 12-pt (SCLM14RBRT12)", price: 349.99, what: "14 combination wrenches, 6-19 mm; page says the open end is designed to turn a 60% rounded fastener" },
  { sku: "SBODM52PTR", url: "https://www.mactools.com/products/sbodm52ptr", title: "Mac Tools 5 pc Metric Long Deep-Offset Double-Box Wrench Set, 12-pt (SBODM52PTR)", price: 279.99, what: "5 double-box wrenches, 10-19 mm, 60° offset each end, long length" },
  { sku: "E111106-US", url: "https://www.mactools.com/products/e111106-us", title: "Mac Tools 12 pc Metric Reversible Combination Ratcheting Wrench Set, 12-pt (E111106-US)", price: 264.99, what: "12 ratcheting combination wrenches, 72-tooth (5° swing), direction switch in the handle; the page doesn't list the sizes" },
];

/** What each online deal's seller page says (read on CHECKED). */
const DEAL_NOTES: Record<string, string> = {
  "capri-combination-wrench-set-metric-19pc":
    "19 combination wrenches, 6-24 mm (every size, no gaps), 12-point box with 15° offset, longer than standard pattern, mechanic's tray; listing says it meets ASME B107.100 and shows a lifetime manufacturer warranty.",
  "stahlwille-10-5-open-end-wrench-set":
    "5 double open-end wrenches covering 10 sizes: 8x9, 10x11, 12x13, 14x15, 17x19 mm, roll-up wallet, made in Germany. KC Tool showed 10+ in stock today.",
  "stahlwille-17f-ratcheting-wrench-14mm":
    "One 14 mm combination ratcheting wrench, 72-tooth (5° swing), no switch (flip it over to reverse), made in Taiwan. Sold one size at a time; other sizes from 8 to 24 mm are listed on the page.",
};

const isWrench = (d: Deal) => d.category === "wrenches" && !/plier/i.test(d.title);
const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function WrenchSets() {
  const f = await catalogFacts();
  const wrenches = f.deals.filter(isWrench).sort((a, b) => a.sale_price - b.sale_price);
  const pairs = wrenches.filter((d) => d.truck_price && d.truck_brand);
  const checkedOn = latest(wrenches);
  const capri = wrenches.find((d) => d.slug === "capri-combination-wrench-set-metric-19pc");
  const mac19 = MAC_WRENCHES[0];

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Wrench sets for mechanics: online deals vs the truck</h1>
        <p className="mt-3 max-w-3xl">
          A full metric wrench set is one of the first big buys for a new tech, and one of the easiest to put on a truck account. Below are the {wrenches.length} wrench deal{wrenches.length === 1 ? "" : "s"} we track right now (combination, open-end, offset box, ratcheting and self-setting), prices last checked {checkedOn} on the seller&apos;s own page, next to the metric wrench sets Mac Tools lists on its own website.
        </p>
      </header>

      <TopSignup source="seo-top-wrench-sets" />

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Wrench set prices, today</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Wrenches</th><th className="py-2 pr-3">What the seller page says</th><th className="py-2">Price</th>
              </tr>
            </thead>
            <tbody>
              {wrenches.map((d) => (
                <tr key={d.slug} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="text-safety-400 hover:underline" href={`/go/${d.slug}`} rel="nofollow sponsored noopener" target="_blank">{d.title}</a> at {d.retailer}</td>
                  <td className="py-2 pr-3">{DEAL_NOTES[d.slug] ?? "See the seller page for sizes and details"}</td>
                  <td className="py-2 font-mono font-semibold text-safety-400">{usd(d.sale_price)}</td>
                </tr>
              ))}
              {MAC_WRENCHES.map((m) => (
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
          Online prices are live from our deals database. Mac Tools prices and set contents were read from mactools.com on {CHECKED}; the price on a truck can differ. Piece counts and size ranges don&apos;t line up exactly, so compare the sizes before you compare the prices.
        </p>
        {capri && (
          <p className="mt-3">
            The closest match is the full metric combination set. Capri&apos;s 19-piece set covers 6-24 mm for {usd(capri.sale_price)} at {capri.retailer} today. Mac&apos;s 19-piece Knuckle Saver set (SMB19KS) covers the same 6-24 mm range and lists at {usd(mac19.price)} on mactools.com, a difference of {usd(mac19.price - capri.sale_price)}. They aren&apos;t the same wrench: Mac&apos;s page describes a Knuckle Saver box end and long standard length, Capri&apos;s a WaveDrive 12-point box and a longer-than-standard pattern. Whether that&apos;s worth the gap is your call, but now you know the size of the gap.
          </p>
        )}
      </section>

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live wrench deals ({wrenches.length})</h2>
        {wrenches.length ? <DealGrid deals={wrenches} /> : <p>No wrench deals are live right now. <Link className="text-safety-400 hover:underline" href="/c/wrenches">See the wrenches category</Link>.</p>}
        {pairs.length > 0 && (
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {pairs.map((d) => (
              <li key={d.slug}>
                <Link className="text-safety-400 hover:underline" href={`/vs/${d.slug}`}>{d.title}</Link> {usd(d.sale_price)} at {d.retailer} vs {d.truck_title} {usd(d.truck_price ?? 0)}.
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="warranty">
        <h2 id="warranty" className="mb-2 text-2xl font-black text-white">Warranty, from each seller&apos;s own page</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Brand</th><th className="py-2">What the page says</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">Mac Tools</td>
                <td className="py-2">Mac&apos;s Warranty and Returns page says it gives a limited warranty to the original purchasing owner against defects in material or workmanship, and to &quot;see your distributor for the limited warranty period of a particular product&quot;. The wrench set pages above say to check coverage by SKU. Warranty goes through the distributor (the truck); without one, you mail it to Mac and they quote 2 to 3 weeks.</td>
              </tr>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">Capri Tools</td>
                <td className="py-2">The Amazon listing for the 19-piece metric set shows &quot;Lifetime Warranty&quot; as the manufacturer warranty.</td>
              </tr>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">Stahlwille (via KC Tool)</td>
                <td className="py-2">Lifetime warranty against material defects or faulty workmanship (not consumables like bits); warranty returns go to KC Tool and are inspected before replacement. Void if the tool is abused or used in a way it wasn&apos;t meant for.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm">The practical difference: with the truck, the guy who sold it to you swaps it in the bay. Buying online, you ship it back to the seller or the brand and wait. Figure out how often you actually break wrenches before you pay extra for that.</p>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Buy the sizes you use.</strong> Most cars and light trucks are metric; a 6-19 mm set covers most of the day, and 20-24 mm comes up on suspension and bigger fasteners. Check whether a set skips sizes before you count pieces.</li>
          <li><strong className="text-white">Plain combination wrenches first, ratcheting second.</strong> A ratcheting wrench is faster in the bay, but it&apos;s a second buy, not a replacement. A full plain set is the base everything else builds on.</li>
          <li><strong className="text-white">Open-end and offset box sets fill gaps.</strong> A double open-end set gives you two sizes per wrench in a small roll, and a deep-offset box set gets around obstructions a combination wrench can&apos;t.</li>
          <li><strong className="text-white">Do the payment math.</strong> If a wrench set is going on a truck account, put the price and weekly payment into the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/c/wrenches">all wrench deals</Link>, <Link className="text-safety-400 hover:underline" href="/ratchet-sets-for-mechanics">ratchet sets</Link>, <Link className="text-safety-400 hover:underline" href="/wera-vs-tool-truck-tools">Wera vs tool truck tools</Link>, <Link className="text-safety-400 hover:underline" href="/gearwrench-vs-tekton-for-mechanics">GearWrench vs Tekton</Link>, <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online prices: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Set contents from the <a className="text-safety-400 hover:underline" href="https://www.amazon.com/dp/B07XGN9896" rel="nofollow noopener" target="_blank">Capri 19-piece Amazon listing</a>, the <a className="text-safety-400 hover:underline" href="https://www.kctool.com/products/stahlwille-10-5-motor-double-open-ended-spanner-set-metric-8-19-mm-5-pieces" rel="nofollow noopener" target="_blank">KC Tool Stahlwille 10/5 listing</a> and the <a className="text-safety-400 hover:underline" href="https://www.kctool.com/products/stahlwille-17f-combination-ratcheting-spanner-12-point-14-mm" rel="nofollow noopener" target="_blank">KC Tool Stahlwille 17F listing</a>, read {CHECKED}.</li>
          <li>Mac Tools: {MAC_WRENCHES.map((m, i) => (<span key={m.sku}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.sku}</a> ({usd(m.price)})</span>))}. Price and set contents read from each product page on {CHECKED}. Warranty: <a className="text-safety-400 hover:underline" href="https://www.mactools.com/pages/warranty-and-returns" rel="noopener" target="_blank">Mac Tools Warranty and Returns</a>, read {CHECKED}.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-wrench-sets" />
    </article>
  );
}
