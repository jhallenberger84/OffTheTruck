import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/heat-guns-for-mechanics";
export const metadata: Metadata = {
  title: "Heat guns for mechanics: Milwaukee M18 2688-20 price vs Snap-on CTHG9050 and Mac Tools",
  description:
    "What does a cordless heat gun cost online vs on the truck? The live Milwaukee M18 compact heat gun (2688-20) deals next to Snap-on's 18 V CTHG9050 and ET1300 and Mac Tools' propane heat gun and Mini-Ductor II, with temperature, weight, warranty line and the tool-only vs free-battery bundle math. Prices read from each seller's own page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 16, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; kind: string; what: string; warranty: string };

/** Truck-brand heat tools, read on CHECKED. Snap-on from the Snap-on Industrial site (b2b.snapon.com, public list price); Mac via product .js + page. */
const TRUCK: Row[] = [
  { key: "CTHG9050", url: "https://b2b.snapon.com/productDetails/CTHG9050/2", title: "Snap-on 18 V heat gun, tool only (CTHG9050)", where: "b2b.snapon.com (Snap-on Industrial list price)", price: 284.0, kind: "Cordless, 18 V", what: "Two-stage: low 570° (17 minute run time) for shrink tubing, high 840° (12 minute run time) for heavy-duty tasks like frozen bolts; 1.2 lb; reflector, 2\" and 3\" surface nozzles; battery (CTB185) and charger not included. Page said backordered, estimated in stock 12/28/2026", warranty: "\"Warranty (tool/charger) 2 Years/1 Year\"; battery \"2 Years/1,000 Cycles\"" },
  { key: "ET1300", url: "https://b2b.snapon.com/productDetails/ET1300/2", title: "Snap-on 1,300 W heat gun (ET1300)", where: "b2b.snapon.com (Snap-on Industrial list price)", price: 153.5, kind: "Corded, 1,300 W", what: "Two-stage: 572 °F at 7.8 CFM or 932 °F at 15.9 CFM; thermal shut-off; 6' rubber cord; accessories sold separately. Page said in stock", warranty: "\"Two year warranty\"" },
  { key: "HAGP18", url: "https://www.mactools.com/products/hagp18", title: "Mac Tools propane heat gun (HAGP18)", where: "mactools.com", price: 142.49, kind: "Propane", what: "Runs on a standard propane cylinder; up to 1,000 °F; spreader and deflector nozzles included", warranty: "\"1 Year Warranty\"" },
  { key: "MAC700", url: "https://www.mactools.com/products/mac700", title: "Mac Tools MINI-DUCTOR II induction heater (MAC700)", where: "mactools.com", price: 639.49, kind: "Induction (not a heat gun)", what: "120 V, 1,000 W handheld induction heater; page says it turns a 3/4\" nut cherry red in fifteen seconds; for frozen and rusted nuts and bolts, O2 sensors, bearings; U-form, 7/8\" pre-form and Bearing Buddy coils, case", warranty: "\"1 Year Warranty\"" },
];

/** What the seller page says for the live DB deals, read on CHECKED. */
const LIVE_SPECS: { re: RegExp; kind: string; what: string }[] = [
  { re: /1850r/i, kind: "Cordless, M18 (bundle)", what: "2688-20 compact heat gun plus a 48-11-1850R XC5.0 oil and solvent resistant battery listed as free with purchase; no charger (ToolNut page)" },
  { re: /2688-20/i, kind: "Cordless, M18", what: "875 °F max, 6 CFM, 6.39\" long, 1.7 lb, operating temperature in 7 seconds, LED, guarded nozzle, ladder hook; Milwaukee states 40+ connections on one XC5.0 battery; made in Thailand; battery and charger not included (ToolNut page)" },
];

const isHeatGun = (d: Deal) => /heat gun/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function HeatGuns() {
  const f = await catalogFacts();
  const guns = f.deals.filter(isHeatGun).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(guns);
  const spec = (d: Deal) => LIVE_SPECS.find((s) => s.re.test(d.slug) || s.re.test(d.title));
  const bare = guns.find((d) => /2688-20/i.test(d.slug + d.title) && !/1850r/i.test(d.slug));
  const bundle = guns.find((d) => /1850r/i.test(d.slug));
  const battery = f.deals.find((d) => d.slug === "milwaukee-48-11-1850r-xc5-oil-solvent-resistant-battery-single");
  const t = (k: string) => TRUCK.find((r) => r.key === k)!;
  const cthg = t("CTHG9050");
  const et = t("ET1300");
  const propane = t("HAGP18");
  const ductor = t("MAC700");
  const separate = bare && battery ? bare.sale_price + battery.sale_price : null;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Heat guns for mechanics: cordless Milwaukee vs Snap-on and Mac Tools prices</h1>
        <p className="mt-3 max-w-3xl">
          Heat shrink on a wiring repair, a stuck connector, a dried-out vacuum line, a bit of trim adhesive: a heat gun earns its spot in the box. Below {guns.length === 1 ? "is the 1 heat gun deal" : `are the ${guns.length} heat gun deals`} we track right now{guns.length ? <>, prices last checked {checkedOn} on the seller&apos;s own page</> : null}, next to Snap-on and Mac Tools heat tools read from their own sites on {CHECKED}.
        </p>
      </header>

      <TopSignup source="seo-top-heat-guns" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live heat gun deals ({guns.length})</h2>
        {guns.length ? <DealGrid deals={guns} /> : <p>No heat gun deals are live right now. <Link className="text-safety-400 hover:underline" href="/c/impacts-power">See power tool deals</Link>.</p>}
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Heat gun prices, today</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Tool</th><th className="py-2 pr-3">Type</th><th className="py-2 pr-3">What the seller page says</th><th className="py-2">Price</th>
              </tr>
            </thead>
            <tbody>
              {guns.map((d) => {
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
              {TRUCK.map((m) => (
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
          Live deals come from our deals database. Snap-on prices are the public list prices on the Snap-on Industrial site (b2b.snapon.com) and Mac Tools prices are from mactools.com, both read {CHECKED}; they can change, and the price on a truck can differ from the website. We searched mactools.com for &quot;heat gun&quot;, &quot;heatgun&quot;, &quot;hot air&quot;, &quot;heat shrink&quot; and &quot;cordless heat&quot; on {CHECKED} and found no electric heat gun, only the propane HAGP18 and the Mini-Ductor induction heater. We didn&apos;t check Matco for this page.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {bare && (
            <li><strong className="text-white">Cordless vs cordless.</strong> The Milwaukee M18 2688-20 is {usd(bare.sale_price)} tool-only at {bare.retailer} today. Snap-on&apos;s 18 V CTHG9050, also tool-only, lists at {usd(cthg.price)} ({usd(cthg.price - bare.sale_price)} more). On paper they&apos;re close: Milwaukee lists 875 °F max, Snap-on lists 840 °F on high. Snap-on&apos;s page also gives run time (17 minutes low, 12 high, on its 5.0 Ah battery).</li>
          )}
          {bare && (
            <li><strong className="text-white">Even the corded one costs more.</strong> Snap-on&apos;s corded ET1300 is {usd(et.price)}, {usd(et.price - bare.sale_price)} more than the cordless Milwaukee. If you already run M18, the battery is the part you don&apos;t have to buy.</li>
          )}
          {bare && bundle && battery && separate !== null && (
            <li><strong className="text-white">Do the bundle math before you click.</strong> The &quot;free battery&quot; bundle is {usd(bundle.sale_price)}. The same heat gun tool-only is {usd(bare.sale_price)} and the same 48-11-1850R battery on its own is {usd(battery.sale_price)} at {battery.retailer}, so {separate < bundle.sale_price ? <>buying them separately is {usd(bundle.sale_price - separate)} less today ({usd(separate)})</> : separate > bundle.sale_price ? <>the bundle saves {usd(separate - bundle.sale_price)} over buying them separately ({usd(separate)})</> : <>it costs the same either way</>}. If you don&apos;t need another battery, the tool-only one is the deal.</li>
          )}
          <li><strong className="text-white">Mac doesn&apos;t sell an electric one online.</strong> Mac&apos;s heat options on mactools.com are the HAGP18 propane heat gun ({usd(propane.price)}, up to 1,000 °F) and the Mini-Ductor II induction heater ({usd(ductor.price)}). Both pages say &quot;1 Year Warranty&quot;.</li>
          <li><strong className="text-white">A heat gun isn&apos;t a bolt buster.</strong> For a rusted nut or an O2 sensor you want heat in the fastener, not hot air on everything around it. That&apos;s what an induction heater like the Mini-Ductor is for. A heat gun is for wiring, plastics, hoses and adhesive.</li>
        </ul>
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
              <tr className="border-b border-shop-800 align-top"><td className="py-2 pr-3 text-white">Milwaukee M18 2688-20 (ToolNut)</td><td className="py-2">&quot;5 Year Limited Warranty&quot; (ToolNut product page)</td></tr>
              {TRUCK.map((m) => (
                <tr key={m.key} className="border-b border-shop-800 align-top">
                  <td className="py-2 pr-3 text-white">{m.title}</td>
                  <td className="py-2">{m.warranty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Stay on the battery you already own.</strong> A cordless heat gun is a small add-on if the packs are already on your bench, and an expensive one if it starts a new platform. See <Link className="text-safety-400 hover:underline" href="/cordless-tool-batteries-for-mechanics">battery prices</Link> and <Link className="text-safety-400 hover:underline" href="/milwaukee-vs-dewalt-for-mechanics">Milwaukee vs DeWALT</Link>.</li>
          <li><strong className="text-white">Cordless is about reach, not power.</strong> Under a dash or deep in an engine bay, no cord is the whole point. For long jobs on the bench, a corded gun doesn&apos;t run out.</li>
          <li><strong className="text-white">Keep the heat off what you&apos;re not fixing.</strong> Harness tape, connectors and plastic lines next to the one you&apos;re working on melt too. Use the nozzle and keep it moving.</li>
          <li><strong className="text-white">Check your meter work first.</strong> Heat shrink goes on after the repair tests good. See <Link className="text-safety-400 hover:underline" href="/multimeters-for-mechanics">multimeter prices</Link>.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/b/milwaukee">Milwaukee deals</Link>, <Link className="text-safety-400 hover:underline" href="/tool-warranties-for-mechanics">tool warranties</Link>, <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online deals: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Milwaukee 2688-20 specs, warranty line and the bundle contents from ToolNut&apos;s product pages, read {CHECKED}.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {TRUCK.map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Terms can change; read the full warranty text before you rely on it.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-heat-guns" />
    </article>
  );
}
