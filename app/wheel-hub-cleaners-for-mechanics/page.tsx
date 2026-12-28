import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/wheel-hub-cleaners-for-mechanics";
export const metadata: Metadata = {
  title: "Wheel hub cleaners for mechanics: Hazet 4960R-160/4 hub grinder price vs Blue-Point, Matco and Mac Tools",
  description:
    "What does a wheel hub cleaning tool cost online vs on the truck? The live Hazet 4960R-160/4 wheel hub grinder deal next to Blue-Point hub scrubbers (ATHUBSCRUB, ATHUBSCRUBKIT and replacement pads), Matco hub and backing plate cleaners (SCS7EX15, SCS7EX23) and the HR14K hub and rotor polisher kit, and Mac Tools' STLSC-SET wheel stud cleaning kit. Prices read from each seller's own page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 19, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; kind: string; what: string };

const SNAP_WHERE = "b2b.snapon.com (Snap-on Industrial list price)";

/** Blue-Point hub scrubbers and pads, read on CHECKED from the Snap-on Industrial site (b2b.snapon.com, public list price), rendered in headless Chrome. Every Blue-Point row's page said backordered, estimated in stock 12/31/2026. */
const SNAPON: Row[] = [
  { key: "ATHUBSCRUB", url: "https://b2b.snapon.com/productDetails/ATHUBSCRUB/2/888008", title: "Blue-Point Hub Scrubber with Pad (ATHUBSCRUB)", where: SNAP_WHERE, price: 66.5, kind: "Hub scrubber", what: "Quickly removes rust and corrosion from studs, rotors, hubs and wheels; used with any 1/2\" drive impact wrench; long-lasting, replaceable abrasive pads. Page said backordered, estimated in stock 12/31/2026" },
  { key: "ATHUBSCRUBKIT", url: "https://b2b.snapon.com/productDetails/ATHUBSCRUBKIT/2/888008", title: "Blue-Point Hub Scrub Kit (ATHUBSCRUBKIT)", where: SNAP_WHERE, price: 278.0, kind: "Hub scrubber kit", what: "Removes rust and debris from hub surfaces; 1/2\" drive for use with an impact gun; includes ATHUBSCRUB, ATHUBSCRUBLG, ATHBSCRBPADS (1 pk/3 pc), ATHUBSCRUBSMPADS (1 pk/3 pc) and ATHUBSCRUBLGPADS (1 pk/3 pc) in a storage tray. Page said backordered, estimated in stock 12/31/2026" },
  { key: "ATHBSCRBPADS", url: "https://b2b.snapon.com/productDetails/ATHBSCRBPADS/2/888008", title: "Blue-Point Abrasive Pad, 4 pk (ATHBSCRBPADS)", where: SNAP_WHERE, price: 51.75, kind: "Replacement pads", what: "Four pack of replaceable abrasive pads. Page said backordered, estimated in stock 12/31/2026" },
  { key: "ATHUBSCRUBSMPADS", url: "https://b2b.snapon.com/productDetails/ATHUBSCRUBSMPADS/2/888008", title: "Blue-Point Replacement Compact Vehicle Pads, 4 pk (ATHUBSCRUBSMPADS)", where: SNAP_WHERE, price: 37.0, kind: "Replacement pads", what: "Fits 15 mm stud size on smaller vehicles. Page said backordered, estimated in stock 12/31/2026" },
  { key: "ATHUBSCRUBLGPADS", url: "https://b2b.snapon.com/productDetails/ATHUBSCRUBLGPADS/2/888008", title: "Blue-Point Replacement Truck Pads, 4 pk (ATHUBSCRUBLGPADS)", where: SNAP_WHERE, price: 51.5, kind: "Replacement pads", what: "Fits 22 mm stud size on large trucks. Page said backordered, estimated in stock 12/31/2026" },
];

/** Matco hub cleaning tools, read on CHECKED from matcotools.com product pages. */
const MATCO: Row[] = [
  { key: "HR14K", url: "https://www.matcotools.com/catalog/product/HR14K/HR14K--HUB-AND-ROTOR-POLISHER-KIT", title: "Matco Hub and Rotor Polisher Kit (HR14K)", where: "matcotools.com", price: 128.95, kind: "Hub and rotor polisher kit", what: "Removes rust and other build up from wheel stud, rotor, drums and tire rim; kit includes large and small pads to service most vehicles; 1/2\" shank" },
  { key: "SCS7EX15", url: "https://www.matcotools.com/catalog/product/SCS7EX15/SCS7EX15--HUB-BACKING-PLATE-CLEANER-15MM", title: "Matco Hub/Backing Plate Cleaner, 15 mm (SCS7EX15)", where: "matcotools.com", price: 58.95, kind: "Hub cleaner pads, 4-pack", what: "Designed to be used with the SCS7; works with cordless drills or 1/2\" drive impact tools; cleans the hub surface on cars and pickup trucks; 4 to a pack" },
  { key: "SCS7EX23", url: "https://www.matcotools.com/catalog/product/SCS7EX23/SCS7EX23--HUB-BACKING-PLATE-CLEANER-23MM", title: "Matco Hub/Backing Plate Cleaner, 23 mm (SCS7EX23)", where: "matcotools.com", price: 66.95, kind: "Hub cleaner pads, 4-pack", what: "Designed to be used with the SCS7; works with cordless drills or 1/2\" drive impact tools; cleans the hub surface on cars and pickup trucks; 4 to a pack" },
];

/** Mac Tools, read on CHECKED via product .js (price, availability) and the product page (features). */
const MAC: Row[] = [
  { key: "STLSC-SET", url: "https://www.mactools.com/products/stlsc-set", title: "Mac Tools Wheel Stud Cleaning Kit (STLSC-SET)", where: "mactools.com", price: 99.99, kind: "Stud cleaning kit", what: "Allows for quick and easy stud cleaning; designed to be used with a cordless drill; contains 1/2\" drive hex bit, 1/2\" drive quick change adapter, and six brush heads for 12, 13, 14, 16, 22 and 28 mm studs" },
];

/** What the seller page says for the live DB deals, read on CHECKED. */
const LIVE_SPECS: { re: RegExp; kind: string; what: string }[] = [
  { re: /4960R-160/i, kind: "Hub grinder set, 4 pieces", what: "Removes rust and dirt from contact surfaces of wheel hubs and brake discs; for passenger car wheel hubs up to 160 mm diameter, 75 mm inside diameter; max 500 rpm; 11 mm hex shaft for air, cordless and corded drills and drivers; KC Tool says the wear resistant pads yield around 100 vehicles per wheel; base component and 3 grinding wheels (KC Tool page). Page said in stock" },
];

const isHub = (d: Deal) => /hub (grinder|cleaner|cleaning|scrubber|polisher)|hub\/backing plate|wheel hub (clean|grind)/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function WheelHubCleaners() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isHub).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const spec = (d: Deal) => LIVE_SPECS.find((s) => s.re.test(d.slug) || s.re.test(d.title));
  const hazet = tools.find((d) => /4960R-160/i.test(d.slug + d.title));
  const t = (k: string) => [...SNAPON, ...MATCO, ...MAC].find((r) => r.key === k)!;
  const scrub = t("ATHUBSCRUB");
  const kit = t("ATHUBSCRUBKIT");
  const hr14k = t("HR14K");
  const ex15 = t("SCS7EX15");
  const ex23 = t("SCS7EX23");
  const studs = t("STLSC-SET");
  const gap = (truck: number, online: number) =>
    truck > online ? <>{usd(truck - online)} more than the Hazet</> : truck < online ? <>{usd(online - truck)} less than the Hazet</> : <>the same as the Hazet</>;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Wheel hub cleaners for mechanics: what a hub grinder or hub scrubber costs online vs on the truck</h1>
        <p className="mt-3 max-w-3xl">
          Rust and dirt on the hub face matter: KC Tool says cleaning the contact surfaces of wheel hubs and brake discs prevents wheel torque false readings due to corrosion. Below {tools.length === 1 ? "is the 1 hub cleaning tool deal" : `are the ${tools.length} hub cleaning tool deals`} we track right now{tools.length ? <>, prices last checked {checkedOn} on the seller&apos;s own page</> : null}, next to Blue-Point, Matco and Mac Tools hub and stud cleaning tools read from their own sites on {CHECKED}.
        </p>
      </header>

      <TopSignup source="seo-top-wheel-hub-cleaners" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live hub cleaning tool deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No hub cleaning tool deals are live right now. <Link className="text-safety-400 hover:underline" href="/c/specialty">See specialty tool deals</Link>.</p>}
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Hub cleaning tool prices, today</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Tool</th><th className="py-2 pr-3">Type</th><th className="py-2 pr-3">What the seller page says</th><th className="py-2">Price</th>
              </tr>
            </thead>
            <tbody>
              {tools.map((d) => {
                const s = spec(d);
                return (
                  <tr key={d.slug} className="border-b border-shop-800">
                    <td className="py-2 pr-3"><a className="text-safety-400 hover:underline" href={`/go/${d.slug}`} rel="nofollow sponsored noopener" target="_blank">{d.title}</a> at {d.retailer} (live deal)</td>
                    <td className="py-2 pr-3">{s ? s.kind : "See seller page"}</td>
                    <td className="py-2 pr-3">{s ? s.what : "See the seller page for details"}</td>
                    <td className="py-2 font-mono font-semibold text-safety-400">{usd(d.sale_price)}</td>
                  </tr>
                );
              })}
              {[...SNAPON, ...MATCO, ...MAC].map((m) => (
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
          Live deals come from our deals database. Blue-Point prices are the public list prices on the Snap-on Industrial site (b2b.snapon.com), Matco prices are from matcotools.com, and Mac Tools prices are from mactools.com, all read {CHECKED}; they can change, and the price on a truck can differ from the website. These tools are not identical: the Hazet runs in a drill or driver, while Blue-Point&apos;s scrubbers are made to run on a 1/2&quot; impact wrench. Check what each one fits before you compare.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {hazet && (
            <li><strong className="text-white">The single Blue-Point scrubber is cheaper; the kit costs more.</strong> The Hazet 4960R-160/4 is {usd(hazet.sale_price)} at {hazet.retailer} today{hazet.list_price ? <> (their compare-at is {usd(hazet.list_price)})</> : null}. The Blue-Point ATHUBSCRUB hub scrubber with pad lists at {usd(scrub.price)}, {gap(scrub.price, hazet.sale_price)}. The Blue-Point ATHUBSCRUBKIT, which adds the large truck scrubber and three packs of pads, lists at {usd(kit.price)}, {gap(kit.price, hazet.sale_price)}.</li>
          )}
          {hazet && (
            <li><strong className="text-white">Matco sits in between.</strong> Matco&apos;s HR14K hub and rotor polisher kit is {usd(hr14k.price)}, {gap(hr14k.price, hazet.sale_price)}. Matco&apos;s SCS7EX15 ({usd(ex15.price)}) and SCS7EX23 ({usd(ex23.price)}) are 4-packs of hub/backing plate cleaners that the pages say are &quot;designed to be used with the SCS7&quot;, so they are pads, not a complete tool on their own.</li>
          )}
          <li><strong className="text-white">Impact or drill.</strong> Blue-Point&apos;s ATHUBSCRUB page says it is used with any 1/2&quot; drive impact wrench, and the kit page says most hub cleaning tools on the market need an air or cordless drill. The Hazet has an 11 mm hex shaft for air, cordless and corded drills and drivers, and KC Tool lists a maximum of 500 rpm.</li>
          <li><strong className="text-white">Mac Tools: we found stud cleaners, not a hub-face grinder.</strong> Searching mactools.com for hub cleaner, hub scrub, hub grinder and hub polisher turned up the STLSC-SET wheel stud cleaning kit ({usd(studs.price)}), which cleans studs with six brush heads, not the hub face. We didn&apos;t find a Mac hub-face cleaning tool to price.</li>
          <li><strong className="text-white">Pads wear out.</strong> Blue-Point sells replacement pads in 4-packs: ATHUBSCRUBSMPADS {usd(t("ATHUBSCRUBSMPADS").price)}, ATHUBSCRUBLGPADS {usd(t("ATHUBSCRUBLGPADS").price)} and ATHBSCRBPADS {usd(t("ATHBSCRBPADS").price)}. KC Tool says the Hazet&apos;s wear resistant pads yield around 100 vehicles per wheel. Every Blue-Point row&apos;s page said backordered, with estimated stock on 12/31/2026.</li>
        </ul>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Match your driver.</strong> If you want to clean hubs with the impact already in your hand, look for a 1/2&quot; drive tool. If you use a drill, a hex-shaft tool like the Hazet fits.</li>
          <li><strong className="text-white">Check the hub size.</strong> KC Tool lists the Hazet for passenger car hubs up to 160 mm. Blue-Point lists replacement truck pads for 22 mm studs and compact vehicle pads for 15 mm studs.</li>
          <li><strong className="text-white">Count the pads.</strong> Replacement pads are part of the cost over time, so compare what a refill costs.</li>
          <li><strong className="text-white">Finish the brake job right.</strong> See <Link className="text-safety-400 hover:underline" href="/brake-job-tools-for-mechanics">brake job tool prices</Link> and torque the wheels with a <Link className="text-safety-400 hover:underline" href="/torque-wrenches-for-mechanics">torque wrench</Link>.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/b/hazet">Hazet deals</Link>, <Link className="text-safety-400 hover:underline" href="/hazet-vs-tool-truck-tools">Hazet vs tool truck prices</Link>, <Link className="text-safety-400 hover:underline" href="/brake-job-tools-for-mechanics">brake job tools</Link>, <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online deals: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Hazet 4960R-160/4 details from KC Tool&apos;s product page, read {CHECKED}.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {[...SNAPON, ...MATCO, ...MAC].map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}. Blue-Point hub scrubber list: <a className="text-safety-400 hover:underline" href="https://b2b.snapon.com/category/888008" rel="nofollow noopener" target="_blank">b2b.snapon.com Abrasive Discs</a>.</li>
          <li>Prices can change; the price on a truck can differ from the website.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-wheel-hub-cleaners" />
    </article>
  );
}
