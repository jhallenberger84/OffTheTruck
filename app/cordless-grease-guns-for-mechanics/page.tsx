import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/cordless-grease-guns-for-mechanics";
export const metadata: Metadata = {
  title: "Cordless grease guns for mechanics: Milwaukee M18 2646 deal vs Snap-on and Mac Tools prices",
  description:
    "Is a cordless grease gun worth it, and which one? Live Milwaukee M18 2646-20 grease gun deal prices next to ToolNut's tool-only Milwaukee and DeWALT prices, Snap-on's 18 V grease gun from shop.snapon.com and Mac Tools grease guns from mactools.com, with pressure, hose length and the warranty line from each page, plus the free-battery bundle math.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 11, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; what: string; warranty: string };

/** ToolNut listings that are not deals in our database, read from each product page on CHECKED (shown for comparison). */
const TOOLNUT: Row[] = [
  { key: "2646-20", url: "https://www.toolnut.com/products/milwaukee-2646-20-m18-cordless-2-speed-grease-gun", title: "Milwaukee M18 2-Speed Grease Gun, tool only (2646-20)", where: "ToolNut", price: 299.0, what: "10,000 PSI max, up to 10 oz/min, 48\" hose, 2 speeds, up to 10 grease cartridges per charge, 9.5 lb. Battery and charger sold separately", warranty: "\"5 Year Limited Warranty\"" },
  { key: "2646-21CT", url: "https://www.toolnut.com/products/milwaukee-2646-21ct-m18-cordless-2-speed-grease-gun-kit", title: "Milwaukee M18 2-Speed Grease Gun kit (2646-21CT)", where: "ToolNut", price: 369.0, what: "Same gun, plus an M18 Compact 1.5 Ah battery (48-11-1815) and an M18/M12 charger (48-59-1812)", warranty: "Not restated on the kit page" },
  { key: "2446-20", url: "https://www.toolnut.com/products/milwaukee-2446-20-m12-cordless-grease-gun", title: "Milwaukee M12 Grease Gun, tool only (2446-20)", where: "ToolNut", price: 199.0, what: "8,000 PSI max, 36\" hose, up to 7 grease cartridges per charge, 7.2 lb. M12 battery not included", warranty: "\"5 Year Limited Warranty\"" },
  { key: "DCGG571B", url: "https://www.toolnut.com/products/dewalt-dcgg571b-20v-max-lithium-ion-grease-gun", title: "DeWALT 20V MAX Grease Gun, tool only (DCGG571B)", where: "ToolNut", price: 231.2, what: "10,000 PSI max, up to 5.0 oz/min, 42\" hose, 9.0 lb. ToolNut's compare-at was $289.00. Battery not included", warranty: "\"3 Year Limited Warranty, 1 Year Free Service, 90 Day Satisfaction Guaranteed\"" },
  { key: "DCGG581B", url: "https://www.toolnut.com/products/dewalt-dcgg581b-20v-max-2-speed-grease-gun-tool-only", title: "DeWALT 20V MAX 2-Speed Grease Gun, tool only (DCGG581B)", where: "ToolNut", price: 289.0, what: "10,000 PSI max, up to 9 oz/min, 47\" hose, up to 7 tubes per charge, onboard LED, 9.06 lb. ToolNut's compare-at was $319.00. Battery not included", warranty: "\"3 Year Limited Warranty, 1 Year Free Service, 90 Day Satisfaction Guaranteed\"" },
];

/** Truck-brand grease guns, read from each maker's own product page on CHECKED. */
const TRUCK: Row[] = [
  { key: "CGG8850ADB", url: "https://shop.snapon.com/product/18-V-Grease-Guns/18-V-Grease-Gun-(Tool-Only)-(Red)/CGG8850ADB", title: "Snap-on 18 V Grease Gun, tool only (CGG8850ADB)", where: "shop.snapon.com", price: 427.0, what: "3,000 PSI high output / 7,500 PSI low output, 36\" hose, up to 27 tubes per charge free flow / up to 17 at 1,000 PSI. Battery (CTB185) and charger not included", warranty: "\"Warranty (tool) 2 Years\", Snap-on Repair Center" },
  { key: "GG63HD", url: "https://www.mactools.com/products/gg63hd", title: "Mac Tools Continuous Shot Air-Powered Grease Gun (GG63HD)", where: "mactools.com", price: 187.99, what: "Air-powered, not cordless. 3600 psi output pressure, 40:1 ratio, 14 oz capacity, loads bulk, cartridge or filler pump", warranty: "\"1 Year Warranty\"" },
  { key: "GG33HD", url: "https://www.mactools.com/products/gg33hd", title: "Mac Tools Heavy-Duty Pistol Grip Grease Gun (GG33HD)", where: "mactools.com", price: 76.49, what: "Manual pistol-grip gun, for comparison", warranty: "\"1 Year Warranty\"" },
];

const BUNDLE_SLUG = "milwaukee-2646-20-m18-cordless-2-speed-grease-gun-with-milwaukee-48-11";
const BATTERY_SLUG = "milwaukee-48-11-1850r-xc5-oil-solvent-resistant-battery-single";
const isBundle = (d: Deal) => d.slug === BUNDLE_SLUG || (/2646/.test(d.title) && /1850R|XC5\.0/i.test(d.title));
const BUNDLE_NOTE =
  "M18 2-Speed Grease Gun 2646-20 plus a free M18 XC5.0 oil and solvent resistant battery (48-11-1850R): 10,000 PSI max, up to 10 oz/min, 48\" hose, pre-set grease counter dial, air bleeder valve, LED light. No charger listed in the kit.";

const isGreaseGun = (d: Deal) => /grease gun/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function GreaseGuns() {
  const f = await catalogFacts();
  const guns = f.deals.filter(isGreaseGun).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(guns);
  const bundle = guns.find(isBundle);
  const battery = f.deals.find((d) => d.slug === BATTERY_SLUG);
  const [bare, kit, m12, dw571, dw581] = TOOLNUT;
  const [snap, macAir, macManual] = TRUCK;
  const separate = battery ? bare.price + battery.sale_price : null;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Cordless grease guns for mechanics: what they cost online vs on the truck</h1>
        <p className="mt-3 max-w-3xl">
          If you do front ends, fleet work or anything with a lot of zerks, a battery grease gun saves your hand and frees up the other one to hold the coupler on. The question is which one, and whether the truck version is worth more. Below {guns.length === 1 ? "is the 1 grease gun deal" : `are the ${guns.length} grease gun deals`} we track right now, prices last checked {checkedOn} on the seller&apos;s own page, next to tool-only prices from ToolNut, Snap-on&apos;s 18 V gun from Snap-on&apos;s own store and Mac Tools grease guns from mactools.com.
        </p>
      </header>

      <TopSignup source="seo-top-grease-guns" />

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Grease gun prices, today</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Tool</th><th className="py-2 pr-3">What the seller page says</th><th className="py-2">Price</th>
              </tr>
            </thead>
            <tbody>
              {guns.map((d) => (
                <tr key={d.slug} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="text-safety-400 hover:underline" href={`/go/${d.slug}`} rel="nofollow sponsored noopener" target="_blank">{d.title}</a> at {d.retailer} (live deal)</td>
                  <td className="py-2 pr-3">{isBundle(d) ? BUNDLE_NOTE : "See the seller page for specs and what's in the box"}</td>
                  <td className="py-2 font-mono font-semibold text-safety-400">{usd(d.sale_price)}</td>
                </tr>
              ))}
              {[...TOOLNUT, ...TRUCK].map((m) => (
                <tr key={m.key} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="underline decoration-shop-600 underline-offset-2 hover:text-white" href={m.url} rel="nofollow noopener" target="_blank">{m.title}</a> on {m.where}</td>
                  <td className="py-2 pr-3">{m.what}.</td>
                  <td className="py-2 font-mono font-semibold">{usd(m.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-steel-400">
          Live deals come from our deals database. The other prices were read from each product page on {CHECKED} and can change; the price on a truck can differ from the maker&apos;s website. Max PSI and flow are each maker&apos;s own numbers and aren&apos;t measured the same way by every brand, so treat them as a rough guide, not a head-to-head test.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {bundle && battery && separate !== null && (
            <li><strong className="text-white">Do the bundle math first.</strong> The 2646-20 with a &quot;free&quot; XC5.0 oil-resistant battery is {usd(bundle.sale_price)} at {bundle.retailer}. On {CHECKED} ToolNut also listed the <a className="text-safety-400 hover:underline" href={bare.url} rel="nofollow noopener" target="_blank">tool-only 2646-20</a> at {usd(bare.price)}, and the same 48-11-1850R battery is {usd(battery.sale_price)} on its own right now (<a className="text-safety-400 hover:underline" href={`/go/${battery.slug}`} rel="nofollow sponsored noopener" target="_blank">deal</a>). Bought separately that&apos;s {usd(separate)}, {separate < bundle.sale_price ? <>{usd(bundle.sale_price - separate)} less than the bundle</> : separate > bundle.sale_price ? <>{usd(separate - bundle.sale_price)} more than the bundle</> : "the same as the bundle"}. Either way the &quot;free&quot; battery isn&apos;t really free. If you already run M18 and have spare packs, tool-only at {usd(bare.price)} is the cheapest way into this gun.</li>
          )}
          <li><strong className="text-white">No M18 charger yet?</strong> The <a className="text-safety-400 hover:underline" href={kit.url} rel="nofollow noopener" target="_blank">2646-21CT kit</a> is {usd(kit.price)} with a charger, but the battery in it is a 1.5 Ah compact. If you grease a lot of fittings, you&apos;ll likely want a bigger pack.</li>
          <li><strong className="text-white">Snap-on vs Milwaukee, tool only.</strong> Snap-on&apos;s CGG8850ADB is {usd(snap.price)} bare, {usd(snap.price - bare.price)} more than Milwaukee&apos;s 2646-20 at {usd(bare.price)}. Snap-on lists 7,500 PSI on low output and a 36&quot; hose with a 2-year tool warranty; ToolNut&apos;s 2646-20 page lists 10,000 PSI, a 48&quot; hose and a 5-year limited warranty. Snap-on does list longer runtime (up to 27 tubes free flow vs Milwaukee&apos;s up to 10 cartridges), measured their own way.</li>
          <li><strong className="text-white">DeWALT 20V guys</strong> don&apos;t need to switch: the DCGG571B is {usd(dw571.price)} tool-only (5.0 oz/min) and the 2-speed DCGG581B is {usd(dw581.price)} (up to 9 oz/min). For batteries, see <Link className="text-safety-400 hover:underline" href="/cordless-tool-batteries-for-mechanics">battery prices per Ah</Link>.</li>
          <li><strong className="text-white">Light use?</strong> Milwaukee&apos;s M12 2446-20 is {usd(m12.price)} tool-only (8,000 PSI, 36&quot; hose). Mac&apos;s air gun is {usd(macAir.price)} if you&apos;d rather stay on the hose, and a manual pistol-grip gun from Mac is {usd(macManual.price)}. We didn&apos;t find a cordless grease gun for sale on mactools.com on {CHECKED}.</li>
        </ul>
      </section>

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live grease gun deals ({guns.length})</h2>
        {guns.length ? <DealGrid deals={guns} /> : <p>No grease gun deals are live right now. <Link className="text-safety-400 hover:underline" href="/">See all current deals</Link>.</p>}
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
              {[...TOOLNUT, ...TRUCK].map((m) => (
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
          <li><strong className="text-white">Buy on the battery you already own.</strong> A grease gun is a once-a-day tool for most line techs, not a reason to start a second battery platform. M18 shop: 2646-20. DeWALT shop: DCGG571B or DCGG581B. M12 only and light use: 2446-20.</li>
          <li><strong className="text-white">Price it tool-only first.</strong> &quot;Free battery&quot; bundles are only a deal if the gun plus battery bought separately costs more. Today it doesn&apos;t (see the math above).</li>
          <li><strong className="text-white">Hose length matters more than PSI on cars.</strong> A 36&quot; hose is fine at the bench; under a lifted truck a 47-48&quot; hose saves a lot of reaching.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/milwaukee-vs-dewalt-for-mechanics">Milwaukee vs DeWALT</Link>, <Link className="text-safety-400 hover:underline" href="/impact-wrenches-for-mechanics">impact wrenches</Link>, <Link className="text-safety-400 hover:underline" href="/tire-inflators-for-mechanics">tire inflators</Link>, <Link className="text-safety-400 hover:underline" href="/jump-starters-for-mechanics">jump starters</Link>, <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online deals: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database.</li>
          <li>ToolNut (price, specs and warranty line from each product page, read {CHECKED}): {TOOLNUT.map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {TRUCK.map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}. Snap-on&apos;s one-battery kit (CGG8850AK1) showed no price, only &quot;Please Contact Customer Care&quot;, so it isn&apos;t listed.</li>
          <li>Terms can change; read the full warranty text before you rely on it.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-grease-guns" />
    </article>
  );
}
