import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/jump-starters-for-mechanics";
export const metadata: Metadata = {
  title: "Jump starters for mechanics: Milwaukee M18 HOTSHOT deal vs Mac Tools jump boxes",
  description:
    "Is a battery-powered jump starter worth it over a truck jump box? Live Milwaukee M18 HOTSHOT 3841-20 deal prices next to Mac Tools jump starter prices read from mactools.com, with peak amps, battery type and the warranty line from each page, plus the bundle math on the free-battery promo.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 11, 2026";

/** Mac Tools jump starters, read from each product page on mactools.com (price, features, warranty line) on CHECKED. */
const MAC_TOOLS = [
  { sku: "MT5120", url: "https://www.mactools.com/products/mt5120", title: "Mac Tools 12V 900-Amp Ultra-Portable Battery Jump Starter (MT5120)", price: 187.99, what: "900 amps (from the product name), built-in flashlight that pulls out to expose a 12V socket, battery status indicator, overcharge protection" },
  { sku: "MT5140GR", url: "https://www.mactools.com/products/mt5140gr", title: "Mac Tools 1,700 Peak Amp Jump Starter, Hi-Viz Green (MT5140GR)", price: 354.99, what: "1,700 peak amps, 22 Ah Proformer battery, 46\" #4 AWG cables, built-in charger that takes a standard 110V extension cord, volt gauge, 12V DC socket. The orange, red, pink and purple versions were also $354.99" },
  { sku: "MT9001", url: "https://www.mactools.com/products/mt9001", title: "Mac Tools Heavy-Duty Impact Resistant Battery Jump Starter (MT9001)", price: 639.49, what: "1,700 peak amps, 360 cold cranking amps, 22 Ah sealed AGM battery, 7' replaceable #4 cables, 400A clamps, digital voltmeter, 12V and USB ports, \"Made in USA with global components\"" },
];

/** ToolNut's tool-only HOTSHOT listing, read on CHECKED (not a deal in our database; shown for the bundle math). */
const BARE_HOTSHOT = { url: "https://www.toolnut.com/products/milwaukee-3841-20-m18-hotshot-jump-starter", price: 279.0 };

const BUNDLE_SLUG = "milwaukee-3841-20-m18-hotshot-jump-starter-with-milwaukee-48-11-1850r";
const BATTERY_SLUG = "milwaukee-48-11-1850r-xc5-oil-solvent-resistant-battery-single";

/** What each online deal's seller page says (read on CHECKED). */
const HOTSHOT_BUNDLE_NOTE =
  "M18 HOTSHOT 3841-20: 2000 peak amps, rated for up to 8.1L gas and 3.0L diesel engines, internal capacitors get it ready to jump in under 70 seconds with any M18 battery, -4°F to 122°F, digital voltage readout, IP65 (tool only), 6.9 lb. Comes with one free M18 XC5.0 oil and solvent resistant battery (48-11-1850R). No charger listed in the box.";
const isHotshotBundle = (d: Deal) => d.slug === BUNDLE_SLUG || (/hotshot/i.test(d.title) && /1850R|XC5\.0/i.test(d.title));

const isJumpStarter = (d: Deal) => /jump (starter|pack|box)|hotshot/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function JumpStarters() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isJumpStarter).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const bundle = tools.find(isHotshotBundle);
  const battery = f.deals.find((d) => d.slug === BATTERY_SLUG);
  const [mt5120, mt5140, mt9001] = MAC_TOOLS;
  const separate = battery ? BARE_HOTSHOT.price + battery.sale_price : null;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Jump starters for mechanics: cordless HOTSHOT vs a truck jump box</h1>
        <p className="mt-3 max-w-3xl">
          Every shop has the jump box that&apos;s dead the one morning you need it. The tool truck sells classic jump packs with their own battery inside that you keep on a charger. Milwaukee&apos;s M18 HOTSHOT works the other way: it has no battery of its own and charges internal capacitors from an M18 pack when you need it. Below {tools.length === 1 ? "is the 1 jump starter deal" : `are the ${tools.length} jump starter deals`} we track right now, prices last checked {checkedOn} on the seller&apos;s own page, next to Mac Tools jump starters from Mac&apos;s own website.
        </p>
      </header>

      <TopSignup source="seo-top-jump-starters" />

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Jump starter prices, today</h2>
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
                  <td className="py-2 pr-3">{isHotshotBundle(d) ? HOTSHOT_BUNDLE_NOTE : "See the seller page for specs and what's in the box"}</td>
                  <td className="py-2 font-mono font-semibold text-safety-400">{usd(d.sale_price)}</td>
                </tr>
              ))}
              {MAC_TOOLS.map((m) => (
                <tr key={m.sku} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="underline decoration-shop-600 underline-offset-2 hover:text-white" href={m.url} rel="nofollow noopener" target="_blank">{m.title}</a> on mactools.com</td>
                  <td className="py-2 pr-3">{m.what}. &quot;1 Year Warranty&quot;.</td>
                  <td className="py-2 font-mono font-semibold">{usd(m.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-steel-400">
          Online prices are live from our deals database. Mac Tools prices, features and warranty lines were read from mactools.com on {CHECKED}; the price on a truck can differ. Peak amps are each maker&apos;s own number and aren&apos;t measured the same way by every brand, so treat them as a rough guide, not a head-to-head test.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {bundle && battery && separate !== null && (
            <li><strong className="text-white">Do the bundle math first.</strong> The HOTSHOT with a &quot;free&quot; XC5.0 oil-resistant battery is {usd(bundle.sale_price)} at {bundle.retailer}. On {CHECKED} ToolNut also listed the <a className="text-safety-400 hover:underline" href={BARE_HOTSHOT.url} rel="nofollow noopener" target="_blank">tool-only HOTSHOT</a> at {usd(BARE_HOTSHOT.price)}, and the same 48-11-1850R battery is {usd(battery.sale_price)} on its own right now (<a className="text-safety-400 hover:underline" href={`/go/${battery.slug}`} rel="nofollow sponsored noopener" target="_blank">deal</a>). Bought separately that&apos;s {usd(separate)}, {separate < bundle.sale_price ? <>{usd(bundle.sale_price - separate)} less than the bundle</> : separate > bundle.sale_price ? <>{usd(separate - bundle.sale_price)} more than the bundle</> : "the same as the bundle"}. If you already run M18, the tool-only unit at {usd(BARE_HOTSHOT.price)} is the cheapest way in.</li>
          )}
          {bundle && (
            <li><strong className="text-white">HOTSHOT vs Mac&apos;s 1,700-amp packs.</strong> Mac&apos;s MT5140 is {usd(mt5140.price)} and the heavy-duty MT9001 is {usd(mt9001.price)}; both list 1,700 peak amps and a 22 Ah battery inside. The HOTSHOT lists 2000 peak amps and is {usd(bundle.sale_price)} with a battery, {bundle.sale_price <= mt9001.price ? <>{usd(mt9001.price - bundle.sale_price)} under the MT9001</> : <>{usd(bundle.sale_price - mt9001.price)} over the MT9001</>}. The difference that matters in a shop: a pack with its own battery has to be kept charged, while the HOTSHOT only needs a charged M18 pack, which most M18 shops already have on the charger.</li>
          )}
          <li><strong className="text-white">The cheapest box on this page is Mac&apos;s MT5120</strong> at {usd(mt5120.price)}, a compact 900-amp unit. Its page doesn&apos;t list peak vs cranking amps or which engines it&apos;s rated for, so check that before you count on it for trucks or diesels.</li>
        </ul>
      </section>

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live jump starter deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No jump starter deals are live right now. <Link className="text-safety-400 hover:underline" href="/c/diagnostic">See diagnostic deals</Link>.</p>}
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
                  <td className="py-2">&quot;1 Year Warranty&quot; on the product page.</td>
                </tr>
              ))}
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">Milwaukee M18 HOTSHOT 3841-20</td>
                <td className="py-2">ToolNut&apos;s tool-only page: &quot;3 Year Limited Warranty&quot;. The free-battery bundle page doesn&apos;t restate a term.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Already on M18? Look at the HOTSHOT.</strong> There&apos;s no built-in battery to keep topped up (ToolNut&apos;s page: &quot;No maintenance required and no pre-charging routine&quot;), and it runs off packs you already keep charged. Price it tool-only before you take a bundle.</li>
          <li><strong className="text-white">Not on M18, or need it to sit ready in a service truck?</strong> A self-contained pack like Mac&apos;s does the job without a tool battery, but plug it in after every use so it&apos;s charged next time.</li>
          <li><strong className="text-white">Size it for what you jump.</strong> Milwaukee rates the HOTSHOT for up to 8.1L gas and 3.0L diesel. Mac lists cold cranking amps (360) only on the MT9001. Bigger diesels may need more than either.</li>
          <li><strong className="text-white">Check the battery before you blame the starter.</strong> A jump only gets it running. See <Link className="text-safety-400 hover:underline" href="/scan-tools-for-mechanics">scan tools and diagnostic deals</Link>, and for M18 packs, <Link className="text-safety-400 hover:underline" href="/cordless-tool-batteries-for-mechanics">battery prices per Ah</Link>.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/tire-inflators-for-mechanics">tire inflators</Link>, <Link className="text-safety-400 hover:underline" href="/milwaukee-vs-dewalt-for-mechanics">Milwaukee vs DeWALT</Link>, <Link className="text-safety-400 hover:underline" href="/work-lights-for-mechanics">work lights</Link>, <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online prices: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. HOTSHOT specs from the ToolNut product page, and the tool-only price ({usd(BARE_HOTSHOT.price)}) and warranty line from <a className="text-safety-400 hover:underline" href={BARE_HOTSHOT.url} rel="nofollow noopener" target="_blank">ToolNut&apos;s tool-only listing</a>, read {CHECKED}.</li>
          <li>Mac Tools: {MAC_TOOLS.map((m, i) => (<span key={m.sku}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.sku}</a> ({usd(m.price)})</span>))}. Price, features and warranty line read from each product page on {CHECKED}.</li>
          <li>Terms can change; read the full warranty text before you rely on it.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-jump-starters" />
    </article>
  );
}
