import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/cordless-ratchets-for-mechanics";
export const metadata: Metadata = {
  title: "Cordless ratchets for mechanics: Snap-on, Mac and Matco prices vs Milwaukee M12 and DeWALT online",
  description:
    "What does a cordless ratchet cost on the truck vs online? Snap-on CTR867A, Mac Tools BRS038/MCF510B and Matco MCL1638RB/MCL1638FRSG/MCL1238RAKO prices from each maker's own site, next to Milwaukee M12 and DeWALT ratchets at ToolNut and live cordless ratchet deals, with torque, RPM and the warranty line from every page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 13, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; volt: string; drive: string; torque: string; rpm: string; what: string; warranty: string };

/** ToolNut listings that are not deals in our database, read from each product page on CHECKED (shown for comparison). All tool only. */
const ONLINE: Row[] = [
  { key: "2457-20", url: "https://www.toolnut.com/products/milwaukee-2457-20-m12-cordless-3-8-ratchet", title: "Milwaukee M12 3/8\" ratchet (2457-20), tool only", where: "ToolNut", price: 169.0, volt: "M12", drive: "3/8\"", torque: "35 ft-lbs", rpm: "0-225", what: "Brushed motor, variable-speed trigger", warranty: "\"5 Year Limited Warranty\"" },
  { key: "2567-20", url: "https://www.toolnut.com/products/milwaukee-2567-20-m12-fuel-3-8-inch-high-speed-ratchet", title: "Milwaukee M12 FUEL 3/8\" high speed ratchet (2567-20), tool only", where: "ToolNut", price: 199.0, volt: "M12", drive: "3/8\"", torque: "35 ft-lbs", rpm: "450", what: "Brushless, steel yoke housing", warranty: "Not stated on the ToolNut page" },
  { key: "DCF503B", url: "https://www.toolnut.com/products/dewalt-dcf503b-xtreme-12v-max-brushless-3-8-in-ratchet-tool-only", title: "DeWALT XTREME 12V MAX 3/8\" ratchet (DCF503B), tool only", where: "ToolNut", price: 199.0, volt: "12V MAX", drive: "3/8\"", torque: "60 ft-lbs", rpm: "Not stated", what: "Brushless, glass-filled nylon housing, LED", warranty: "Not stated on the ToolNut page" },
  { key: "3053-20", url: "https://www.toolnut.com/products/milwaukee-3053-20-m12-fuel-brushless-3-8-in-ratchet-tool-only", title: "Milwaukee M12 FUEL 3/8\" ratchet (3053-20), tool only", where: "ToolNut", price: 229.0, volt: "M12", drive: "3/8\"", torque: "70 ft-lbs", rpm: "400", what: "POWERSTATE brushless", warranty: "\"5 Year Tool Warranty\"" },
  { key: "3054-20", url: "https://www.toolnut.com/products/milwaukee-3054-20-m12-fuel-brushless-1-2-in-ratchet-tool-only", title: "Milwaukee M12 FUEL 1/2\" ratchet (3054-20), tool only", where: "ToolNut", price: 229.0, volt: "M12", drive: "1/2\"", torque: "80 ft-lbs", rpm: "300", what: "POWERSTATE brushless", warranty: "\"5 Year Tool Warranty\"" },
  { key: "DCF513B", url: "https://www.toolnut.com/products/dewalt-dcf513b-atomic-20v-max-brushless-cordless-3-8-in-ratchet-tool-only", title: "DeWALT ATOMIC 20V MAX 3/8\" ratchet (DCF513B), tool only", where: "ToolNut", price: 239.0, volt: "20V MAX", drive: "3/8\"", torque: "70 ft-lbs", rpm: "Not stated", what: "Brushless", warranty: "Not stated on the ToolNut page" },
  { key: "DCF512B", url: "https://www.toolnut.com/products/dewalt-dcf512b-atomic-20v-max-brushless-cordless-1-2-in-ratchet-tool-only", title: "DeWALT ATOMIC 20V MAX 1/2\" ratchet (DCF512B), tool only", where: "ToolNut", price: 239.0, volt: "20V MAX", drive: "1/2\"", torque: "70 ft-lbs", rpm: "Not stated", what: "Brushless", warranty: "Not stated on the ToolNut page" },
];

/** Truck-brand cordless ratchets, read from each maker's own product page on CHECKED. */
const TRUCK: Row[] = [
  { key: "BRS038", url: "https://www.mactools.com/products/brs038", title: "Mac Tools 12V MAX 3/8\" cordless ratchet (BRS038), tool only", where: "mactools.com", price: 259.99, volt: "12V MAX", drive: "3/8\"", torque: "40 ft-lbs", rpm: "Not stated", what: "Closed head, LED, variable speed with electronic brake", warranty: "\"3 Year Warranty\"" },
  { key: "MCL1638RB", url: "https://www.matcotools.com/catalog/product/mcl1638rb/16v-cordless-infinium-3-8-drive-high-speed-ratchet-blue", title: "Matco 16V INFINIUM 3/8\" high speed ratchet (MCL1638RB), tool only", where: "matcotools.com", price: 279.95, volt: "16V", drive: "3/8\"", torque: "65 ft-lbs", rpm: "250", what: "Brushed motor, 150 ft-lbs manual torque withstand", warranty: "\"Warranty 3 Year\" (battery and charger 2 year)" },
  { key: "MCL1238RAKO", url: "https://www.matcotools.com/catalog/product/mcl1238rako/12v-cordless-infinium-3-8-drive-high-speed-ratchet-kit-orange", title: "Matco 12V INFINIUM 3/8\" high speed ratchet KIT (MCL1238RAKO)", where: "matcotools.com", price: 349.95, volt: "12V", drive: "3/8\"", torque: "40 ft-lbs", rpm: "240", what: "Kit: 2.0Ah battery, charger and case included. Page marked \"Last Chance\"", warranty: "Not stated on the product page" },
  { key: "MCF510B", url: "https://www.mactools.com/products/mcf510b", title: "Mac Tools 20V 3/8\"-1/2\" sealed head ratchet (MCF510B), bare tool", where: "mactools.com", price: 379.99, volt: "20V", drive: "3/8\" and 1/2\" (swap anvils)", torque: "Not stated", rpm: "Not stated", what: "Interchangeable anvil, sealed head, variable speed, trigger lock, LED", warranty: "Shows a code (\"M4\"), not a term" },
  { key: "CTR867A", url: "https://shop.snapon.com/product/3-8%22-Drive-Long-Neck-Ratchets/14.4-V-3-8%22-Drive-Long-Neck-Ratchet-(Tool-Only)-(Gun-Metal)/CTR867AGMDB", title: "Snap-on 14.4 V 3/8\" long-neck ratchet (CTR867AGMDB), tool only", where: "shop.snapon.com", price: 473.0, volt: "14.4 V", drive: "3/8\"", torque: "60 ft-lb", rpm: "275", what: "6\" extended neck, 158 ft-lb manual torque", warranty: "\"Snap-on Repair Center, 1 YEAR from Date of Purchase\"" },
  { key: "MCL1638FRSG", url: "https://www.matcotools.com/catalog/product/mcl1638frsg/16v-cordless-infinium-3-8-drive-quick-switch-ratchet-green", title: "Matco 16V INFINIUM 3/8\" Quick Switch ratchet (MCL1638FRSG), tool only", where: "matcotools.com", price: 483.95, volt: "16V", drive: "3/8\"", torque: "80 ft-lbs", rpm: "350", what: "Brushless, sealed head, 155 ft-lbs manual torque withstand", warranty: "\"Warranty 3 Year\" (battery and charger 2 year)" },
];

const isCordlessRatchet = (d: Deal) => /ratchet/i.test(d.title) && /\b(M12|M18|12V|16V|18V|20V|14\.4 ?V|cordless|battery-powered)\b/i.test(d.title) && !/socket set|wrench set/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function CordlessRatchets() {
  const f = await catalogFacts();
  const ratchets = f.deals.filter(isCordlessRatchet).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(ratchets);
  const dcf510 = ratchets.find((d) => /dcf510/i.test(d.slug));
  const mac510 = TRUCK.find((t) => t.key === "MCF510B")!;
  const m2457 = ONLINE.find((t) => t.key === "2457-20")!;
  const m3053 = ONLINE.find((t) => t.key === "3053-20")!;
  const mac038 = TRUCK.find((t) => t.key === "BRS038")!;
  const snap = TRUCK.find((t) => t.key === "CTR867A")!;
  const matcoQs = TRUCK.find((t) => t.key === "MCL1638FRSG")!;
  const matcoRb = TRUCK.find((t) => t.key === "MCL1638RB")!;
  const cheapestTruck = [...TRUCK].sort((a, b) => a.price - b.price)[0];

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Cordless ratchets for mechanics: what one costs on the truck vs online</h1>
        <p className="mt-3 max-w-3xl">
          A cordless ratchet is one of the first battery tools most techs buy, and the truck price for one runs from about {usd(cheapestTruck.price)} to almost $500 for the bare tool. Below {ratchets.length === 1 ? "is the 1 cordless ratchet deal" : `are the ${ratchets.length} cordless ratchet deals`} we track right now{ratchets.length ? <>, prices last checked {checkedOn} on the seller&apos;s own page</> : null}, next to Milwaukee M12 and DeWALT ratchets at ToolNut and the Snap-on, Mac Tools and Matco ratchets on each maker&apos;s own site, all read {CHECKED}.
        </p>
      </header>

      <TopSignup source="seo-top-cordless-ratchets" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live cordless ratchet deals ({ratchets.length})</h2>
        {ratchets.length ? <DealGrid deals={ratchets} /> : <p>No cordless ratchet deals are live right now. <Link className="text-safety-400 hover:underline" href="/ratchet-sets-for-mechanics">See ratchet and ratchet set deals</Link>.</p>}
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Cordless ratchet prices, today</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Ratchet</th><th className="py-2 pr-3">Battery</th><th className="py-2 pr-3">Drive</th><th className="py-2 pr-3">Max torque</th><th className="py-2 pr-3">RPM</th><th className="py-2 pr-3">What the seller page says</th><th className="py-2">Price</th>
              </tr>
            </thead>
            <tbody>
              {ratchets.map((d) => (
                <tr key={d.slug} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="text-safety-400 hover:underline" href={`/go/${d.slug}`} rel="nofollow sponsored noopener" target="_blank">{d.title}</a> at {d.retailer} (live deal)</td>
                  <td className="py-2 pr-3">{/dcf510/i.test(d.slug) ? "20V MAX" : "See seller page"}</td>
                  <td className="py-2 pr-3">{/dcf510/i.test(d.slug) ? "3/8\" and 1/2\"" : "See seller page"}</td>
                  <td className="py-2 pr-3">{/dcf510/i.test(d.slug) ? "75 ft-lbs" : "See seller page"}</td>
                  <td className="py-2 pr-3">{/dcf510/i.test(d.slug) ? "0-300" : "See seller page"}</td>
                  <td className="py-2 pr-3">{/dcf510/i.test(d.slug) ? "Brushless, sealed head, swap 3/8\" and 1/2\" anvils. \"3 Year Limited Warranty, 1 Year Free Service, 90 Day Satisfaction Guarantee\" (ToolNut's page)" : "See the seller page for specs"}</td>
                  <td className="py-2 font-mono font-semibold text-safety-400">{usd(d.sale_price)}</td>
                </tr>
              ))}
              {[...ONLINE, ...TRUCK].map((m) => (
                <tr key={m.key} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="underline decoration-shop-600 underline-offset-2 hover:text-white" href={m.url} rel="nofollow noopener" target="_blank">{m.title}</a> on {m.where}</td>
                  <td className="py-2 pr-3">{m.volt}</td>
                  <td className="py-2 pr-3">{m.drive}</td>
                  <td className="py-2 pr-3">{m.torque}</td>
                  <td className="py-2 pr-3">{m.rpm}</td>
                  <td className="py-2 pr-3">{m.what}.</td>
                  <td className="py-2 font-mono font-semibold">{usd(m.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-steel-400">
          Live deals come from our deals database. The other prices, specs and warranty lines were read from each product page on {CHECKED} and can change; the price on a truck can differ from the maker&apos;s website. Every price is the bare tool unless the row says kit, so add a battery and charger if you&apos;re not already on that platform. &quot;Not stated&quot; means the page we read didn&apos;t say, not that the tool lacks it. Snap-on&apos;s store is a JavaScript app, so its page was read with a fetch tool that can sometimes return a cached copy.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {dcf510 && (
            <li><strong className="text-white">Same layout, about twice the price.</strong> DeWALT&apos;s DCF510B 20V sealed-head ratchet with swappable 3/8&quot; and 1/2&quot; anvils is {usd(dcf510.sale_price)} at {dcf510.retailer} today. Mac Tools&apos; MCF510B, described on mactools.com as a 20V 3/8&quot;-1/2&quot; sealed-head ratchet with an interchangeable anvil, is {usd(mac510.price)}, {usd(mac510.price - dcf510.sale_price)} more. Mac&apos;s page doesn&apos;t list torque or a warranty term, so compare the spec sheets before you assume they&apos;re the same tool.</li>
          )}
          <li><strong className="text-white">70 ft-lbs for under $250 online.</strong> Milwaukee&apos;s <a className="text-safety-400 hover:underline" href={m3053.url} rel="nofollow noopener" target="_blank">M12 FUEL 3053-20</a> is {usd(m3053.price)} at ToolNut with 70 ft-lbs and 400 RPM. The truck ratchets we read with similar numbers are Matco&apos;s {matcoQs.key} (80 ft-lbs, 350 RPM) at {usd(matcoQs.price)} and Snap-on&apos;s {snap.key} long-neck (60 ft-lb, 275 RPM) at {usd(snap.price)}.</li>
          <li><strong className="text-white">The entry-level gap is smaller.</strong> The basic Milwaukee M12 <a className="text-safety-400 hover:underline" href={m2457.url} rel="nofollow noopener" target="_blank">2457-20</a> (35 ft-lbs) is {usd(m2457.price)}. Mac&apos;s {mac038.key} (40 ft-lbs) is {usd(mac038.price)} and Matco&apos;s {matcoRb.key} (65 ft-lbs, brushed) is {usd(matcoRb.price)}.</li>
          <li><strong className="text-white">Warranty is where the pages differ most.</strong> ToolNut&apos;s Milwaukee pages say 5 years and its DCF510B page says 3. Mac&apos;s BRS038 says 3 years and Matco&apos;s 16V pages say 3 years on the tool, 2 on battery and charger. The Snap-on page we read lists &quot;1 YEAR from Date of Purchase&quot; at a Snap-on Repair Center.</li>
        </ul>
      </section>

      <section aria-labelledby="warranty">
        <h2 id="warranty" className="mb-2 text-2xl font-black text-white">Warranty, from the pages we read</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Ratchet</th><th className="py-2">What the page says</th>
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
          <li><strong className="text-white">Buy the battery platform first, the ratchet second.</strong> If you already run M12, 12V MAX, 20V or a truck brand&apos;s packs, a bare tool is the cheap way in. If you don&apos;t, price a battery and charger too. See <Link className="text-safety-400 hover:underline" href="/cordless-tool-batteries-for-mechanics">cordless tool battery deals</Link>.</li>
          <li><strong className="text-white">Torque numbers are not the same as breaking bolts loose.</strong> Most of these pages list a manual torque rating separate from motor torque. Break it loose by hand, then let the motor run it out.</li>
          <li><strong className="text-white">3/8&quot; covers most bay work.</strong> A 1/2&quot; or swap-anvil ratchet helps on suspension and bigger hardware, but a 3/8&quot; is the one most techs reach for.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/ratchet-sets-for-mechanics">ratchet sets</Link>, <Link className="text-safety-400 hover:underline" href="/impact-wrenches-for-mechanics">impact wrenches</Link>, <Link className="text-safety-400 hover:underline" href="/milwaukee-vs-dewalt-for-mechanics">Milwaukee vs DeWALT</Link>, <Link className="text-safety-400 hover:underline" href="/matco-vs-mac-tools-prices">Matco vs Mac Tools prices</Link>, <Link className="text-safety-400 hover:underline" href="/tool-warranties-for-mechanics">tool warranties</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online deals: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. DeWALT DCF510B specs and warranty line from <a className="text-safety-400 hover:underline" href="https://www.toolnut.com/products/dewalt-dcf510b-20v-max-xr-brushless-3-8-in-1-2-in-variable-speed-ratchet-wrench-tool-only" rel="nofollow noopener" target="_blank">ToolNut&apos;s product page</a>, read {CHECKED}.</li>
          <li>ToolNut (price, specs and warranty line from each product page, read {CHECKED}): {ONLINE.map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {TRUCK.map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Terms can change; read the full warranty text before you rely on it.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-cordless-ratchets" />
    </article>
  );
}
