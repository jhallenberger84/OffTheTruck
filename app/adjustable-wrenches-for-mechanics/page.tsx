import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/adjustable-wrenches-for-mechanics";
export const metadata: Metadata = {
  title: "Adjustable wrenches for mechanics: how much to spend vs Snap-on, Matco and Mac",
  description:
    "Compare prices on Milwaukee adjustable wrenches, Wera self-setting wrenches and Hazet pliers wrenches with Snap-on, Matco and Mac Tools wrenches. Prices read from each seller's own page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const CHECKED = "December 30, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; kind: string; what: string };

const TRUCK: Row[] = [
  { key: "ADHW10A", url: "https://b2b.snapon.com/productDetails/ADHW10A/2", title: "Snap-on 10\" Wide Mouth Adjustable Wrench, Red (ADHW10A)", where: "b2b.snapon.com (list price)", price: 122.5, kind: "Wide-mouth adjustable, single", what: "Jaw capacity 1-3/4\" (44.5 mm); metric and SAE scales; in stock when checked" },
  { key: "FADH10CO", url: "https://b2b.snapon.com/productDetails/FADH10CO/2", title: "Snap-on 10\" Flank Drive Plus Adjustable Wrench, Orange (FADH10CO)", where: "b2b.snapon.com (list price)", price: 140, kind: "Adjustable, single", what: "Jaw capacity 1-1/8\" (29 mm); Flank Drive Plus jaws; backordered when checked, estimated in stock January 11, 2027" },
  { key: "P10WRCST", url: "https://www.mactools.com/products/p10wrcst", title: "Mac Tools 10\" C.S.T. Pliers Wrench (P10WRCST)", where: "mactools.com", price: 143.49, kind: "Pliers wrench, single", what: "Smooth parallel jaws; maximum jaw capacity 2.3\" (58 mm); in stock when checked" },
  { key: "AW3SETA", url: "https://www.mactools.com/products/aw3seta", title: "Mac Tools 3-PC. Adjustable Wrench Set (AW3SETA)", where: "mactools.com", price: 182.99, kind: "Adjustable set, 3 pc", what: "15° head angle; the product page does not list the wrench sizes; in stock when checked" },
  { key: "SAJW4A", url: "https://www.matcotools.com/catalog/product/SAJW4A/SAJW4A--4-PIECE-ADJUSTABLE-WRENCH-SET", title: "Matco 4 Piece Adjustable Wrench Set (SAJW4A)", where: "matcotools.com", price: 209.95, kind: "Adjustable set, 4 pc", what: "6\", 8\", 10\" and 12\" wrenches; hot-forged steel jaws; laser-etched scale" },
  { key: "SAEW3G", url: "https://www.matcotools.com/catalog/product/SAEW3G/SAEW3G--3-PIECE-EXOSKELETON-ADJUSTABLE-WRENCH-SET-GREEN", title: "Matco 3 Piece Exoskeleton Adjustable Wrench Set, Green (SAEW3G)", where: "matcotools.com", price: 214.95, kind: "Wide-jaw adjustable set, 3 pc", what: "6\" stubby, 8\" and 10\" wrenches; the 10\" opens to 1-11/16\" (43 mm); tapered jaws" },
];

type Info = { url: string; model: string; kind: string; what: string };
const INFO: Record<string, Info> = {
  "milwaukee-48-22-7400-adjustable-wrench-set": {
    url: "https://www.toolnut.com/products/milwaukee-48-22-7400-2-pc-adjustable-wrench-set-6-10",
    model: "48-22-7400",
    kind: "Adjustable set, 2 pc",
    what: "6\" and 10\" wrenches with parallel jaws; adjustment screw built so the jaws do not back off while working",
  },
  "wera-6004-joker-2-self-setting-wrench-set": {
    url: "https://www.kctool.com/products/wera-343820-6004-joker-2-set-1-self-setting-wrench-set-2-pieces",
    model: "343820",
    kind: "Self-setting set, 2 pc",
    what: "Joker XL and XXL; hex fasteners 19-32 mm or 3/4\"-1 1/4\" and sizes in between; ratcheting action; roll pouch",
  },
  "hazet-762-3-pliers-wrench-set-3-pieces": {
    url: "https://www.kctool.com/products/hazet-762-3-pliers-wrench-set-3-pieces",
    model: "762/3",
    kind: "Pliers wrench set, 3 pc",
    what: "125 mm, 180 mm and 260 mm; smooth parallel jaws; one-handed adjustment; nylon case",
  },
  "wera-6004-joker-6-self-setting-wrench-set": {
    url: "https://www.kctool.com/products/wera-020111-6004-joker-6-set-1-self-setting-wrench-set-6-pieces",
    model: "020111",
    kind: "Self-setting set, 6 pc",
    what: "Six self-setting wrenches covering 7-32 mm or 1/4\"-1 1/4\"; ratcheting action with a 30° return angle",
  },
};

