import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/cooling-system-tools-for-mechanics";
export const metadata: Metadata = {
  title: "Cooling system tools for mechanics: heater core flush, drain pan and hose clamp plier prices",
  description:
    "How much to spend on heater core backflush tools, cooling system flush guns, drain pans and hose clamp pliers. Compare Lisle, Hazet and Knipex prices with Matco and Mac Tools.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const CHECKED = "January 1, 2027";

type Row = { key: string; url: string; title: string; where: string; price: number; kind: string; what: string };
const TRUCK: Row[] = [
  {
    "key": "ODPBA",
    "url": "https://www.matcotools.com/catalog/product/ODPBA/ODPBA--4-1-4-GALLON-OVAL-DRAIN-PAN-WITH-CAP-BLACK",
    "title": "Matco 4-1/4 Gallon Oval Drain Pan with Cap (ODPBA)",
    "where": "matcotools.com",
    "price": 36.95,
    "kind": "Drain pan, 4-1/4 gal",
    "what": "High density polyethylene; cap; large pouring spout"
  },
  {
    "key": "HCP18001",
    "url": "https://www.mactools.com/products/hcp18001",
    "title": "Mac Tools Clic R Hose Clamp Pliers (HCP18001)",
    "where": "mactools.com",
    "price": 42.99,
    "kind": "Hose clamp pliers",
    "what": "For releasing and refitting reusable Clic and Clic-R hose clips"
  },
  {
    "key": "L60900",
    "url": "https://www.mactools.com/products/l60900",
    "title": "Mac Tools Heater Core Backflush Tool (L60900)",
    "where": "mactools.com",
    "price": 66.99,
    "kind": "Heater core backflush tool",
    "what": "Fits 1/2\", 5/8\" and 3/4\" hoses; one-handed spray gun with insulated handle"
  },
  {
    "key": "HCBFAIR",
    "url": "https://www.matcotools.com/catalog/product/HCBFAIR/HCBFAIR--COOLING-SYSTEM-POWER-FLUSH-GUN",
    "title": "Matco Cooling System Power Flush Gun (HCBFAIR)",
    "where": "matcotools.com",
    "price": 119.95,
    "kind": "Cooling system flush gun",
    "what": "Adjustable water spray gun with air assist and a stepped tip for heater core flushing"
  },
  {
    "key": "TH815",
    "url": "https://www.matcotools.com/catalog/product/TH815/TH815--HEATER-CORE-BACKFLUSH-W-AIR-ASSIST",
    "title": "Matco Heater Core Backflush with Air Assist (TH815)",
    "where": "matcotools.com",
    "price": 127.95,
    "kind": "Heater core backflush tool",
    "what": "Fits 1/2\", 5/8\" and 3/4\" heater hoses; uses a standard garden hose and 1/8\" NPT shop air fitting"
  }
];

type Info = { url: string; model: string; kind: string; what: string };
const INFO: Record<string, Info> = {
  "knipex-knipex-180-mm-hose-clamp-pliers-with-plastic-handles-for-click-clamps-85-": {
    "url": "https://www.toolnut.com/products/knipex-180-mm-hose-clamp-pliers-with-plastic-handles-for-click-clamps-85-51-180-c-sba",
    "model": "85 51 180 C SBA",
    "kind": "Hose clamp pliers",
    "what": "180 mm; made for Click clamps; rotating jaw inserts; serrated jaw helps loosen stuck hoses"
  },
  "hazet-197n-1-drain-pan": {
    "url": "https://www.kctool.com/products/hazet-197n-1-multifunctional-drain-pan",
    "model": "197N-1",
    "kind": "Drain pan, 6 L",
    "what": "Holds 6 liters (6.34 quarts); internal scale, three handles and a pouring spout; listed for oil changes and cleaning parts"
  },
  "hazet-9048p-2-3-cooling-system-flush-and-wash-gun-set-3-pieces": {
    "url": "https://www.kctool.com/products/hazet-9048p-2-3-cooling-system-flush-and-wash-gun-set-3-pieces",
    "model": "9048P-2/3",
    "kind": "Cooling system flush and wash gun set",
    "what": "Stepped cleaning nozzle and separate jet washing nozzle; separate water and air adjustment; working pressure 87-145 psi"
  },
  "hazet-197-2-multifunctional-drain-pan": {
    "url": "https://www.kctool.com/products/hazet-197-2-multifunctional-drain-pan",
    "model": "197-2",
    "kind": "Drain pan, 16 L",
    "what": "Holds 16 liters; three carrying handles and a tap for pouring; listed for oil changes and cleaning parts"
  },
  "lisle-60800-heater-core-backflush-tool": {
    "url": "https://www.amazon.com/dp/B00RGNK81A",
    "model": "60800",
    "kind": "Heater core backflush tool",
    "what": "Adds air to the water flow; tip fits 1/2\", 5/8\" and 3/4\" hose fittings; attaches to a standard garden hose"
  }
};

const isCooling = (d: Deal) =>
  Boolean(INFO[d.slug]) || /cooling system flush|heater core backflush|drain pan/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function CoolingSystemTools() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isCooling).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const find = (model: string) => tools.find((d) => INFO[d.slug]?.model === model);
  const small = find("197N-1");
  const large = find("197-2");
  const pliers = find("85 51 180 C SBA");
  const lisle = find("60800");
  const hazet = find("9048P-2/3");
  const r2 = (n: number) => Math.round(n * 100) / 100;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">How much should a mechanic spend on cooling system tools?</h1>
        <p className="mt-3 max-w-3xl">
          For a coolant drain or a heater core flush, you need somewhere to catch the coolant, a way to get the hose clamps off, and, if the core is clogged, a flushing tool. The tool truck is not always the more expensive place to buy these. Here {tools.length === 1 ? "is the 1 matching deal" : <>are the {tools.length} matching deals</>} we track right now{tools.length ? <>, prices last checked {checkedOn}</> : null}.
        </p>
      </header>

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live cooling system and drain tool deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No matching cooling system tool deals are live right now. <Link className="text-safety-400 hover:underline" href="/c/specialty">See specialty tool deals</Link>.</p>}
      </section>

      <TopSignup source="seo-top-cooling-system-tools" />

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">What you get, and what Matco and Mac Tools charge</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Tool</th><th className="py-2 pr-3">Type</th><th className="py-2 pr-3">What the seller page says</th><th className="py-2">Price</th>
              </tr>
            </thead>
            <tbody>
              {tools.map((d) => (
                <tr key={d.slug} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="text-safety-400 hover:underline" href={"/go/" + d.slug} rel="nofollow sponsored noopener" target="_blank">{d.title}</a> at {d.retailer} (live deal)</td>
                  <td className="py-2 pr-3">{INFO[d.slug]?.kind ?? "Cooling system tool"}</td>
                  <td className="py-2 pr-3">{INFO[d.slug]?.what ?? "See the seller page for details"}</td>
                  <td className="py-2 font-mono font-semibold text-safety-400">{usd(d.sale_price)}{d.list_price > d.sale_price ? <span className="ml-1 text-xs font-normal text-steel-400 line-through">{usd(d.list_price)}</span> : null}</td>
                </tr>
              ))}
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
          Deal prices and details come from ToolNut, KC Tool and Amazon product pages, read {CHECKED}. Matco and Mac Tools prices were read from each maker&apos;s own site the same day. Crossed-out prices are the retailer&apos;s own list or compare-at prices. Prices can change, and the price on a truck can differ from the website. These are similar tools, not identical products.
        </p>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Buy a drain pan first, and match the capacity.</strong> Check the vehicle&apos;s coolant capacity in its service information before you drain it. {small && <>The Hazet 197N-1 holds 6 liters and is {usd(small.sale_price)} at KC Tool. </>}{large && <>The larger Hazet 197-2 holds 16 liters and is {usd(large.sale_price)}. </>}Matco&apos;s 4-1/4 gallon ODPBA (about 16 liters) was {usd(TRUCK[0].price)} on {CHECKED}{large && large.sale_price > TRUCK[0].price ? <>, {usd(r2(large.sale_price - TRUCK[0].price))} less than the Hazet 197-2</> : null}. If you mainly need a big pan, compare that Matco price before buying. Keep a dedicated pan for coolant so you don&apos;t mix it with used oil.</li>
          <li><strong className="text-white">Match the pliers to the clamp.</strong> {pliers ? <>The Knipex 85 51 180 C SBA is made for Click clamps and is {usd(pliers.sale_price)} at ToolNut. </> : null}The Mac Tools HCP18001, for Clic and Clic-R clips, was {usd(TRUCK[1].price)} on {CHECKED}. {pliers ? <>The difference between those two is {usd(r2(Math.abs(pliers.sale_price - TRUCK[1].price)))}, so shipping or whether you can get it the same day can decide it. </> : null}Look at the clamps on the cars you work on most before buying either one. More in <Link className="text-safety-400 hover:underline" href="/knipex-vs-tool-truck-pliers">Knipex vs tool truck pliers</Link>.</li>
          <li><strong className="text-white">Buy a flushing tool when the heater core jobs show up.</strong> {lisle && <>The Lisle 60800 is {usd(lisle.sale_price)} on Amazon and fits 1/2&quot;, 5/8&quot; and 3/4&quot; hose fittings. </>}The Mac Tools L60900 fits the same three sizes and was {usd(TRUCK[2].price)}, close to the Lisle price. {lisle && <>On {CHECKED}, Amazon&apos;s featured price for the Lisle 60800 was $63.94, and its other-offers list showed new offers starting at $62.02, so check those too.</>}</li>
          {hazet && (
            <li><strong className="text-white">Pay more only if you need the extra nozzle.</strong> The Hazet 9048P-2/3 set is {usd(hazet.sale_price)} at KC Tool. It adds a separate jet washing nozzle for cleaning vehicle parts and lets you adjust water and compressed air independently. On {CHECKED}, the Matco HCBFAIR air-assist flush gun was {usd(TRUCK[3].price)}{hazet.sale_price > TRUCK[3].price ? <>, less than the Hazet</> : null}, and the Matco TH815 was {usd(TRUCK[4].price)}.</li>
          )}
          <li><strong className="text-white">Check your air and water connections.</strong> KC Tool lists the Hazet air inlet as 1/4&quot; inside thread and names a commonly used US fitting separately, so check whether you need an adapter. Matco lists a 1/8&quot; NPT shop air fitting for the TH815. Lisle and Matco TH815 both connect to a standard garden hose.</li>
          <li><strong className="text-white">Work on a cold system.</strong> Let the engine cool before opening the cooling system; hot coolant is under pressure and can burn you. Collect the old coolant and dispose of it according to your shop&apos;s rules and local requirements. Follow the vehicle maker&apos;s draining, refilling and bleeding procedure.</li>
        </ul>
      </section>

      <section aria-labelledby="faq">
        <h2 id="faq" className="mb-2 text-2xl font-black text-white">Common questions</h2>
        <ul className="space-y-3">
          <li><strong className="text-white">How much does a heater core backflush tool cost?</strong> On {CHECKED}, the Amazon featured price for the Lisle 60800 was $63.94. Mac Tools listed the L60900 at {usd(TRUCK[2].price)}, and Matco listed the HCBFAIR at {usd(TRUCK[3].price)} and the TH815 at {usd(TRUCK[4].price)}.</li>
          <li><strong className="text-white">Is a tool truck always more expensive for cooling system tools?</strong> No. On {CHECKED}, the Matco 4-1/4 gallon drain pan cost less than the 16-liter Hazet drain pan we track, and the Matco HCBFAIR flush gun cost less than the Hazet flush and wash gun set.</li>
          <li><strong className="text-white">What does air do in a heater core flush?</strong> The air-assisted tools add compressed air to the water. Amazon&apos;s listing for the Lisle 60800 says the added air creates agitation that helps flush out clogs.</li>
        </ul>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Deal prices and details read {CHECKED} from the retailer: {Object.values(INFO).map((m, i) => (<span key={m.model}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.model}</a></span>))}.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {TRUCK.map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Prices can change; the price on a truck can differ from the website.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-cooling-system-tools" />
    </article>
  );
}
