import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/oxygen-sensor-sockets-for-mechanics";
export const metadata: Metadata = {
  title: "Oxygen sensor sockets for mechanics: Hazet 4680-5 price vs Snap-on and Mac Tools",
  description:
    "What does an oxygen sensor (O2 sensor) socket cost online vs on the truck? The live Hazet 4680-5 22 mm lambda probe socket deal next to Snap-on and Blue-Point 22 mm / 7/8\" sensor sockets and wrenches (S6176, YA9385, EMSM1222, YA6675B, SWR2 and more) and Mac Tools oxygen sensor sockets and wrenches (SC1531, OSW110, OSW106, OSW390 and more). Prices read from each seller's own page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 18, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; kind: string; what: string };

const SNAP_WHERE = "b2b.snapon.com (Snap-on Industrial list price)";

/** Snap-on and Blue-Point sensor tools, read on CHECKED from the Snap-on Industrial site (b2b.snapon.com, public list price), rendered in headless Chrome. */
const SNAPON: Row[] = [
  { key: "S6176", url: "https://b2b.snapon.com/productDetails/S6176/2", title: "Snap-on 1/2\" Drive 22 mm Oxygen Sensor Socket (S6176)", where: SNAP_WHERE, price: 81.75, kind: "22 mm socket", what: "For most Nissan, Mazda, Honda and Acura vehicles; slotted side clears projections; 3-7/8\" long; max torque 130 ft-lb. Page said backordered, estimated in stock 12/27/2026" },
  { key: "YA9385", url: "https://b2b.snapon.com/productDetails/YA9385/2", title: "Blue-Point Oxygen Sensor Socket (YA9385)", where: SNAP_WHERE, price: 117.0, kind: "22 mm socket", what: "Installs and removes oxygen and vacuum sensors on most US and import vehicles; can be used with an impact wrench; 1/2\" drive, 22 mm, 1-1/4\" external hex, slot to clear obstructions. Page said in stock" },
  { key: "EMSM1222", url: "https://b2b.snapon.com/productDetails/EMSM1222/2", title: "Snap-on 1/2\" Drive 22 mm Sensor Socket, Black (EMSM1222)", where: SNAP_WHERE, price: 65.5, kind: "22 mm socket", what: "Cutout for a tight fit on the sensor without cutting wires; six-sided contact; thin outside diameter for tucked-away sensors. Page said backordered, estimated in stock 01/20/2027" },
  { key: "YA6675B", url: "https://b2b.snapon.com/productDetails/YA6675B/2", title: "Blue-Point Shielded Oxygen Sensor Socket (YA6675B)", where: SNAP_WHERE, price: 72.75, kind: "22 mm socket, shielded sensors", what: "For can-type shielded oxygen and air fuel sensors on Toyota 2003-later, Lexus, Honda, Acura, Mazda, Hyundai and Kia 2006-later, Nissan and Infiniti 2007-later; 3/8\" drive, 6-point, 22 mm. Page said in stock" },
  { key: "S6154", url: "https://b2b.snapon.com/productDetails/S6154/2", title: "Snap-on 1/2\" Drive 12-Point 22 mm Oxygen Sensor Wrench (S6154)", where: SNAP_WHERE, price: 96.25, kind: "22 mm wrench", what: "Page lists use on oxygen sensors on the 2007 Acura RDX. Page said in stock" },
  { key: "S6150", url: "https://b2b.snapon.com/productDetails/S6150/2", title: "Snap-on 1/2\" Drive 12-Point 7/8\" Oxygen Sensor Crowfoot Wrench (S6150)", where: SNAP_WHERE, price: 61.25, kind: "7/8\" crowfoot", what: "Crowfoot wrench design for removal and installation. Page said in stock" },
  { key: "SWR2", url: "https://b2b.snapon.com/productDetails/SWR2/2", title: "Snap-on Oxygen Sensor Socket (SWR2)", where: SNAP_WHERE, price: 59.0, kind: "7/8\" socket", what: "For oxygen sensors in the exhaust manifolds of 1981-later cars and light trucks, including VW; 3/8\" drive, 7/8\" hex; 1/2\" opening; Flank Drive. Page said in stock" },
  { key: "SWR1A", url: "https://b2b.snapon.com/productDetails/SWR1A/2", title: "Snap-on Oxygen Sensor Wrench (SWR1A)", where: SNAP_WHERE, price: 142.5, kind: "7/8\" flex-head wrench", what: "For all oxygen sensors with a 7/8\" hex; flex head for sensors positioned upward and inward; 10-3/4\" long. Page said backordered, estimated in stock 01/20/2027" },
  { key: "SWR102", url: "https://b2b.snapon.com/productDetails/SWR102/2", title: "Snap-on 2 pc Oxygen Sensor Wrench Set (SWR102)", where: SNAP_WHERE, price: 189.0, kind: "2-piece set", what: "SWR1A and SWR2 in a storage tray. Page said backordered, estimated in stock 12/30/2026" },
];

/** Mac Tools oxygen sensor tools, read on CHECKED via product .js (price, availability) and the product page (specs, warranty line). */
const MAC: Row[] = [
  { key: "SC1531", url: "https://www.mactools.com/products/sc1531", title: "Mac Tools Oxygen Sensor Socket (SC1531)", where: "mactools.com", price: 86.49, kind: "7/8\" socket", what: "Size 7/8\"; removes and installs oxygen sensors on computerized engine control vehicles; can be used with a torque wrench; page says \"Limited Lifetime Warranty\"" },
  { key: "OSW110", url: "https://www.mactools.com/products/osw110", title: "Mac Tools Deep Oxygen Sensor Socket (OSW110)", where: "mactools.com", price: 63.99, kind: "Deep socket", what: "Size 3/8\" x 3-7/8\"; side slot allows wire clearance; page says \"Limited Lifetime Warranty\"" },
  { key: "OSW106", url: "https://www.mactools.com/products/osw106", title: "Mac Tools Oxygen Sensor Socket, 3/8\" x 7/8\" x 50 mm (OSW106)", where: "mactools.com", price: 37.99, kind: "7/8\" socket", what: "Slot to fit the connectors on heated oxygen sensors; page says \"Limited Lifetime Warranty\"" },
  { key: "OSW102", url: "https://www.mactools.com/products/osw102", title: "Mac Tools Oxygen Sensor Socket, 3/8\" x 7/8\" x 90 mm (OSW102)", where: "mactools.com", price: 37.99, kind: "7/8\" socket", what: "Page lists 1980s to mid-1990 vehicles; page says \"Limited Lifetime Warranty\"" },
  { key: "OSW390", url: "https://www.mactools.com/products/osw390", title: "Mac Tools Dual-Drive Oxygen Sensor Wrench (OSW390)", where: "mactools.com", price: 50.99, kind: "Dual-drive wrench", what: "Takes a 1/2\" or 3/8\" drive; fits oxygen sensor applications with a heat shield; slotted body clears wire harnesses; page says \"Limited Lifetime Warranty\"" },
  { key: "OSW6675B", url: "https://www.mactools.com/products/osw6675b", title: "Mac Tools 3/8\" Drive Shielded Oxygen Sensor Wrench (OSW6675B)", where: "mactools.com", price: 74.49, kind: "Shielded-sensor wrench", what: "6-point double hex; for shielded oxygen sensors on many Asian vehicles including Toyota and Lexus; fits in the limited space of the heat shield; page says \"Limited Lifetime Warranty\"" },
  { key: "OSW28F", url: "https://www.mactools.com/products/osw28f", title: "Mac Tools Bent Handle Flex-Head Oxygen Sensor Socket Wrench, 6-PT. (OSW28F)", where: "mactools.com", price: 61.99, kind: "7/8\"/22 mm flex-head wrench", what: "Size 7/8\"/22 mm; flex head for sensors positioned upward and inward; for all oxygen sensors with a 7/8\" hex; page says \"Limited Lifetime Warranty\"" },
];

/** What the seller page says for the live DB deals, read on CHECKED. */
const LIVE_SPECS: { re: RegExp; kind: string; what: string }[] = [
  { re: /4680-5/i, kind: "22 mm socket", what: "Removal and installation of the lambda probe, particle sensor, NOX sensor and exhaust temperature sensor; 1/2\" double square drive, or 30 mm hex; torque-controlled tightening possible; made in Germany (KC Tool page). Page said \"We don't normally stock this product\", shipment ETA Monday, Jan 18" },
];

const isO2 = (d: Deal) => /oxygen sensor|lambda|o2 sensor|nox sensor/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function OxygenSensorSockets() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isO2).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const spec = (d: Deal) => LIVE_SPECS.find((s) => s.re.test(d.slug) || s.re.test(d.title));
  const hazet = tools.find((d) => /4680-5/i.test(d.slug + d.title));
  const t = (k: string) => [...SNAPON, ...MAC].find((r) => r.key === k)!;
  const s6176 = t("S6176");
  const ya9385 = t("YA9385");
  const emsm = t("EMSM1222");
  const swr102 = t("SWR102");
  const sc1531 = t("SC1531");
  const osw106 = t("OSW106");
  const snap22 = SNAPON.filter((r) => /22 mm socket/.test(r.kind));
  const snap22Low = Math.min(...snap22.map((r) => r.price));
  const snap22High = Math.max(...snap22.map((r) => r.price));
  const macLow = Math.min(...MAC.map((r) => r.price));
  const macHigh = Math.max(...MAC.map((r) => r.price));
  const gap = (truck: number, online: number) =>
    truck > online ? <>{usd(truck - online)} more than the Hazet</> : truck < online ? <>{usd(online - truck)} less than the Hazet</> : <>the same as the Hazet</>;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Oxygen sensor sockets for mechanics: what an O2 sensor socket costs online vs on the truck</h1>
        <p className="mt-3 max-w-3xl">
          A stuck or seized oxygen sensor is a regular job, and a slotted 22 mm (7/8&quot;) socket lets you turn it without cutting the wire. Below {tools.length === 1 ? "is the 1 oxygen sensor tool deal" : `are the ${tools.length} oxygen sensor tool deals`} we track right now{tools.length ? <>, prices last checked {checkedOn} on the seller&apos;s own page</> : null}, next to Snap-on, Blue-Point and Mac Tools oxygen sensor sockets and wrenches read from their own sites on {CHECKED}.
        </p>
      </header>

      <TopSignup source="seo-top-oxygen-sensor-sockets" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live oxygen sensor tool deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No oxygen sensor tool deals are live right now. <Link className="text-safety-400 hover:underline" href="/c/specialty">See specialty tool deals</Link>.</p>}
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Oxygen sensor socket and wrench prices, today</h2>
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
              {[...SNAPON, ...MAC].map((m) => (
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
          Live deals come from our deals database. Snap-on and Blue-Point prices are the public list prices on the Snap-on Industrial site (b2b.snapon.com) and Mac Tools prices are from mactools.com, both read {CHECKED}; they can change, and the price on a truck can differ from the website. 22 mm and 7/8&quot; (about 22.2 mm) are the common oxygen sensor hex sizes, but a socket made for one may not fit the other cleanly, so check the sensor. We didn&apos;t check Matco for this page.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {hazet && (
            <li><strong className="text-white">This time the truck prices are lower.</strong> The Hazet 4680-5 is {usd(hazet.sale_price)} at {hazet.retailer} today{hazet.list_price ? <> (their compare-at is {usd(hazet.list_price)})</> : null}. Snap-on&apos;s and Blue-Point&apos;s 22 mm sensor sockets list from {usd(snap22Low)} to {usd(snap22High)}: the Snap-on S6176 is {usd(s6176.price)}, {gap(s6176.price, hazet.sale_price)}; the Blue-Point YA9385, the most expensive of the three, is {usd(ya9385.price)}, {gap(ya9385.price, hazet.sale_price)}. Mac&apos;s 7/8&quot; SC1531 is {usd(sc1531.price)}, {gap(sc1531.price, hazet.sale_price)}.</li>
          )}
          {hazet && (
            <li><strong className="text-white">What the Hazet has going for it.</strong> KC Tool says it fits the lambda probe, particle sensor, NOX sensor and exhaust temperature sensor, takes a 1/2&quot; drive or a 30 mm hex, and can be used for torque-controlled tightening. It&apos;s made in Germany. KC Tool&apos;s page also said &quot;We don&apos;t normally stock this product&quot; with a shipment ETA of Monday, Jan 18, so it isn&apos;t a same-week tool.</li>
          )}
          <li><strong className="text-white">Mac&apos;s plain sockets are the cheapest here.</strong> Mac&apos;s oxygen sensor sockets and wrenches in this table run from {usd(macLow)} to {usd(macHigh)}; the 3/8&quot; x 7/8&quot; x 50 mm OSW106 is {usd(osw106.price)}. Every Mac row&apos;s page says &quot;Limited Lifetime Warranty&quot;.</li>
          <li><strong className="text-white">Shielded sensors need a socket that fits inside the heat shield.</strong> Blue-Point&apos;s YA6675B ({usd(t("YA6675B").price)}) and Mac&apos;s OSW6675B ({usd(t("OSW6675B").price)}) are both listed for shielded oxygen sensors on Asian vehicles; both pages mention fitting in the limited space of the heat shield.</li>
          <li><strong className="text-white">A set costs more than one socket.</strong> Snap-on&apos;s SWR102 set (SWR1A flex-head wrench plus SWR2 socket) lists at {usd(swr102.price)}{hazet ? <>, {usd(Math.abs(swr102.price - hazet.sale_price))} {swr102.price > hazet.sale_price ? "more" : "less"} than the Hazet</> : null}. Snap-on&apos;s EMSM1222 22 mm sensor socket is {usd(emsm.price)}, the lowest Snap-on 22 mm socket here.</li>
        </ul>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Match the size and the shield.</strong> Most sensors are 22 mm or 7/8&quot;. Shielded (can-type) sensors sit inside a heat shield, so a plain deep socket may not fit.</li>
          <li><strong className="text-white">Work it warm if you can.</strong> A seized sensor in a cold exhaust fights back. See <Link className="text-safety-400 hover:underline" href="/heat-guns-for-mechanics">heat guns and the Mini-Ductor</Link>.</li>
          <li><strong className="text-white">Don&apos;t twist the wires.</strong> Use the slot to feed the wire through, and turn the socket, not the sensor harness.</li>
          <li><strong className="text-white">Torque the new one.</strong> The Hazet and Mac SC1531 pages both mention torque-controlled tightening. See <Link className="text-safety-400 hover:underline" href="/torque-wrenches-for-mechanics">torque wrench prices</Link>.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/b/hazet">Hazet deals</Link>, <Link className="text-safety-400 hover:underline" href="/hazet-vs-tool-truck-tools">Hazet vs tool truck prices</Link>, <Link className="text-safety-400 hover:underline" href="/scan-tools-for-mechanics">scan tools and diagnostics</Link>, <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online deals: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Hazet 4680-5 details from KC Tool&apos;s product page, read {CHECKED}.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {[...SNAPON, ...MAC].map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}. Snap-on sensor tools list: <a className="text-safety-400 hover:underline" href="https://b2b.snapon.com/category/885174" rel="nofollow noopener" target="_blank">b2b.snapon.com Sensor Tools</a>.</li>
          <li>Prices can change; the price on a truck can differ from the website.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-oxygen-sensor-sockets" />
    </article>
  );
}
