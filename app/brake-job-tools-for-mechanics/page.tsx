import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/brake-job-tools-for-mechanics";
export const metadata: Metadata = {
  title: "Brake job tools for mechanics: caliper press, caliper file and hanger prices vs Snap-on and Mac Tools",
  description:
    "What does a caliper piston press cost online vs on the truck? Live Lang 279-5420 caliper press, Hazet caliper file and caliper hook deals next to Snap-on BTCP500/BTCP2SA and Mac Tools brake pad spreader, turn-in tool and caliper hanger prices read from each maker's own site, with the warranty line from every page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 15, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; kind: string; what: string; warranty: string };

/** Truck-brand brake tools, read from each maker's own product page on CHECKED (Mac via product .js + page; Snap-on via fetch tool). */
const TRUCK: Row[] = [
  { key: "BTCP500", url: "https://shop.snapon.com/product/Disc-Brake-Tools/Brake-Caliper-Press-(Blue-Point)/BTCP500", title: "Snap-on Blue-Point brake caliper press (BTCP500)", where: "shop.snapon.com", price: 129.0, kind: "Caliper press", what: "Twin and quad piston fixed, single and twin piston floating calipers; centrally located ratchet, 360° swing, reversing lever. Country of origin USA. Page said backordered, estimated in stock 1/4/2027", warranty: "\"Lifetime Warranty, Non-Repairable, Warrantied for Materials and Workmanship\"" },
  { key: "BPS70915", url: "https://www.mactools.com/products/bps70915", title: "Mac Tools brake pad spreader (BPS70915)", where: "mactools.com", price: 213.49, kind: "Caliper press", what: "Fixed calipers (twin and quad piston) and floating calipers (single and twin piston); single lever to apply and release force", warranty: "\"Limited Lifetime Warranty\"" },
  { key: "BTCP2SA", url: "https://shop.snapon.com/product/Disc-Brake-Tools/Brake-Caliper-Press/BTCP2SA", title: "Snap-on brake caliper press (BTCP2SA)", where: "shop.snapon.com", price: 332.0, kind: "Caliper press", what: "Single and twin floating, twin and quad piston fixed calipers; forged steel lever, 15-to-1 ratio (440 lb out for 28 lb of hand force), plates rotate 180°. Country of origin TWN", warranty: "\"Lifetime Warranty, Non-Repairable, Warrantied for Materials and Workmanship\"" },
  { key: "BPS243", url: "https://www.mactools.com/products/bps243", title: "Mac Tools brake pad spreader (BPS243)", where: "mactools.com", price: 69.99, kind: "Piston spreader", what: "Fast-acting plunger compresses disc brake pistons", warranty: "\"Limited Lifetime Warranty\"" },
  { key: "LT7700", url: "https://www.mactools.com/products/lt7700", title: "Mac Tools brake piston press (LT7700)", where: "mactools.com", price: 69.29, kind: "Piston spreader", what: "Presses dual and single brake pistons; cars, light and heavy trucks", warranty: "\"Limited Lifetime Warranty\"" },
  { key: "BP7034A", url: "https://www.mactools.com/products/bp7034a", title: "Mac Tools brake pad spreader (BP7034A)", where: "mactools.com", price: 74.49, kind: "Piston spreader", what: "Compresses the disc brake piston for pad installation, most cars and light trucks", warranty: "\"Limited Lifetime Warranty\"" },
  { key: "DBPS257", url: "https://www.mactools.com/products/dbps257", title: "Mac Tools brake pad spreader (DBPS257)", where: "mactools.com", price: 91.49, kind: "Piston spreader", what: "Compresses dual brake pistons at the same time", warranty: "\"Limited Lifetime Warranty\"" },
  { key: "DBS335", url: "https://www.mactools.com/products/dbs335", title: "Mac Tools disc brake piston tool (DBS335)", where: "mactools.com", price: 20.49, kind: "Turn-in (rear)", what: "Six adapters on one tool, American and foreign cars; not for use with air impact tools", warranty: "\"Limited Lifetime Warranty\"" },
  { key: "BCTBT", url: "https://www.mactools.com/products/bctbt", title: "Mac Tools brake caliper turn-in tool (BCTBT)", where: "mactools.com", price: 111.99, kind: "Turn-in (rear)", what: "Adjustable 2- and 3-pin tool for rear calipers with self-adjusting parking brakes; fits a 1/4\" ratchet or breaker bar, left- and right-hand pistons", warranty: "\"Limited Lifetime Warranty\"" },
  { key: "L29350", url: "https://www.mactools.com/products/l29350", title: "Mac Tools 4-pc combination disc brake tool (L29350)", where: "mactools.com", price: 248.99, kind: "Turn-in (rear)", what: "Single piston calipers that turn in or press in; turn with a 9/16\" wrench or socket; 2 pinned adapters + 1 pinless adapter", warranty: "\"Limited Lifetime Warranty\"" },
  { key: "BHS2", url: "https://www.mactools.com/products/bhs2", title: "Mac Tools 2-pc brake caliper hanger set (BHS2)", where: "mactools.com", price: 21.49, kind: "Caliper hanger", what: "Holds calipers out of the way during brake, bearing, suspension or axle work; reduces brake hose damage", warranty: "\"Limited Lifetime Warranty\"" },
  { key: "L13410", url: "https://www.mactools.com/products/l13410", title: "Mac Tools brake caliper brush (L13410)", where: "mactools.com", price: 17.49, kind: "Caliper cleanup", what: "Brake caliper brush (no specs on the page)", warranty: "\"Limited Lifetime Warranty\"" },
];

/** What the seller page says for the live DB deals we know about, read on CHECKED. */
const LIVE_SPECS: { re: RegExp; kind: string; what: string }[] = [
  { re: /279-5420/i, kind: "Caliper press", what: "Twin and quad piston fixed, single and twin piston floating calipers; centrally located ratchet, full 360° swing, extended reversing lever; \"Made in the USA\" (Amazon listing)" },
  { re: /4968-1/i, kind: "Caliper cleanup", what: "Coarse file cut on one side only, so it won't chew the piston dust boot; blunt scraper on the end; 12 mm wide, 275 mm long (KC Tool page)" },
  { re: /4968-2h/i, kind: "Caliper hanger", what: "2 dip-coated hooks, approx. 7 mm (9/32\") wire, 190 mm (7.5\") long, for hanging calipers, hoses and lines (KC Tool page)" },
];

const isBrakeTool = (d: Deal) => /(brake|caliper)/i.test(d.title) || /hazet-4968-2h/i.test(d.slug);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function BrakeJobTools() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isBrakeTool).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const spec = (d: Deal) => LIVE_SPECS.find((s) => s.re.test(d.slug) || s.re.test(d.title));
  const lang = tools.find((d) => /279-5420/i.test(d.slug));
  const file = tools.find((d) => /4968-1/i.test(d.slug));
  const hooks = tools.find((d) => /4968-2h/i.test(d.slug));
  const t = (k: string) => TRUCK.find((r) => r.key === k)!;
  const bp500 = t("BTCP500");
  const bps70915 = t("BPS70915");
  const btcp2 = t("BTCP2SA");
  const bhs2 = t("BHS2");
  const dbs335 = t("DBS335");
  const bctbt = t("BCTBT");

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Brake job tools for mechanics: caliper press, file and hangers, online vs the truck</h1>
        <p className="mt-3 max-w-3xl">
          Pads and rotors pay the bills in a lot of bays, and the tools that make them quick are a caliper press, something to clean up the caliper bracket, and a hook so the caliper isn&apos;t hanging on the hose. Below {tools.length === 1 ? "is the 1 brake tool deal" : `are the ${tools.length} brake tool deals`} we track right now{tools.length ? <>, prices last checked {checkedOn} on the seller&apos;s own page</> : null}, next to Snap-on and Mac Tools brake tools from each maker&apos;s own site, read {CHECKED}.
        </p>
      </header>

      <TopSignup source="seo-top-brake-tools" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live brake tool deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No brake tool deals are live right now. <Link className="text-safety-400 hover:underline" href="/c/specialty">See specialty tool deals</Link>.</p>}
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Brake tool prices, today</h2>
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
          Live deals come from our deals database. Snap-on and Mac Tools prices, descriptions and warranty lines were read from each maker&apos;s product page on {CHECKED} and can change; the price on a truck can differ from the maker&apos;s website. Snap-on&apos;s store is a JavaScript app, so its pages were read with a fetch tool that can sometimes return a cached copy. We didn&apos;t check Matco for this page.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {lang && (
            <li><strong className="text-white">The caliper press is where the gap is.</strong> The Lang 279-5420 is {usd(lang.sale_price)} at {lang.retailer} today. Mac&apos;s BPS70915, which its page says covers the same fixed (twin and quad) and floating (single and twin) calipers, lists at {usd(bps70915.price)} ({usd(bps70915.price - lang.sale_price)} more). Snap-on&apos;s heavy-duty BTCP2SA is {usd(btcp2.price)} ({usd(btcp2.price - lang.sale_price)} more).</li>
          )}
          {lang && (
            <li><strong className="text-white">Look at the Blue-Point one.</strong> Snap-on&apos;s Blue-Point BTCP500 ({usd(bp500.price)}) lists the same four feature lines as the Lang&apos;s Amazon listing (ratchet in the middle, 360° swing, reversing lever, same caliper types), and both pages say USA. We can&apos;t tell from the pages whether they are the same tool. Either way the Lang is {usd(bp500.price - lang.sale_price)} less today, and Snap-on&apos;s page showed the BTCP500 backordered.</li>
          )}
          {hooks && (
            <li><strong className="text-white">Caliper hooks cost about the same everywhere.</strong> Hazet&apos;s 2-piece 4968/2H is {usd(hooks.sale_price)} at {hooks.retailer}; Mac&apos;s 2-piece BHS2 hanger set is {usd(bhs2.price)}. Buy whichever is handy. What matters is that the caliper never hangs on the brake hose.</li>
          )}
          {file && (
            <li><strong className="text-white">Caliper file vs brush.</strong> Hazet&apos;s 4968-1 caliper file is {usd(file.sale_price)} at {file.retailer}. The one-sided cut is the point: you can clean the caliper without cutting the piston boot. We searched mactools.com for &quot;caliper file&quot; and &quot;brake file&quot; on {CHECKED} and didn&apos;t find one; the closest Mac tool was the L13410 caliper brush ($17.49).</li>
          )}
          <li><strong className="text-white">Rear calipers with a parking brake screw in, they don&apos;t press.</strong> A press won&apos;t retract those. Mac&apos;s cube-style DBS335 is {usd(dbs335.price)}; its adjustable BCTBT is {usd(bctbt.price)}. If you do a lot of rear brakes, that&apos;s the second tool to buy.</li>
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
              <tr className="border-b border-shop-800 align-top"><td className="py-2 pr-3 text-white">Lang 279-5420, Hazet 4968-1, Hazet 4968/2H</td><td className="py-2">No warranty term on the Amazon or KC Tool listing we read. Check with the seller or maker.</td></tr>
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
          <li><strong className="text-white">Buy the press that does fixed calipers too.</strong> A single-piston spreader is cheap, but a ratcheting press that also handles twin and quad piston fixed calipers pushes the pistons back square, so you&apos;re not cocking one piston while the other pops out.</li>
          <li><strong className="text-white">Crack the bleeder or open the reservoir first.</strong> Pushing old fluid back up into the ABS unit is a habit worth breaking, whatever press you own.</li>
          <li><strong className="text-white">Hang it, don&apos;t drape it.</strong> A $20 set of hooks is cheaper than a brake hose comeback.</li>
          <li><strong className="text-white">Torque the wheels back on.</strong> Brake job done, lug nuts go on with a torque wrench, not just the impact. See <Link className="text-safety-400 hover:underline" href="/torque-wrenches-for-mechanics">torque wrench prices</Link>.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/hazet-vs-tool-truck-tools">Hazet vs tool truck</Link>, <Link className="text-safety-400 hover:underline" href="/knipex-vs-tool-truck-pliers">Knipex vs tool truck pliers</Link>, <Link className="text-safety-400 hover:underline" href="/tool-warranties-for-mechanics">tool warranties</Link>, <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online deals: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Descriptions for the Lang 279-5420 from its Amazon listing and for the Hazet 4968-1 and 4968/2H from KC Tool&apos;s product pages, read {CHECKED}.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {TRUCK.map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Terms can change; read the full warranty text before you rely on it.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-brake-tools" />
    </article>
  );
}
