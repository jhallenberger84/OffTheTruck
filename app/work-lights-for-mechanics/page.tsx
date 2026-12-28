import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/work-lights-for-mechanics";
export const metadata: Metadata = {
  title: "Work lights for mechanics: online deals vs Mac Tools truck prices",
  description:
    "Is a $130 truck work light or a $380 underhood light worth it? Live Milwaukee ROVER and DeWALT work light deals next to Mac Tools work light and underhood light prices read from mactools.com, with lumens, battery and warranty from each page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 1, 2026";

/** Mac Tools work lights, read from each product page on mactools.com (price, specs, warranty line) on CHECKED. */
const MAC_LIGHTS = [
  { sku: "MCL510", url: "https://www.mactools.com/products/mcl510", title: "Mac Tools 12V MAX LED Work Light (MCL510)", price: 69.99, what: "130 lumens, magnet, kickstand, head rotates and pivots 180° each way. Does not include battery or charger. 1 year warranty" },
  { sku: "MAL1000R", url: "https://www.mactools.com/products/mal1000r", title: "Mac Tools 1000 Lumen Compact Work Light (MAL1000R)", price: 129.99, what: "Built-in rechargeable battery (USB-C cable included), 250/500/750/1000 lumens, magnet, IP67, rotates 360°. 1 year warranty" },
  { sku: "TL420MR", url: "https://www.mactools.com/products/tl420mr", title: "Mac Tools 420-Lumen LED Rechargeable Worklight, red (TL420MR)", price: 139.99, what: "3.7V 4400 mAh built-in battery, COB front LED plus SMD top LED, run time 3 hours (COB) / 25 hours (SMD). 1 year warranty" },
  { sku: "MCL045", url: "https://www.mactools.com/products/mcl045", title: "Mac Tools 20V MAX Underhood LED Light, light only (MCL045)", price: 339.99, what: "600/1350 lumens, up to 10.5 h low / 6 h high on a 20V MAX 4.0Ah pack (not included), motion sensor, hooks fit most SUV/truck hoods, detachable 80-lumen flashlight, IP55. 3 year warranty" },
  { sku: "UHL2000RC", url: "https://www.mactools.com/products/uhl2000rc", title: "Mac Tools 2000-Lumen Underhood Rechargeable/Corded Worklight (UHL2000RC)", price: 379.99, what: "40\" light bar, 2000/1000 lumens, hooks extend 55\" to 83\", built-in 7.4V 5200 mAh battery (up to 4 h low / 2 h high) or run it corded. 1 year warranty" },
];

/** What each online deal's seller page says (read on CHECKED). */
const DEAL_NOTES: Record<string, string> = {
  "dewalt-dewalt-20v-max-160-lumen-led-handheld-worklight-dcl044": "160 lumens, up to 27 hours runtime, magnet, kickstand, belt hook, head rotates 360° and pivots. Battery and charger sold separately. ToolNut lists a 3 year limited warranty.",
  "milwaukee-milwaukee-m12-rover-700-lumen-flood-light-with-usb-charging-2367-20": "700 lumens, 8 h / 24 h runtime on an M12 XC 4.0Ah pack, 120° pivoting head, magnet, 2.1 A USB port, IP54, 9 ft drop rating. Battery and charger sold separately. ToolNut lists a 5 year tool warranty and limited lifetime warranty on the LED.",
  "milwaukee-m12-rover-flood-light-battery": "Same M12 ROVER 2367-20 light plus an M12 HIGH OUTPUT CP 2.5Ah battery (48-11-2425). Charger not included.",
};

const isLight = (d: Deal) => /work ?light|flood light|area light|underhood light/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function WorkLights() {
  const f = await catalogFacts();
  const lights = f.deals.filter(isLight).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(lights);
  const dcl044 = lights.find((d) => d.slug === "dewalt-dewalt-20v-max-160-lumen-led-handheld-worklight-dcl044");
  const mcl510 = MAC_LIGHTS[0];
  const rover = lights.find((d) => d.slug === "milwaukee-milwaukee-m12-rover-700-lumen-flood-light-with-usb-charging-2367-20");
  const roverKit = lights.find((d) => d.slug === "milwaukee-m12-rover-flood-light-battery");
  const mal1000 = MAC_LIGHTS[1];
  const mcl045 = MAC_LIGHTS[3];
  const uhl2000 = MAC_LIGHTS[4];

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Work lights for mechanics: online vs the truck</h1>
        <p className="mt-3 max-w-3xl">
          A good light gets used on every job, and it&apos;s one of the easiest tools to overpay for. Below are the {lights.length} work light deal{lights.length === 1 ? "" : "s"} we track right now, prices last checked {checkedOn} on the seller&apos;s own page, next to five Mac Tools work lights and underhood lights from Mac&apos;s own website.
        </p>
      </header>

      <TopSignup source="seo-top-work-lights" />

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Work light prices, today</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Light</th><th className="py-2 pr-3">What the seller page says</th><th className="py-2">Price</th>
              </tr>
            </thead>
            <tbody>
              {lights.map((d) => (
                <tr key={d.slug} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="text-safety-400 hover:underline" href={`/go/${d.slug}`} rel="nofollow sponsored noopener" target="_blank">{d.title}</a> at {d.retailer}</td>
                  <td className="py-2 pr-3">{DEAL_NOTES[d.slug] ?? "See the seller page for specs and details"}</td>
                  <td className="py-2 font-mono font-semibold text-safety-400">{usd(d.sale_price)}</td>
                </tr>
              ))}
              {MAC_LIGHTS.map((m) => (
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
          Online prices are live from our deals database. Mac Tools prices, specs and warranty lines were read from mactools.com on {CHECKED}; the price on a truck can differ. Lumen numbers are each maker&apos;s own claim, and the cordless lights need a battery you may already own.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {dcl044 && (
            <li><strong className="text-white">Small cordless task light.</strong> DeWALT&apos;s DCL044 (20V MAX, 160 lumens, light only) is {usd(dcl044.sale_price)} at {dcl044.retailer} today. Mac&apos;s MCL510 (12V MAX, 130 lumens, no battery or charger) lists at {usd(mcl510.price)}. Same idea, magnet and kickstand on both; the online one is {usd(mcl510.price - dcl044.sale_price)} less, if you already run DeWALT 20V batteries.</li>
          )}
          {rover && (
            <li><strong className="text-white">Compact flood light for the engine bay.</strong> Milwaukee&apos;s M12 ROVER (700 lumens) is {usd(rover.sale_price)} bare{roverKit ? <>, or {usd(roverKit.sale_price)} with a 2.5Ah battery</> : null} at {rover.retailer}. Mac&apos;s 1000-lumen compact light (MAL1000R) is {usd(mal1000.price)} with its own built-in battery and a USB-C cable. If you have no M12 batteries, the battery bundle and the Mac light are close in price{roverKit ? <> ({usd(Math.abs(mal1000.price - roverKit.sale_price))} apart)</> : null}; if you already have M12 packs, the bare ROVER is {usd(mal1000.price - rover.sale_price)} less.</li>
          )}
          <li><strong className="text-white">Underhood lights: no online deal tracked right now.</strong> Mac&apos;s are {usd(mcl045.price)} (MCL045, 20V MAX, light only) and {usd(uhl2000.price)} (UHL2000RC, rechargeable or corded). We don&apos;t list an underhood light deal today, so we won&apos;t guess at one. If you want a hood bar, price it by lumens, hook span (Mac&apos;s UHL2000RC hooks reach 55&quot; to 83&quot;) and whether it runs on a battery you already own.</li>
        </ul>
      </section>

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live work light deals ({lights.length})</h2>
        {lights.length ? <DealGrid deals={lights} /> : <p>No work light deals are live right now. <Link className="text-safety-400 hover:underline" href="/c/specialty">See the specialty category</Link>.</p>}
      </section>

      <section aria-labelledby="warranty">
        <h2 id="warranty" className="mb-2 text-2xl font-black text-white">Warranty, from the pages we read</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Light</th><th className="py-2">What the page says</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">Mac Tools MCL510, MAL1000R, TL420MR, UHL2000RC</td>
                <td className="py-2">&quot;1 Year Warranty&quot; on each product page.</td>
              </tr>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">Mac Tools MCL045 underhood</td>
                <td className="py-2">&quot;3 Year Warranty&quot; on the product page.</td>
              </tr>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">Milwaukee M12 ROVER 2367-20</td>
                <td className="py-2">ToolNut&apos;s page: &quot;5 Year Tool Warranty and LED Limited Lifetime Warranty&quot;. The battery in the bundle is covered separately under Milwaukee&apos;s battery warranty.</td>
              </tr>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">DeWALT DCL044</td>
                <td className="py-2">ToolNut&apos;s page: &quot;3 Year Limited Warranty, 1 Year Free Service, 90 Day Satisfaction Guarantee&quot;.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm">The practical point: lights are one place where the truck warranty is short. Most of the Mac lights above show 1 year, while the two cordless lights we track show 3 and 5 years on the seller&apos;s page.</p>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Use the batteries you already have.</strong> A bare light on your existing platform is usually the cheapest bright light you can buy. If you&apos;re not on a platform yet, compare against a light with a built-in battery instead of paying for a pack you&apos;ll only use in a light.</li>
          <li><strong className="text-white">Magnet and a head that aims.</strong> The DeWALT, the Milwaukee and Mac&apos;s MCL510 and MAL1000R all list a magnet. Once a light is stuck to a fender or a strut tower, a head that pivots matters more than a bigger lumen number.</li>
          <li><strong className="text-white">Check the warranty line.</strong> Lights get dropped. Read how long the coverage is before you pay extra for the name.</li>
          <li><strong className="text-white">Do the payment math.</strong> If a light is going on a truck account, put the price and weekly payment into the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/c/specialty">specialty tool deals</Link>, <Link className="text-safety-400 hover:underline" href="/cordless-tool-batteries-for-mechanics">cordless batteries</Link>, <Link className="text-safety-400 hover:underline" href="/milwaukee-vs-dewalt-for-mechanics">Milwaukee vs DeWALT</Link>, <Link className="text-safety-400 hover:underline" href="/screwdriver-sets-for-mechanics">screwdriver sets</Link>, <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online prices: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Specs and warranty lines from the ToolNut product pages on the cards, read {CHECKED}.</li>
          <li>Mac Tools: {MAC_LIGHTS.map((m, i) => (<span key={m.sku}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.sku}</a> ({usd(m.price)})</span>))}. Price, specs and warranty line read from each product page on {CHECKED}.</li>
          <li>Terms can change; read the full warranty text before you rely on it.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-work-lights" />
    </article>
  );
}