const isAdjustable = (d: Deal) =>
  Boolean(INFO[d.slug]) || (/adjustable wrench/i.test(d.title) && /milwaukee/i.test(d.brand));

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function AdjustableWrenches() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isAdjustable).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const find = (model: string) => tools.find((d) => INFO[d.slug]?.model === model);
  const mil = find("48-22-7400");
  const wera2 = find("343820");
  const wera6 = find("020111");
  const hazet = find("762/3");
  const r2 = (n: number) => Math.round(n * 100) / 100;
  const snapWide = TRUCK[0];
  const snapFlank = TRUCK[1];
  const macPliers = TRUCK[2];
  const matco = TRUCK[4];

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">How much should a mechanic spend on adjustable wrenches?</h1>
        <p className="mt-3 max-w-3xl">
          Adjustable wrenches, self-setting wrenches and pliers wrenches all cover more than one fastener size, but they do it in different ways and at very different prices. Here {tools.length === 1 ? "is the 1 matching deal" : <>are the {tools.length} matching deals</>} we track right now{tools.length ? <>, prices last checked {checkedOn}</> : null}.
        </p>
      </header>

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live adjustable and self-setting wrench deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No matching wrench deals are live right now. <Link className="text-safety-400 hover:underline" href="/wrench-sets-for-mechanics">See wrench set deals</Link>.</p>}
      </section>

      <TopSignup source="seo-top-adjustable-wrenches" />

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">What you get, and what the truck brands charge</h2>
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
                  <td className="py-2 pr-3">{INFO[d.slug]?.kind ?? "Adjustable wrench"}</td>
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
          Deal prices and details come from ToolNut and KC Tool product pages, read {CHECKED}. Snap-on, Matco and Mac Tools prices were read from each maker&apos;s own site the same day. Crossed-out prices are the retailer&apos;s own compare-at prices. Prices can change, and the price on a truck can differ from the website. Some rows are single wrenches and others are sets, so they are not identical products.
        </p>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Buy a fixed wrench set first.</strong> For the fasteners you turn every day, use a combination wrench or a socket that fits. An adjustable is the one you keep handy for odd sizes, for holding one side while you turn the other, or for your road service bag. See <Link className="text-safety-400 hover:underline" href="/wrench-sets-for-mechanics">wrench sets for mechanics</Link>.</li>
          {mil && (
            <li><strong className="text-white">Low-cost way to get a pair.</strong> The Milwaukee 48-22-7400 gives you a 6&quot; and a 10&quot; adjustable wrench for {usd(mil.sale_price)} at ToolNut. By comparison, one Snap-on 10&quot; wide-mouth ADHW10A listed at {usd(snapWide.price)}, and the four-piece Matco SAJW4A was {usd(matco.price)} on {CHECKED}. If you only reach for an adjustable now and then, start with a basic pair.</li>
          )}
          <li><strong className="text-white">Check jaw capacity, not just length.</strong> Snap-on lists the 10&quot; wide-mouth ADHW10A at 1-3/4&quot; and the 10&quot; Flank Drive Plus FADH10CO at 1-1/8&quot;. The wide-mouth one listed for less ({usd(snapWide.price)} against {usd(snapFlank.price)}). Snap-on says the Flank Drive Plus jaws bite into the fastener for more turning power.</li>
          {wera6 && (
            <li><strong className="text-white">Self-setting wrenches.</strong> Wera&apos;s 6004 Joker sets itself when you put it on a hex fastener and ratchets without coming off. The six-piece set covers 7-32 mm and is {usd(wera6.sale_price)} at KC Tool{mil ? <>, {usd(r2(wera6.sale_price - mil.sale_price))} more than the Milwaukee pair</> : null}. Buy it only if that speed is worth the difference to you.</li>
          )}
          {wera2 && (
            <li><strong className="text-white">Watch the smaller Wera set&apos;s range.</strong> The two-piece Wera 343820 ({usd(wera2.sale_price)}) starts at 19 mm (3/4&quot;) and goes to 32 mm. It does not fit smaller fasteners such as 10, 13 or 15 mm.</li>
          )}
          {hazet && (
            <li><strong className="text-white">Pliers wrenches.</strong> The Hazet 762/3 set has three pliers wrenches with smooth parallel jaws for {usd(hazet.sale_price)} at KC Tool. The single Mac Tools 10&quot; P10WRCST was {usd(macPliers.price)} on {CHECKED}. For more pliers, see <Link className="text-safety-400 hover:underline" href="/knipex-vs-tool-truck-pliers">Knipex vs tool truck pliers</Link>.</li>
          )}
          <li><strong className="text-white">Using an adjustable wrench.</strong> Tighten the jaw snug on the flats and pull so the force goes onto the fixed jaw, away from the movable one. If the jaw starts to slip, stop and reset it before you round off the fastener.</li>
        </ul>
      </section>

      <section aria-labelledby="faq">
        <h2 id="faq" className="mb-2 text-2xl font-black text-white">Common questions</h2>
        <ul className="space-y-3">
          <li><strong className="text-white">What size adjustable wrench should a mechanic buy?</strong> A 6&quot; and a 10&quot; pair covers tight spots and bigger fasteners. The Milwaukee 48-22-7400 is that pair, and the Matco SAJW4A adds 8&quot; and 12&quot; wrenches to the same two sizes.</li>
          <li><strong className="text-white">How much does a Snap-on adjustable wrench cost?</strong> On {CHECKED}, Snap-on Industrial listed the 10&quot; ADHW10A wide-mouth wrench at {usd(snapWide.price)} and the 10&quot; FADH10CO Flank Drive Plus wrench at {usd(snapFlank.price)}.</li>
          <li><strong className="text-white">Do adjustable wrenches work on both metric and SAE?</strong> Yes, because the jaw opening changes instead of being fixed to one size. Snap-on lists metric and SAE scales on both 10&quot; wrenches above, and both Wera 6004 sets list metric and imperial ranges.</li>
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

      <SignupBlock source="seo-adjustable-wrenches" />
    </article>
  );
}
