import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/multimeters-for-mechanics";
export const metadata: Metadata = {
  title: "Multimeters for mechanics: Snap-on, Mac and Matco meter prices vs Klein, Milwaukee and Hazet online",
  description:
    "What does a good automotive multimeter cost? Snap-on EEDM503D/504F/525F, Mac Tools EM112/EM720T/EM730/EM930 and Matco MD251/MDDMM300 prices from each maker's own site, next to Klein and Milwaukee meters at ToolNut and live multimeter deals, with true RMS, CAT rating and the warranty line from every page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 12, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; trms: string; cat: string; what: string; warranty: string };

/** ToolNut listings that are not deals in our database, read from each product page on CHECKED (shown for comparison). */
const ONLINE: Row[] = [
  { key: "MM325", url: "https://www.toolnut.com/products/klein-tools-mm325-600v-manual-ranging-digital-multimeter", title: "Klein Tools MM325 manual-ranging multimeter", where: "ToolNut", price: 34.97, trms: "No (manual ranging)", cat: "CAT III 600V", what: "600 V AC/DC, 10 A DC, 2 MΩ, continuity, diode and battery test, backlight, 6.6 ft drop", warranty: "Not stated on the ToolNut page" },
  { key: "MM420", url: "https://www.toolnut.com/products/klein-tools-mm420-600v-trms-auto-ranging-digital-multimeter", title: "Klein Tools MM420 TRMS auto-ranging multimeter", where: "ToolNut", price: 64.98, trms: "Yes, auto-ranging", cat: "CAT III 600V", what: "600 V AC/DC, 10 A DC, temperature, capacitance, frequency, duty cycle, backlight, 6.6 ft drop", warranty: "Not stated on the ToolNut page" },
  { key: "2216-20", url: "https://www.toolnut.com/products/milwaukee-2216-20-digital-multimeter", title: "Milwaukee 2216-20 digital multimeter", where: "ToolNut", price: 119.0, trms: "Yes, auto-ranging", cat: "CAT III 600V", what: "600 V AC/DC, 10 A AC/DC, 40 MΩ, 10 Hz-50 kHz, capacitance, min/max, backlight", warranty: "\"covered by 5 year warranty\"" },
  { key: "2217-20", url: "https://www.toolnut.com/products/milwaukee-2217-20-digital-multimeter", title: "Milwaukee 2217-20 digital multimeter with Lo-Z", where: "ToolNut", price: 129.0, trms: "Yes, auto-ranging", cat: "CAT III 600V", what: "600 V AC/DC, 10 A AC/DC, 40 MΩ, Lo-Z mode, contact temperature with included thermocouple", warranty: "\"Milwaukee backs this meter with a 5-year tool warranty\"" },
];

/** Truck-brand meters, read from each maker's own product page on CHECKED. */
const TRUCK: Row[] = [
  { key: "MD251", url: "https://www.matcotools.com/catalog/product/md251/matco-basic-digital-multimeter", title: "Matco Basic Digital Multimeter (MD251)", where: "matcotools.com", price: 164.95, trms: "Yes", cat: "CAT III 600V / CAT IV 300V", what: "6,000 count, no backlight. Page marked \"Last Chance\"", warranty: "Years not stated on the product page; Matco sends offline purchases to your distributor for warranty" },
  { key: "MDDMM300", url: "https://www.matcotools.com/catalog/product/mddmm300/1-000v-ac-dc-multimeter", title: "Matco 1,000V AC/DC Multimeter (MDDMM300)", where: "matcotools.com", price: 199.95, trms: "Yes, auto-ranging", cat: "CAT IV 600V / CAT III 1,000V", what: "4,000 count, 10 A, backlight, non-contact AC voltage detection, min/max/hold/relative", warranty: "Years not stated on the product page; Matco sends offline purchases to your distributor for warranty" },
  { key: "EM112", url: "https://www.mactools.com/products/em112", title: "Mac Tools Auto Meter (EM112)", where: "mactools.com", price: 239.99, trms: "Not stated", cat: "Not stated", what: "DC up to 49 V for automotive work, line test for faulty connections, PWM signal detector (idle actuator, turbo wastegate, EGR, canister valve), 40 MΩ", warranty: "\"3 Year Warranty\"" },
  { key: "EEDM503D", url: "https://shop.snapon.com/product/Automotive-Digital-Multimeters/Traditional-Digital-Multimeter/EEDM503D", title: "Snap-on Traditional Digital Multimeter (EEDM503D)", where: "shop.snapon.com", price: 260.0, trms: "No (manual ranging)", cat: "CAT III 600 V AC/DC", what: "2,000 count, 10 A AC/DC, micro amps, 20 MΩ, no backlight, no min/max", warranty: "\"Limited Warranty, years: 7\"" },
  { key: "EM720T", url: "https://www.mactools.com/products/em720t", title: "Mac Tools Smart Digital Multimeter (EM720T)", where: "mactools.com", price: 299.99, trms: "Not stated (automatic AC/DC selection)", cat: "CAT III 600V", what: "Dual-line backlit display, automatic function selection", warranty: "\"3 Year Warranty\"" },
  { key: "EM730", url: "https://www.mactools.com/products/em730", title: "Mac Tools Pro Digital Multimeter (EM730)", where: "mactools.com", price: 299.99, trms: "Not stated", cat: "CAT III 1000V / CAT IV 600V", what: "10 A AC/DC, 1,000 V AC, 80 mm screen. Showed as not available to order online when we checked", warranty: "\"3 Year Warranty\"" },
  { key: "EEDM504F", url: "https://shop.snapon.com/product/Automotive-Digital-Multimeters/Basic-Multimeter-TRMS-Daylight/EEDM504F", title: "Snap-on Basic Multimeter TRMS-Daylight (EEDM504F)", where: "shop.snapon.com", price: 426.0, trms: "Yes, auto-ranging", cat: "CAT III 600 V AC/DC", what: "4,000 count with bar graph, 10 A AC/DC, micro amps, 40 mV high-resolution range, white backlight for daylight, min/max", warranty: "\"Seven-year limited warranty\"" },
  { key: "EEDM525F", url: "https://shop.snapon.com/product/Automotive-Digital-Multimeters/Enhanced-Multimeter-TRMS-Color/EEDM525F", title: "Snap-on Enhanced Multimeter TRMS-Color (EEDM525F)", where: "shop.snapon.com", price: 570.0, trms: "Yes, auto or manual range", cat: "CAT IV 600 V / CAT III 1,000 V", what: "4\" color display (Snap-on says not recommended in sunlight), low pass filter, capacitance, 10 A, micro amps", warranty: "\"7-year warranty\"" },
  { key: "EM930", url: "https://www.mactools.com/products/em930", title: "Mac Tools Elite Multimeter (EM930)", where: "mactools.com", price: 599.99, trms: "Not stated", cat: "CAT III 1000V / CAT IV 600V", what: "80 mm color LCD, ratchet stand, fuse guarded while measuring", warranty: "\"3 Year Warranty\"" },
];

const isMeter = (d: Deal) => /multimeter|multi-meter|clamp meter|\bDMM\b/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function Multimeters() {
  const f = await catalogFacts();
  const meters = f.deals.filter(isMeter).sort((a, b) => a.sale_price - b.sale_price);
  const otherDx = f.deals.filter((d) => d.category === "diagnostic" && !isMeter(d));
  const checkedOn = latest(meters);
  const [mm325, mm420, m2216, m2217] = ONLINE;
  const truckTrms = TRUCK.filter((t) => t.trms.startsWith("Yes")).sort((a, b) => a.price - b.price);
  const cheapestTruckTrms = truckTrms[0];
  const hybridRated = TRUCK.filter((t) => /CAT IV 600/.test(t.cat)).sort((a, b) => a.price - b.price);
  const snap503 = TRUCK.find((t) => t.key === "EEDM503D")!;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Multimeters for mechanics: what a meter costs on the truck vs online</h1>
        <p className="mt-3 max-w-3xl">
          Every tech needs a meter for voltage drops, parasitic draws and sensor checks, and the truck price for one runs from about $165 to $600. Below {meters.length === 1 ? "is the 1 multimeter deal" : `are the ${meters.length} multimeter deals`} we track right now{meters.length ? <>, prices last checked {checkedOn} on the seller&apos;s own page</> : null}, next to Klein and Milwaukee meters at ToolNut and the Snap-on, Mac Tools and Matco meters on each maker&apos;s own site, all read {CHECKED}.
        </p>
      </header>

      <TopSignup source="seo-top-multimeters" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live multimeter deals ({meters.length})</h2>
        {meters.length ? <DealGrid deals={meters} /> : <p>No multimeter deals are live right now. <Link className="text-safety-400 hover:underline" href="/scan-tools-for-mechanics">See scan tool and diagnostic deals</Link>.</p>}
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Multimeter prices, today</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Meter</th><th className="py-2 pr-3">True RMS</th><th className="py-2 pr-3">CAT rating</th><th className="py-2 pr-3">What the seller page says</th><th className="py-2">Price</th>
              </tr>
            </thead>
            <tbody>
              {meters.map((d) => (
                <tr key={d.slug} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="text-safety-400 hover:underline" href={`/go/${d.slug}`} rel="nofollow sponsored noopener" target="_blank">{d.title}</a> at {d.retailer} (live deal)</td>
                  <td className="py-2 pr-3">{/hazet-2152-600/.test(d.slug) ? "Yes" : "See seller page"}</td>
                  <td className="py-2 pr-3">{/hazet-2152-600/.test(d.slug) ? "CAT III 600 V" : "See seller page"}</td>
                  <td className="py-2 pr-3">{/hazet-2152-600/.test(d.slug) ? "Frequency to 10 MHz, duty cycle, capacitance, backlight, data hold, 2x AA (KC Tool's page)" : "See the seller page for specs"}</td>
                  <td className="py-2 font-mono font-semibold text-safety-400">{usd(d.sale_price)}</td>
                </tr>
              ))}
              {[...ONLINE, ...TRUCK].map((m) => (
                <tr key={m.key} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="underline decoration-shop-600 underline-offset-2 hover:text-white" href={m.url} rel="nofollow noopener" target="_blank">{m.title}</a> on {m.where}</td>
                  <td className="py-2 pr-3">{m.trms}</td>
                  <td className="py-2 pr-3">{m.cat}</td>
                  <td className="py-2 pr-3">{m.what}.</td>
                  <td className="py-2 font-mono font-semibold">{usd(m.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-steel-400">
          Live deals come from our deals database. The other prices, specs and warranty lines were read from each product page on {CHECKED} and can change; the price on a truck can differ from the maker&apos;s website. &quot;Not stated&quot; means the page we read didn&apos;t say, not that the meter lacks it. Snap-on&apos;s store is a JavaScript app, so its pages were read with a fetch tool that can sometimes return a cached copy.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {cheapestTruckTrms && (
            <li><strong className="text-white">The cheapest true-RMS meter is not on the truck.</strong> Klein&apos;s <a className="text-safety-400 hover:underline" href={mm420.url} rel="nofollow noopener" target="_blank">MM420</a> is {usd(mm420.price)} at ToolNut. The cheapest true-RMS truck meter we found is Matco&apos;s {cheapestTruckTrms.key} at {usd(cheapestTruckTrms.price)}, {usd(cheapestTruckTrms.price - mm420.price)} more. Snap-on&apos;s entry meter, the {snap503.key} at {usd(snap503.price)}, is manual-ranging and not true RMS per its own spec table.</li>
          )}
          <li><strong className="text-white">Hybrid and EV work changes the answer.</strong> Every ToolNut meter above is rated CAT III 600V. The meters we read with a CAT IV 600V / CAT III 1,000V rating are {hybridRated.map((t, i) => (<span key={t.key}>{i ? (i === hybridRated.length - 1 ? " and " : ", ") : ""}{t.where.startsWith("matco") ? "Matco" : t.where.startsWith("mac") ? "Mac" : "Snap-on"} {t.key} ({usd(t.price)})</span>))}. A meter rating is only one part of high-voltage safety; follow the OEM procedure and your shop&apos;s training and PPE rules.</li>
          <li><strong className="text-white">Warranty is where the truck meters earn some of the gap.</strong> All three Snap-on pages list a 7-year limited warranty, Mac&apos;s meter pages say 3 years, and ToolNut&apos;s Milwaukee pages say 5 years. The Klein and Matco pages we read didn&apos;t state a term.</li>
          <li><strong className="text-white">Automotive features vs electrician features.</strong> ToolNut&apos;s Klein and Milwaukee pages are written for electricians (Lo-Z, temperature). The truck pages call out car work: Snap-on&apos;s 525F has a low pass filter and lists parasitic draw testing, and Mac&apos;s EM112 Auto Meter has a PWM signal detector. If you mostly check voltage drops, grounds and fuses, a {usd(m2216.price)}-{usd(m2217.price)} Milwaukee or even the {usd(mm325.price)} Klein MM325 does the job.</li>
        </ul>
      </section>

      <section aria-labelledby="warranty">
        <h2 id="warranty" className="mb-2 text-2xl font-black text-white">Warranty, from the pages we read</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Meter</th><th className="py-2">What the page says</th>
              </tr>
            </thead>
            <tbody>
              {[...ONLINE, ...TRUCK].map((m) => (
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
          <li><strong className="text-white">Get true RMS and auto-ranging.</strong> Both are on meters well under $150 now, so there&apos;s no reason to buy a manual-ranging meter as your main one.</li>
          <li><strong className="text-white">Doing hybrids or EVs?</strong> Look for CAT IV 600V / CAT III 1,000V on the spec sheet before price. Of the meters we read, the cheapest with that rating is {hybridRated[0] ? <>{hybridRated[0].title} at {usd(hybridRated[0].price)}</> : "on a truck"}.</li>
          <li><strong className="text-white">Leads matter as much as the meter.</strong> Back-probes and good alligator clips make voltage-drop testing faster on any meter.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/scan-tools-for-mechanics">scan tools and other diagnostic deals</Link>{otherDx.length ? ` (${otherDx.length} live)` : ""}, <Link className="text-safety-400 hover:underline" href="/matco-vs-mac-tools-prices">Matco vs Mac Tools prices</Link>, <Link className="text-safety-400 hover:underline" href="/tool-warranties-for-mechanics">tool warranties</Link>, <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online deals: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Hazet 2152-600 specs from <a className="text-safety-400 hover:underline" href="https://www.kctool.com/products/hazet-2152-600-multimeter" rel="nofollow noopener" target="_blank">KC Tool&apos;s product page</a>, read {CHECKED}.</li>
          <li>ToolNut (price, specs and warranty line from each product page, read {CHECKED}): {ONLINE.map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {TRUCK.map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}. <a className="text-safety-400 hover:underline" href="https://www.matcotools.com/customercare/warranty-info" rel="nofollow noopener" target="_blank">Matco warranty info</a>.</li>
          <li>Terms can change; read the full warranty text before you rely on it.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-multimeters" />
    </article>
  );
}
