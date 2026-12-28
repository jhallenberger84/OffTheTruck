import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/torque-wrenches-for-mechanics";
export const metadata: Metadata = {
  title: "Torque wrenches for mechanics: online deals vs Mac Tools truck prices",
  description:
    "Is a truck torque wrench worth $420 to $485? Live Tekton and Wera torque wrench deals next to Mac Tools split beam, micrometer and LCD torque wrench prices from mactools.com, plus warranty and calibration terms from each brand's own page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "November 28, 2026";
/** Mac Tools torque wrenches, read from each product page on mactools.com (price, range, accuracy, "Warranty Info" line) on CHECKED. */
const MAC_TORQUE = [
  { sku: "TWX100P", url: "https://www.mactools.com/products/twx100p", title: "Mac Tools 3/8\" Split Beam Torque Wrench (TWX100P)", price: 419.99, what: "Split beam, 20-100 ft-lb, +/-4% clockwise, blow-molded case", warranty: "1 year" },
  { sku: "TWXF100", url: "https://www.mactools.com/products/twxf100", title: "Mac Tools 3/8\" Flex Round-Head Micro-Adjustable Torque Wrench (TWXF100)", price: 434.99, what: "Micrometer (click), 10-100 ft-lb, +/-4% clockwise, 17° flex each way", warranty: "1 year" },
  { sku: "TWV250P", url: "https://www.mactools.com/products/twv250p", title: "Mac Tools 1/2\" Flex Head Split Beam Torque Wrench (TWV250P)", price: 459.99, what: "Split beam, flex head, 40-250 ft-lb, +/-4% clockwise, blow-molded case", warranty: "1 year" },
  { sku: "TWVF250", url: "https://www.mactools.com/products/twvf250", title: "Mac Tools 1/2\" Flex Round-Head Micro-Adjustable Torque Wrench (TWVF250)", price: 474.99, what: "Micrometer (click), 30-250 ft-lb, +/-4% clockwise, 17° flex each way", warranty: "1 year" },
  { sku: "TWV250D", url: "https://www.mactools.com/products/twv250d", title: "Mac Tools 1/2\" Precision Torque Wrench LCD (TWV250D)", price: 484.99, what: "Micrometer click with LCD setting screen, 50-250 ft-lb, removable head, takes 2 AAA batteries; page says it meets ASME / ISO standards", warranty: "1 year" },
];

/** What each online deal's seller page says (read on CHECKED). */
const DEAL_NOTES: Record<string, string> = {
  "tekton-trq99903-split-beam-torque-set-outlet":
    "Two wrenches (3/8\" and 1/2\" drive), 72-tooth flex heads, individual cases. Scale is Nm: 26-130 Nm and 70-350 Nm (about 19-96 and 52-258 ft-lb). Calibrated to ASME B107.300 with a certificate; accuracy is stated on each certificate. Outlet item, discontinued.",
  "wera-075790-click-torque-wheel-change-set":
    "One 1/2\" click wrench, 40-200 Nm (29.50-147.51 lb-ft on the dual scale), +/-3% per ISO 6789-1:2017, plus 17, 19 and 21 mm wheel sockets and an extension in a textile box. KC Tool showed it as backorder today (ship ETA Dec 7).",
};

const isTorque = (d: Deal) => /torque/i.test(d.title) && !/impact wrench|high[- ]torque/i.test(d.title);
const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function TorqueWrenches() {
  const f = await catalogFacts();
  const torque = f.deals.filter(isTorque).sort((a, b) => a.sale_price - b.sale_price);
  const pairs = torque.filter((d) => d.truck_price && d.truck_brand);
  const checkedOn = latest(torque);
  const tekton = torque.find((d) => d.slug === "tekton-trq99903-split-beam-torque-set-outlet");
  const macPair = MAC_TORQUE[0].price + MAC_TORQUE[2].price;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Torque wrenches for mechanics: online deals vs the truck</h1>
        <p className="mt-3 max-w-3xl">
          Every shop job ends at a torque spec, and a truck torque wrench is one of the bigger single-tool tickets on the account. Below are the {torque.length} torque wrench deal{torque.length === 1 ? "" : "s"} we track right now, prices last checked {checkedOn} on the seller&apos;s own page, next to the torque wrenches Mac Tools lists on its own website. We also pulled the warranty and calibration terms, because on a torque wrench those matter as much as the price.
        </p>
      </header>

      <TopSignup source="seo-top-torque-wrenches" />

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Torque wrench prices, today</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Wrench</th><th className="py-2 pr-3">What the seller page says</th><th className="py-2">Price</th>
              </tr>
            </thead>
            <tbody>
              {torque.map((d) => (
                <tr key={d.slug} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="text-safety-400 hover:underline" href={`/go/${d.slug}`} rel="nofollow sponsored noopener" target="_blank">{d.title}</a> at {d.retailer}</td>
                  <td className="py-2 pr-3">{DEAL_NOTES[d.slug] ?? "See the seller page for range and accuracy"}</td>
                  <td className="py-2 font-mono font-semibold text-safety-400">{usd(d.sale_price)}</td>
                </tr>
              ))}
              {MAC_TORQUE.map((m) => (
                <tr key={m.sku} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="underline decoration-shop-600 underline-offset-2 hover:text-white" href={m.url} rel="nofollow noopener" target="_blank">{m.title}</a> on mactools.com</td>
                  <td className="py-2 pr-3">{m.what}. Warranty: {m.warranty}.</td>
                  <td className="py-2 font-mono font-semibold">{usd(m.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-steel-400">
          Online prices are live from our deals database. Mac Tools prices, ranges, accuracy and warranty lines were read from mactools.com on {CHECKED}; the price on a truck can differ. Ranges and drive sizes don&apos;t line up exactly, so read the range column before you compare prices. Nm to ft-lb conversions are ours (1 Nm is about 0.738 ft-lb).
        </p>
        {tekton && (
          <p className="mt-3">
            The closest match is split beam to split beam. Tekton&apos;s 3/8&quot; + 1/2&quot; split beam set is {usd(tekton.sale_price)} for both wrenches today. Mac lists its 1/2&quot; split beam (TWV250P) at {usd(MAC_TORQUE[2].price)} by itself, and its 3/8&quot; (TWX100P) and 1/2&quot; split beams together come to {usd(macPair)}. The catch: this Tekton set reads in Nm, not ft-lb, and it&apos;s a discontinued outlet item.
          </p>
        )}
      </section>

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live torque wrench deals ({torque.length})</h2>
        {torque.length ? <DealGrid deals={torque} /> : <p>No torque wrench deals are live right now. <Link className="text-safety-400 hover:underline" href="/c/sockets-ratchets">See socket and ratchet deals</Link>.</p>}
        {pairs.length > 0 && (
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {pairs.map((d) => (
              <li key={d.slug}>
                <Link className="text-safety-400 hover:underline" href={`/vs/${d.slug}`}>{d.title}</Link> {usd(d.sale_price)} at {d.retailer} vs {d.truck_title} {usd(d.truck_price ?? 0)} on the Mac site.
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="warranty">
        <h2 id="warranty" className="mb-2 text-2xl font-black text-white">Warranty and calibration, from each brand&apos;s own page</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Brand</th><th className="py-2">What the page says about torque wrenches</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">Mac Tools</td>
                <td className="py-2">Each of the five torque wrench pages above lists &quot;1 Year Warranty&quot;.</td>
              </tr>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">Tekton</td>
                <td className="py-2">Warranty has no time limits and needs no receipt, and outlet purchases carry it. Tekton also runs a paid US recertification service: $50 if the wrench tests in spec, $75 if it needs adjusting ($35 / $60 for each extra wrench). Only listed current models qualify, and the outlet TRQ99903 set above is not on that list.</td>
              </tr>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">Wera</td>
                <td className="py-2">Torque products are covered up to 5,000 torque cycles within one year of purchase (warranty text on the KC Tool listing).</td>
              </tr>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">GearWrench</td>
                <td className="py-2">Torque products: 1 year, plus a 90-day calibration guarantee from date of receipt; warranty evaluation goes through an authorized repair center. (No GearWrench torque wrench deal is live today.)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Match the range to the jobs you do.</strong> Lug nuts and suspension want a 1/2&quot; wrench; valve covers, intake and trans pans want a 3/8&quot; or smaller. A big 1/2&quot; wrench isn&apos;t the tool for small bolts spec&apos;d in in-lb.</li>
          <li><strong className="text-white">Check the scale.</strong> If your service info gives ft-lb and the wrench reads Nm, you&apos;ll be converting every time. Some wrenches have both scales; the Tekton set above is Nm.</li>
          <li><strong className="text-white">Split beam or click?</strong> Mac&apos;s split beam pages say the beams stay slack until you torque, so you can store it at any setting. With a click wrench, follow its manual on how to store it.</li>
          <li><strong className="text-white">Plan on calibration, not just the price.</strong> Every brand above treats torque wrenches differently from hand tools. Figure the cost of getting it checked into what you pay.</li>
          <li><strong className="text-white">Do the payment math.</strong> If a torque wrench is going on a truck account, put the price and weekly payment into the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/c/sockets-ratchets">socket and ratchet deals</Link>, <Link className="text-safety-400 hover:underline" href="/gearwrench-vs-tekton-for-mechanics">GearWrench vs Tekton</Link>, <Link className="text-safety-400 hover:underline" href="/wera-vs-tool-truck-tools">Wera vs tool truck tools</Link>, <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, <Link className="text-safety-400 hover:underline" href="/vs">every truck vs online pair</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online prices: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Ranges and specs from the <a className="text-safety-400 hover:underline" href="https://www.tekton.com/3-8-1-2-inch-drive-split-beam-torque-wrench-set-trq99903" rel="nofollow noopener" target="_blank">Tekton TRQ99903 page</a> and the <a className="text-safety-400 hover:underline" href="https://www.kctool.com/products/wera-075790-click-torque-lock-c-3-car-wheel-change-set-5-pieces" rel="nofollow noopener" target="_blank">KC Tool Wera 075790 listing</a>, read {CHECKED}.</li>
          <li>Mac Tools: {MAC_TORQUE.map((m, i) => (<span key={m.sku}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.sku}</a> ({usd(m.price)})</span>))}. Price, specs and the &quot;Warranty Info&quot; line read from each product page on {CHECKED}.</li>
          <li><a className="text-safety-400 hover:underline" href="https://www.tekton.com/our-warranty" rel="noopener" target="_blank">TEKTON, Our Warranty Explained</a> and <a className="text-safety-400 hover:underline" href="https://www.tekton.com/torque-wrench-recertification-service" rel="noopener" target="_blank">TEKTON Torque Wrench Recertification Service</a> (prices, eligible models). <a className="text-safety-400 hover:underline" href="https://www.gearwrench.com/warranty" rel="noopener" target="_blank">GEARWRENCH EZ Warranty</a> (torque products, calibration guarantee). All read {CHECKED}.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-torque-wrenches" />
    </article>
  );
}
