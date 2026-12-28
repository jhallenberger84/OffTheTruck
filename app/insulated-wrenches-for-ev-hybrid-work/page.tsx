import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/insulated-wrenches-for-ev-hybrid-work";
export const metadata: Metadata = {
  title: "Insulated wrenches for EV and hybrid work: Knipex 1000V open end wrench price vs Snap-on, Matco and Mac Tools",
  description:
    "What does a 1000V insulated open end wrench cost? The live Knipex insulated 12 mm open end wrench deal at KC Tool next to Snap-on Industrial 1000V open end wrenches, plus what we found (and didn't) on matcotools.com and mactools.com. Prices read from each seller's own page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 25, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; kind: string; what: string };

const SNAP_WHERE = "b2b.snapon.com (Snap-on Industrial list price)";

/** Snap-on Industrial 1000V open end wrenches, read on CHECKED from b2b.snapon.com (public list price), rendered in headless Chrome. */
const SNAPON: Row[] = [
  { key: "BAH6MV-10", url: "https://b2b.snapon.com/productDetails/BAH6MV-10/2", title: "Snap-on 10 mm 1000V Open End Wrench (BAH6MV-10)", where: SNAP_WHERE, price: 95.5, kind: "10 mm open end, 1000V insulated", what: "Dip-coated insulation; 2-layer color insulation coating on 6 mm to 16 mm wrenches; \"for working on live equipment up to 1000 V according to IEC 60900\"; each tool tested to 10,000V for 10 seconds. Page said available in stock" },
  { key: "BAH6MV-11", url: "https://b2b.snapon.com/productDetails/BAH6MV-11/2", title: "Snap-on 11 mm 1000V Open End Wrench (BAH6MV-11)", where: SNAP_WHERE, price: 96.5, kind: "11 mm open end, 1000V insulated", what: "Dip-coated insulation; 2-layer color insulation coating; \"for working on live equipment up to 1000 V according to IEC 60900\"; each tool tested to 10,000V for 10 seconds. Page said available in stock" },
  { key: "BAH6MV-12", url: "https://b2b.snapon.com/productDetails/BAH6MV-12/2", title: "Snap-on 12 mm 1000V Open End Wrench (BAH6MV-12)", where: SNAP_WHERE, price: 97.75, kind: "12 mm open end, 1000V insulated", what: "Dip-coated insulation; 2-layer color insulation coating; \"for working on live equipment up to 1000 V according to IEC 60900\"; each tool tested to 10,000V for 10 seconds; overall length 5\". Page said available in stock" },
  { key: "BAH6MV-13", url: "https://b2b.snapon.com/productDetails/BAH6MV-13/2", title: "Snap-on 13 mm 1000V Open End Wrench (BAH6MV-13)", where: SNAP_WHERE, price: 102.0, kind: "13 mm open end, 1000V insulated", what: "Dip-coated insulation; 2-layer color insulation coating; \"for working on live equipment up to 1000 V according to IEC 60900\"; each tool tested to 10,000V for 10 seconds. Page said available in stock" },
  { key: "BAH6MV-14", url: "https://b2b.snapon.com/productDetails/BAH6MV-14/2", title: "Snap-on 14 mm 1000V Open End Wrench (BAH6MV-14)", where: SNAP_WHERE, price: 106.0, kind: "14 mm open end, 1000V insulated", what: "Dip-coated insulation; 2-layer color insulation coating; \"for working on live equipment up to 1000 V according to IEC 60900\"; each tool tested to 10,000V for 10 seconds. Page said available in stock" },
  { key: "THOEM12KV", url: "https://b2b.snapon.com/productDetails/THOEM12KV/2", title: "Snap-on Tools@Height 12 mm 1000V Standard Handle Open-End Wrench (THOEM12KV)", where: SNAP_WHERE, price: 123.0, kind: "12 mm open end, 1000V, with tether attachment", what: "Tools@Height version with an attachment point for a lanyard; page says Snap-on Industrial Tools@Height POWER-SAFE tools \"comply with EN60900\" and are tested to 10,000V and marked with the 1000V symbol. Page said backorder, estimated in stock 01/20/2027" },
];

/** Matco 1,000V insulated screwdrivers, read on CHECKED from matcotools.com. Matco lists these, but we found no insulated wrench. */
const MATCO: Row[] = [
  { key: "SSPRI7", url: "https://www.matcotools.com/catalog/product/SSPRI7/7-piece-insulated-screwdriver-set", title: "Matco 7 Piece Insulated Screwdriver Set (SSPRI7)", where: "matcotools.com", price: 122.95, kind: "insulated screwdriver set, 7 pc (not a wrench)", what: "\"Rated to 1,000 volts\"; slotted 5-3/4\", 7-1/2\", 9\", 10\" and Phillips 5-1/4\", 6-3/4\", 8\"" },
  { key: "SPRIP2", url: "https://www.matcotools.com/catalog/product/SPRIP2/p2-insulated-screwdriver", title: "Matco P2 Insulated Screwdriver (SPRIP2)", where: "matcotools.com", price: 19.95, kind: "insulated Phillips #2 screwdriver (not a wrench)", what: "\"Rated to 1,000 Volts\"; dual material grip; 30-day return policy on MatcoTools.com purchases" },
];

const isInsulated = (d: Deal) => /insulated/i.test(d.title) && /wrench/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function InsulatedWrenches() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isInsulated).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const knipex = tools.find((d) => /knipex/i.test(d.brand) && /12 ?mm/i.test(d.title));
  const t = (k: string) => [...SNAPON, ...MATCO].find((r) => r.key === k)!;
  const gap = (truck: number, online: number, name: string) =>
    truck > online ? <>{usd(truck - online)} more than the {name}</> : truck < online ? <>{usd(online - truck)} less than the {name}</> : <>the same as the {name}</>;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Insulated wrenches for EV and hybrid work: what a 1000V open end wrench costs online vs on the truck</h1>
        <p className="mt-3 max-w-3xl">
          Hybrid and EV work brings high-voltage cables and connectors, and shops that do it look for tools rated for 1000V. New on the site today is a Knipex insulated open end wrench, 12 mm, which KC Tool describes as &quot;1000 Volt insulated&quot;. Below {tools.length === 1 ? "is the 1 insulated wrench deal" : <>are the {tools.length} insulated wrench deals</>} we track right now{tools.length ? <>, prices last checked {checkedOn} on the seller&apos;s own page</> : null}, next to Snap-on Industrial 1000V open end wrenches and the insulated tools we found on the Matco and Mac Tools sites, all read on {CHECKED}.
        </p>
      </header>

      <TopSignup source="seo-top-insulated-wrenches" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live insulated wrench deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No insulated wrench deals are live right now. <Link className="text-safety-400 hover:underline" href="/wrench-sets-for-mechanics">See wrench deals</Link>.</p>}
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Insulated wrench prices vs the truck brands, today</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Tool</th><th className="py-2 pr-3">Type</th><th className="py-2 pr-3">What the seller page says</th><th className="py-2">Price</th>
              </tr>
            </thead>
            <tbody>
              {tools.map((d) => (
                <tr key={d.slug} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="text-safety-400 hover:underline" href={"/go/" + d.slug} rel="nofollow sponsored noopener" target="_blank">{d.title}</a> at {d.retailer} (live deal)</td>
                  <td className="py-2 pr-3">{/knipex/i.test(d.brand) && /12 ?mm/i.test(d.title) ? "12 mm open end, 1000V insulated" : "Insulated wrench"}</td>
                  <td className="py-2 pr-3">{/knipex/i.test(d.brand) && /12 ?mm/i.test(d.title) ? "KC Tool lists: jaw 15 degree angled; chrome plated; chrome vanadium steel, forged, oil-hardened; 1000 Volt insulated; handle material plastic coated (vinyl); made in Germany. Page showed \"Only 2 remaining for sale\"" : "See the seller page for details"}</td>
                  <td className="py-2 font-mono font-semibold text-safety-400">{usd(d.sale_price)}</td>
                </tr>
              ))}
              {[...SNAPON, ...MATCO].sort((a, b) => a.price - b.price).map((m) => (
                <tr key={m.key} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="underline decoration-shop-600 underline-offset-2 hover:text-white" href={m.url} rel="nofollow noopener" target="_blank">{m.title}</a> on {m.where}</td>
                  <td className="py-2 pr-3">{m.kind}</td>
                  <td className="py-2 pr-3">{m.what}.</td>
                  <td className="py-2 font-mono font-semibold">{usd(m.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-steel-400">
          Live deals come from our deals database. Snap-on prices are the public list prices on the Snap-on Industrial site (b2b.snapon.com), and Matco prices are from matcotools.com, all read {CHECKED}; they can change, and the price on a truck can differ from the website. The Matco rows are insulated screwdrivers, not wrenches, and are shown only because we found no insulated wrench on matcotools.com.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {knipex && (
            <li><strong className="text-white">Same size, 12 mm.</strong> KC Tool lists the Knipex insulated open end wrench, 12 mm, at {usd(knipex.sale_price)}{knipex.list_price ? <> (their compare-at is {usd(knipex.list_price)})</> : null}. The Snap-on Industrial 12 mm 1000V open end wrench (BAH6MV-12) is {usd(t("BAH6MV-12").price)} list, {gap(t("BAH6MV-12").price, knipex.sale_price, "Knipex 12 mm at KC Tool")}. The Snap-on Tools@Height 12 mm 1000V open end wrench with a tether point (THOEM12KV) is {usd(t("THOEM12KV").price)}, {gap(t("THOEM12KV").price, knipex.sale_price, "Knipex 12 mm at KC Tool")}.</li>
          )}
          <li><strong className="text-white">Nearby Snap-on sizes.</strong> Snap-on Industrial lists the 10 mm 1000V open end wrench at {usd(t("BAH6MV-10").price)}, 11 mm at {usd(t("BAH6MV-11").price)}, 13 mm at {usd(t("BAH6MV-13").price)} and 14 mm at {usd(t("BAH6MV-14").price)}. We track only the 12 mm Knipex insulated wrench right now, so we can&apos;t compare those sizes online.</li>
          <li><strong className="text-white">Matco.</strong> We checked the Matco product sitemap (about 14,500 product URLs) and the EV &amp; Hybrid category on {CHECKED}. The insulated tools we found were screwdrivers: the 7 piece insulated screwdriver set (SSPRI7) at {usd(t("SSPRI7").price)} and single insulated screwdrivers such as the P2 (SPRIP2) at {usd(t("SPRIP2").price)}, each page saying rated to 1,000 volts. The EV &amp; Hybrid category listed one product, an EV battery cooling system adaptor kit. We did not find an insulated wrench.</li>
          <li><strong className="text-white">Mac Tools.</strong> We checked the Mac Tools product sitemaps (about 9,800 product URLs) and site searches for &quot;insulated&quot;, &quot;1000V&quot; and &quot;VDE&quot; on {CHECKED}. The insulated items we saw were test lead clips, a crocodile clip set, wire crimpers and clothing. We did not find an insulated wrench.</li>
          <li><strong className="text-white">Stock.</strong> KC Tool showed only 2 of the Knipex 12 mm insulated wrenches remaining. The Snap-on BAH6MV wrenches we read said available in stock; THOEM12KV was on backorder.</li>
          <li><strong className="text-white">Ratings as each page states them.</strong> KC Tool says the Knipex wrench is &quot;1000 Volt insulated&quot; and does not name a standard on the page we read. The Snap-on BAH6MV pages say &quot;according to IEC 60900&quot; and that each tool is tested to 10,000V. Compare the markings on the tool itself before buying for high-voltage work.</li>
        </ul>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Follow the vehicle maker&apos;s high-voltage procedure.</strong> Price is the easy part. Use the insulated tools, gloves and steps your shop and the vehicle maker call for, and check the rating marked on each tool.</li>
          <li><strong className="text-white">Buy the sizes you actually use.</strong> A single 12 mm wrench is cheap; a full set of insulated sizes adds up fast. List the fasteners on the jobs you do before buying a set.</li>
          <li><strong className="text-white">Look at the whole kit.</strong> Insulated screwdrivers, pliers and cutters are often bought together. Matco lists 1,000V insulated screwdrivers, and our <Link className="text-safety-400 hover:underline" href="/multimeters-for-mechanics">multimeters for mechanics</Link> page covers meter safety ratings.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/wrench-sets-for-mechanics">wrench sets for mechanics</Link>, <Link className="text-safety-400 hover:underline" href="/knipex-vs-tool-truck-pliers">Knipex vs tool truck pliers</Link>, <Link className="text-safety-400 hover:underline" href="/multimeters-for-mechanics">multimeters for mechanics</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online deals: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Seller details read {CHECKED} from the <a className="text-safety-400 hover:underline" href="https://www.kctool.com/products/knipex-insulated-open-end-wrench-12-mm" rel="nofollow noopener" target="_blank">KC Tool product page</a>.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {[...SNAPON, ...MATCO].map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}. Mac Tools: <a className="text-safety-400 hover:underline" href="https://www.mactools.com/sitemap.xml" rel="nofollow noopener" target="_blank">mactools.com product sitemaps</a> and site search, no insulated wrench found.</li>
          <li>Prices can change; the price on a truck can differ from the website.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-insulated-wrenches" />
    </article>
  );
}
