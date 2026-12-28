import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/reciprocating-saws-for-mechanics";
export const metadata: Metadata = {
  title: "Reciprocating saws for mechanics: Hackzall vs Sawzall vs DeWALT prices, and what Snap-on and Mac charge",
  description:
    "What does a recip saw for exhaust, brackets and seized hardware cost? Live Milwaukee Hackzall, Super Sawzall and DeWALT recip saw deals, Milwaukee M12/M18 and DeWALT 12V/20V prices at ToolNut, and the Snap-on CTRS8850A cordless saw and Mac Tools air saws from each maker's own site, with stroke, SPM and the warranty line from every page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 14, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; power: string; stroke: string; spm: string; what: string; warranty: string };

/** ToolNut listings that are not deals in our database, read from each product page (Shopify .js) on CHECKED. All tool only. */
const ONLINE: Row[] = [
  { key: "2420-20", url: "https://www.toolnut.com/products/milwaukee-2420-20-hackzall-m12-cordless-recip-saw", title: "Milwaukee M12 Hackzall (2420-20), tool only", where: "ToolNut", price: 119.0, power: "M12", stroke: "1/2\"", spm: "0-3,000", what: "One-handed, 11\" long, 2.6 lbs, QUIK-LOK blade clamp", warranty: "Not stated on the ToolNut page" },
  { key: "2719-20 (tool only)", url: "https://www.toolnut.com/products/milwaukee-2719-20-m18-fuel-hackzall-recip-saw-tool-only-promo", title: "Milwaukee M18 FUEL Hackzall (2719-20), tool only, promo", where: "ToolNut", price: 138.99, power: "M18", stroke: "7/8\"", spm: "0-3,000", what: "One-handed, POWERSTATE brushless, 14\" long. ToolNut compare-at $199", warranty: "Not stated on the ToolNut page" },
  { key: "2625-20", url: "https://www.toolnut.com/products/milwaukee-2625-20-m18-18-volt-hackzall-cordless-one-handed-reciprocating-sawzall-tool-only", title: "Milwaukee M18 Hackzall (2625-20), tool only", where: "ToolNut", price: 149.0, power: "M18", stroke: "See seller page", spm: "See seller page", what: "One-handed (the non-FUEL M18 Hackzall)", warranty: "Not stated on the ToolNut page" },
  { key: "2520-20", url: "https://www.toolnut.com/products/milwaukee-2520-20-m12-fuel-cordless-hackzall-recip-saw", title: "Milwaukee M12 FUEL Hackzall (2520-20), tool only", where: "ToolNut", price: 159.0, power: "M12", stroke: "5/8\"", spm: "3,000", what: "One-handed, brushless, 11\" long", warranty: "\"5 Year Limited Warranty\"" },
  { key: "DCS312B", url: "https://www.toolnut.com/products/dewalt-dcs312b-xtreme-12v-max-brushless-one-handed-reciprocating-saw-tool-only", title: "DeWALT XTREME 12V MAX one-handed recip saw (DCS312B), tool only", where: "ToolNut", price: 169.0, power: "12V MAX", stroke: "5/8\"", spm: "Up to 2,800", what: "Brushless, 3.04 lbs, 12.12\" long, LED", warranty: "Not stated on the ToolNut page" },
  { key: "DCS369B", url: "https://www.toolnut.com/products/dewalt-dcs369b-atomic-20v-max-cordless-one-handed-reciprocating-saw-tool-only", title: "DeWALT ATOMIC 20V MAX one-handed recip saw (DCS369B), tool only", where: "ToolNut", price: 199.0, power: "20V MAX", stroke: "Not stated", spm: "Up to 2,700", what: "Brushless, 3.13 lbs, 12.5\" long, pivoting shoe, LED", warranty: "Not stated on the ToolNut page" },
  { key: "2821-20", url: "https://www.toolnut.com/products/milwaukee-2821-20-m18-fuel-sawzall-recip-saw-tool-only", title: "Milwaukee M18 FUEL Sawzall (2821-20), tool only", where: "ToolNut", price: 249.0, power: "M18", stroke: "1-1/4\"", spm: "3,000", what: "Full-size, brushless", warranty: "\"5 Year Limited Warranty\"" },
];

/** Truck-brand saws, read from each maker's own product page on CHECKED. */
const TRUCK: Row[] = [
  { key: "AS726M", url: "https://www.mactools.com/products/as726m", title: "Mac Tools Air Saw (AS726M)", where: "mactools.com", price: 279.99, power: "Air", stroke: "Not stated", spm: "Not stated", what: "Air saw (runs on shop air). The page lists no specs", warranty: "No term shown on the page" },
  { key: "CTRS8850ADB", url: "https://shop.snapon.com/product/CTRS8850-Series-Reciprocating-Saws/18-V-Reciprocating-Saw-(Tool-Only)-(Red)/CTRS8850ADB", title: "Snap-on 18 V reciprocating saw (CTRS8850ADB), tool only", where: "shop.snapon.com", price: 429.0, power: "18 V", stroke: "1\"", spm: "2,400", what: "Full-size, 18\" long, 7.7 lbs with battery, sealed nose, tool-free blade change", warranty: "\"Snap-on Repair Center, 2 YEARS from Date of Purchase\" (tool/charger 2 years/1 year)" },
  { key: "MPS1911", url: "https://www.mactools.com/products/mps1911", title: "Mac Tools Heavy-Duty Geared Air Saw (MPS1911)", where: "mactools.com", price: 439.99, power: "Air", stroke: "Not stated", spm: "Not stated", what: "Geared air saw (runs on shop air)", warranty: "\"2 Year Warranty\"" },
];

/** Specs for the live DB deals we know about, read from ToolNut's product pages on CHECKED. */
const LIVE_SPECS: { re: RegExp; power: string; stroke: string; spm: string; what: string }[] = [
  { re: /2719-20/i, power: "M18", stroke: "7/8\"", spm: "0-3,000", what: "One-handed FUEL Hackzall plus a free 48-11-1850R XC5.0 oil & solvent resistant battery" },
  { re: /2722-20/i, power: "M18", stroke: "1-1/4\"", spm: "3,000", what: "Full-size Super Sawzall, 5-speed dial, orbital action. \"5 Year Limited Warranty\" (ToolNut page)" },
  { re: /dcs384b/i, power: "20V MAX", stroke: "1-1/8\"", spm: "0-3,000", what: "Full-size, brushless, POWER DETECT. \"3-Year Limited Warranty, 1-Year Free Service, and a 90-Day Money-Back Guarantee\" (ToolNut page)" },
];

const isRecipSaw = (d: Deal) => /(recip|hackzall|sawzall)/i.test(d.title) && !/blade/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function ReciprocatingSaws() {
  const f = await catalogFacts();
  const saws = f.deals.filter(isRecipSaw).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(saws);
  const spec = (d: Deal) => LIVE_SPECS.find((s) => s.re.test(d.slug) || s.re.test(d.title));
  const dcs384 = saws.find((d) => /dcs384b/i.test(d.slug));
  const hackBundle = saws.find((d) => /2719-20/i.test(d.slug));
  const hackBare = ONLINE.find((r) => r.key === "2719-20 (tool only)")!;
  const m2420 = ONLINE.find((r) => r.key === "2420-20")!;
  const snap = TRUCK.find((r) => r.key === "CTRS8850ADB")!;
  const macAir = TRUCK.find((r) => r.key === "AS726M")!;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Reciprocating saws for mechanics: Hackzall vs Sawzall vs DeWALT, and the truck price</h1>
        <p className="mt-3 max-w-3xl">
          Cutting off a rusted exhaust, a seized bracket or a bolt you&apos;ve given up on is recip saw work. Below {saws.length === 1 ? "is the 1 recip saw deal" : `are the ${saws.length} recip saw deals`} we track right now{saws.length ? <>, prices last checked {checkedOn} on the seller&apos;s own page</> : null}, next to Milwaukee and DeWALT saws at ToolNut and the Snap-on and Mac Tools saws on each maker&apos;s own site, all read {CHECKED}.
        </p>
      </header>

      <TopSignup source="seo-top-recip-saws" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live reciprocating saw deals ({saws.length})</h2>
        {saws.length ? <DealGrid deals={saws} /> : <p>No recip saw deals are live right now. <Link className="text-safety-400 hover:underline" href="/die-grinders-and-cut-off-tools-for-mechanics">See die grinder and cut-off tool deals</Link>.</p>}
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Recip saw prices, today</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Saw</th><th className="py-2 pr-3">Power</th><th className="py-2 pr-3">Stroke</th><th className="py-2 pr-3">Strokes/min</th><th className="py-2 pr-3">What the seller page says</th><th className="py-2">Price</th>
              </tr>
            </thead>
            <tbody>
              {saws.map((d) => {
                const s = spec(d);
                return (
                  <tr key={d.slug} className="border-b border-shop-800">
                    <td className="py-2 pr-3"><a className="text-safety-400 hover:underline" href={`/go/${d.slug}`} rel="nofollow sponsored noopener" target="_blank">{d.title}</a> at {d.retailer} (live deal)</td>
                    <td className="py-2 pr-3">{s ? s.power : "See seller page"}</td>
                    <td className="py-2 pr-3">{s ? s.stroke : "See seller page"}</td>
                    <td className="py-2 pr-3">{s ? s.spm : "See seller page"}</td>
                    <td className="py-2 pr-3">{s ? s.what : "See the seller page for specs"}</td>
                    <td className="py-2 font-mono font-semibold text-safety-400">{usd(d.sale_price)}</td>
                  </tr>
                );
              })}
              {[...ONLINE, ...TRUCK].map((m) => (
                <tr key={m.key} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="underline decoration-shop-600 underline-offset-2 hover:text-white" href={m.url} rel="nofollow noopener" target="_blank">{m.title}</a> on {m.where}</td>
                  <td className="py-2 pr-3">{m.power}</td>
                  <td className="py-2 pr-3">{m.stroke}</td>
                  <td className="py-2 pr-3">{m.spm}</td>
                  <td className="py-2 pr-3">{m.what}.</td>
                  <td className="py-2 font-mono font-semibold">{usd(m.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-steel-400">
          Live deals come from our deals database. The other prices, specs and warranty lines were read from each product page on {CHECKED} and can change; the price on a truck can differ from the maker&apos;s website. Every cordless price is the bare tool unless the row says a battery is included, so add a battery and charger if you&apos;re not already on that platform. &quot;Not stated&quot; means the page we read didn&apos;t say, not that the tool lacks it. Snap-on&apos;s store is a JavaScript app, so its page was read with a fetch tool that can sometimes return a cached copy. We didn&apos;t find a current Matco cordless recip saw listing: the Matco MCL16RSK2 kit page we found returned &quot;not found&quot; on {CHECKED}.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {dcs384 && (
            <li><strong className="text-white">Full-size saw, less than half the truck price.</strong> DeWALT&apos;s DCS384B is {usd(dcs384.sale_price)} at {dcs384.retailer} today, and ToolNut&apos;s page lists a 1-1/8&quot; stroke at up to 3,000 strokes a minute. Snap-on&apos;s 18 V CTRS8850ADB is {usd(snap.price)} on shop.snapon.com ({usd(snap.price - dcs384.sale_price)} more), and its page lists a 1&quot; stroke at 2,400 strokes a minute. Both bare tools.</li>
          )}
          {hackBundle && (
            <li><strong className="text-white">Do the bundle math.</strong> The M18 FUEL Hackzall with a free XC5.0 battery is {usd(hackBundle.sale_price)} at {hackBundle.retailer}. ToolNut also lists the same saw <a className="text-safety-400 hover:underline" href={hackBare.url} rel="nofollow noopener" target="_blank">tool only for {usd(hackBare.price)}</a>, so the battery is costing you {usd(hackBundle.sale_price - hackBare.price)}. If you already have plenty of M18 packs, the bare saw is the cheaper buy.</li>
          )}
          <li><strong className="text-white">The cheapest way in is a 12V one-hander.</strong> Milwaukee&apos;s <a className="text-safety-400 hover:underline" href={m2420.url} rel="nofollow noopener" target="_blank">M12 Hackzall 2420-20</a> is {usd(m2420.price)} bare (1/2&quot; stroke, 2.6 lbs). It&apos;s fine for tight spots and light cuts. For exhaust pipe and thick brackets, the longer stroke of the M18 FUEL Hackzall (7/8&quot;) or a full-size saw (1-1/8&quot; to 1-1/4&quot;) moves more material per stroke.</li>
          <li><strong className="text-white">We didn&apos;t find a cordless recip saw on mactools.com.</strong> A search of mactools.com for &quot;reciprocating saw&quot; turned up the {macAir.key} air saw ({usd(macAir.price)}) and the MPS1911 geared air saw ($439.99). Those run on shop air. If you want cordless, the online brands above are the comparison.</li>
        </ul>
      </section>

      <section aria-labelledby="warranty">
        <h2 id="warranty" className="mb-2 text-2xl font-black text-white">Warranty, from the pages we read</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Saw</th><th className="py-2">What the page says</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-shop-800 align-top"><td className="py-2 pr-3 text-white">Milwaukee M18 FUEL Super Sawzall (2722-20)</td><td className="py-2">&quot;5 Year Limited Warranty&quot; (ToolNut page)</td></tr>
              <tr className="border-b border-shop-800 align-top"><td className="py-2 pr-3 text-white">DeWALT 20V MAX XR recip saw (DCS384B)</td><td className="py-2">&quot;3-Year Limited Warranty, 1-Year Free Service, and a 90-Day Money-Back Guarantee from DeWalt&quot; (ToolNut page)</td></tr>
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
          <li><strong className="text-white">Stay on the battery platform you already own.</strong> A bare saw on packs you already have is the cheap way in. If you&apos;re starting fresh, price a battery and charger too. See <Link className="text-safety-400 hover:underline" href="/cordless-tool-batteries-for-mechanics">cordless tool battery deals</Link>.</li>
          <li><strong className="text-white">One-hander or full-size?</strong> One-handed saws (Hackzall, DeWALT DCS312B/DCS369B) fit under a car and in wheel wells. Full-size saws cut faster with a longer stroke but are longer and heavier (Snap-on lists 18&quot; and 7.7 lbs with battery for its saw).</li>
          <li><strong className="text-white">The blade matters as much as the saw.</strong> Use a metal-cutting blade with a fine tooth count for exhaust and sheet metal, slow the speed down to start the cut, and let the saw do the work.</li>
          <li><strong className="text-white">Sometimes a cut-off wheel is the better tool.</strong> For a clean cut on a bolt or a flange, a cut-off tool may be faster. See <Link className="text-safety-400 hover:underline" href="/die-grinders-and-cut-off-tools-for-mechanics">die grinders and cut-off tools</Link>.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/milwaukee-vs-dewalt-for-mechanics">Milwaukee vs DeWALT</Link>, <Link className="text-safety-400 hover:underline" href="/impact-wrenches-for-mechanics">impact wrenches</Link>, <Link className="text-safety-400 hover:underline" href="/cordless-ratchets-for-mechanics">cordless ratchets</Link>, <Link className="text-safety-400 hover:underline" href="/tool-warranties-for-mechanics">tool warranties</Link>, <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online deals: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Specs and warranty lines for the live Milwaukee 2719-20 bundle, 2722-20 and DeWALT DCS384B from ToolNut&apos;s product pages, read {CHECKED}.</li>
          <li>ToolNut (price and specs from each product page, read {CHECKED}): {ONLINE.map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {TRUCK.map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Terms can change; read the full warranty text before you rely on it.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-recip-saws" />
    </article>
  );
}
