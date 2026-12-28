import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/tire-inflators-for-mechanics";
export const metadata: Metadata = {
  title: "Tire inflators for mechanics: Milwaukee M18 vs DeWALT 20V deals vs Mac Tools inflator gauges",
  description:
    "Cordless tire inflator or an air-line inflator gauge? Live Milwaukee M18 2848-20 and DeWALT DCC020IB inflator deals next to Mac Tools inflator gauge prices read from mactools.com, with max PSI, what's in the box and the warranty line from each page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 3, 2026";

/** Mac Tools tire inflation tools, read from each product page on mactools.com (price, features, warranty line) on CHECKED. */
const MAC_TOOLS = [
  { sku: "TG900", url: "https://www.mactools.com/products/tg900", title: "Mac Tools Analog Tire Inflator Gauge (TG900)", price: 93.99, what: "Air-line inflator gauge: pop-out style gauge with hand lever control, 12\" hose, dual foot. Limited lifetime warranty", warranty: "Limited Lifetime Warranty" },
  { sku: "TG1000C", url: "https://www.mactools.com/products/tg1000c", title: "Mac Tools Analog Tire Inflator Gauge (TG1000C)", price: 144.99, what: "Air-line inflator gauge: three-function handle (check, release, inflate), 3\" gauge with 360° swivel, 23\" inflator tube, 0-170 psi range, ±2 psi to 110 psi. 1 year warranty", warranty: "1 Year Warranty" },
  { sku: "TG1014", url: "https://www.mactools.com/products/tg1014", title: "Mac Tools Analog Tire Inflator Gauge with 14\" Extended Chuck (TG1014)", price: 179.99, what: "Air-line inflator gauge: three-function handle, 3\" gauge with 360° swivel, 28\" inflator tube, 14\" straight-on dual foot chuck, ±2 psi to 110 psi. 1 year warranty", warranty: "1 Year Warranty" },
  { sku: "DT150-38CV", url: "https://www.mactools.com/products/dt150-38cv", title: "Mac Tools Digital Tire Pressure Gauge (DT150-38CV)", price: 74.99, what: "Gauge only (does not inflate): temperature and pressure compensation, bleed feature, ±1% accuracy, 17-1/2\" hose. Limited lifetime warranty", warranty: "Limited Lifetime Warranty" },
];

/** What each online deal's seller page says (read on CHECKED). */
const DEAL_NOTES: Record<string, string> = {
  "milwaukee-milwaukee-m18-compact-tire-inflator-tool-only-promo-2848-20": "M18 cordless inflator, 150 PSI max, auto shut-off at the set PSI (TrueFill), 4 PSI memory presets, 36\" hose with brass Schrader chuck, 7.0 lb. Tool only: battery and charger not included.",
  "milwaukee-2848-20-tire-inflator-2-batteries": "Same 2848-20 inflator plus an M18 XC 5.0Ah battery 2-pack (48-11-1852). No charger listed in the box.",
  "dewalt-dewalt-20v-max-corded-cordless-air-inflator-dcc020ib-2x-5-0ah-batteries": "20V MAX inflator, 160 PSI max with digital gauge and auto shut-off, also runs on a 12V DC vehicle outlet (cord included) or 110V AC (adapter sold separately), high-volume mode for inflatables, LED. Two DCB205 5.0Ah batteries; no charger.",
  "milwaukee-milwaukee-2848-20-m18-compact-tire-inflator-forge-xc8-0-battery": "Same 2848-20 inflator plus one M18 REDLITHIUM FORGE XC8.0 battery (48-11-1881). No charger listed in the box.",
  "milwaukee-milwaukee-3697-22-m18-fuel-1-2-in-hammer-drill-and-1-4-in-hex-impact-d": "Mostly a drill kit: M18 FUEL hammer drill and 1/4\" hex impact driver combo (3697-22, with its own batteries and charger) plus a bare 2848-20 inflator that runs on the same packs.",
};

const isInflator = (d: Deal) => /inflator/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function TireInflators() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isInflator).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const by = (slug: string) => tools.find((d) => d.slug === slug);
  const bare = by("milwaukee-milwaukee-m18-compact-tire-inflator-tool-only-promo-2848-20");
  const mil2 = by("milwaukee-2848-20-tire-inflator-2-batteries");
  const dw2 = by("dewalt-dewalt-20v-max-corded-cordless-air-inflator-dcc020ib-2x-5-0ah-batteries");
  const [tg900, tg1000c, tg1014] = MAC_TOOLS;
  const gap = (a: number, b: number) => Math.abs(a - b);

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Tire inflators for mechanics: cordless vs an air-line gauge</h1>
        <p className="mt-3 max-w-3xl">
          In the bay you already have air, so the tool on the truck is an inflator gauge that clips onto your hose. A cordless inflator makes its own air, which matters on road calls, on the lot, or anywhere the hose doesn&apos;t reach. Below are the {tools.length} cordless inflator deal{tools.length === 1 ? "" : "s"} we track right now, prices last checked {checkedOn} on the seller&apos;s own page, next to Mac Tools inflator gauges from Mac&apos;s own website. They are not the same kind of tool, so read what each one does.
        </p>
      </header>

      <TopSignup source="seo-top-tire-inflators" />

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Tire inflator prices, today</h2>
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
          Online prices are live from our deals database. Mac Tools prices, features and warranty lines were read from mactools.com on {CHECKED}; the price on a truck can differ. Mac&apos;s Tire Inflation section that day listed air-line inflator gauges, gauges, chucks and valve core tools, and no cordless inflator, so this is cordless vs air-line, not a like-for-like match.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {bare && (
            <li><strong className="text-white">Bare cordless vs Mac&apos;s gauge.</strong> Milwaukee&apos;s M18 2848-20 is {usd(bare.sale_price)} tool-only at {bare.retailer} today. Mac&apos;s TG1000C inflator gauge is {usd(tg1000c.price)} and the 14&quot; extended-chuck TG1014 is {usd(tg1014.price)}. If you already own M18 packs, the cordless inflator is {bare.sale_price <= tg1000c.price ? <>{usd(gap(tg1000c.price, bare.sale_price))} less than the TG1000C</> : <>{usd(gap(bare.sale_price, tg1000c.price))} more than the TG1000C</>} and doesn&apos;t need a compressor. If you only ever fill tires at your stall, Mac&apos;s TG900 at {usd(tg900.price)} is the cheapest way to an inflator on this page.</li>
          )}
          {mil2 && dw2 && (
            <li><strong className="text-white">Milwaukee vs DeWALT, batteries included.</strong> The 2848-20 with two XC 5.0Ah packs is {usd(mil2.sale_price)} and DeWALT&apos;s DCC020IB with two 5.0Ah packs is {usd(dw2.sale_price)}{mil2.sale_price === dw2.sale_price ? ", the same price today" : <>, {usd(gap(mil2.sale_price, dw2.sale_price))} apart today</>}. Neither includes a charger. Milwaukee&apos;s page lists 150 PSI max, 4 PSI presets and a 36&quot; hose; DeWALT&apos;s lists 160 PSI max and also runs off a 12V outlet or 110V AC, plus a high-volume mode. Buy the one that matches the batteries you already have.</li>
          )}
          <li><strong className="text-white">Check your gauge either way.</strong> Mac&apos;s TG1000C and TG1014 pages list ±2 psi up to 110 psi, and the DT150-38CV digital gauge lists ±1%. The ToolNut pages we read for the cordless inflators list max pressure and auto shut-off but no accuracy figure, so a separate gauge is still worth having.</li>
        </ul>
      </section>

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live tire inflator deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No tire inflator deals are live right now. <Link className="text-safety-400 hover:underline" href="/c/impacts-power">See impacts and power tools</Link>.</p>}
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
              {MAC_TOOLS.map((m) => (
                <tr key={m.sku} className="border-b border-shop-800 align-top">
                  <td className="py-2 pr-3 text-white">Mac Tools {m.sku}</td>
                  <td className="py-2">&quot;{m.warranty}&quot; on the product page.</td>
                </tr>
              ))}
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">Milwaukee M18 2848-20 inflator</td>
                <td className="py-2">ToolNut&apos;s tool-only page: &quot;5 Year Limited Warranty&quot;. The battery bundle pages don&apos;t restate a term.</td>
              </tr>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">DeWALT DCC020IB inflator + 2x DCB205</td>
                <td className="py-2">ToolNut&apos;s page: &quot;Inflator and batteries: 3 Year Limited Warranty, 1 Year Free Service, 90 Day Satisfaction Guaranteed&quot;.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm">Worth noticing: Mac&apos;s two cheaper gauges (TG900, DT150-38CV) show a limited lifetime warranty, while the TG1000C and TG1014 show 1 year.</p>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">At the stall, an inflator gauge on the air line wins.</strong> It&apos;s faster on a shop compressor, there&apos;s no battery to charge, and it costs less than a cordless kit.</li>
          <li><strong className="text-white">Cordless pays off away from the hose.</strong> Road calls, cars out on the lot, the parts run truck, trailers, and shop equipment tires: that&apos;s where a cordless inflator earns its spot.</li>
          <li><strong className="text-white">Stay on one battery platform.</strong> A bare inflator on packs you already own is the real deal. See <Link className="text-safety-400 hover:underline" href="/cordless-tool-batteries-for-mechanics">battery prices per Ah</Link> and <Link className="text-safety-400 hover:underline" href="/milwaukee-vs-dewalt-for-mechanics">Milwaukee vs DeWALT</Link>.</li>
          <li><strong className="text-white">Finish the wheel job right.</strong> Torque the lug nuts with a wrench, not the gun: see <Link className="text-safety-400 hover:underline" href="/torque-wrenches-for-mechanics">torque wrenches</Link> and <Link className="text-safety-400 hover:underline" href="/impact-socket-sets-for-mechanics">impact sockets</Link>.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, put the price and weekly payment into the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/c/impacts-power">impacts and power tool deals</Link>, <Link className="text-safety-400 hover:underline" href="/die-grinders-and-cut-off-tools-for-mechanics">die grinders and cut-off tools</Link>, <Link className="text-safety-400 hover:underline" href="/work-lights-for-mechanics">work lights</Link>, <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online prices: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Specs, what&apos;s in the box and warranty lines from the ToolNut product pages on the cards, read {CHECKED}.</li>
          <li>Mac Tools: {MAC_TOOLS.map((m, i) => (<span key={m.sku}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.sku}</a> ({usd(m.price)})</span>))}, and the <a className="text-safety-400 hover:underline" href="https://www.mactools.com/collections/brake-and-wheel_tire-inflation" rel="nofollow noopener" target="_blank">Tire Inflation section</a>. Price, features and warranty line read from each product page on {CHECKED}.</li>
          <li>Terms can change; read the full warranty text before you rely on it.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-tire-inflators" />
    </article>
  );
}
