import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/milwaukee-packout-socket-sets-for-mechanics";
export const metadata: Metadata = {
  title: "Which Milwaukee PACKOUT socket set for mechanics? Impact vs hand socket set prices",
  description:
    "Compare live Milwaukee PACKOUT socket set deals: SHOCKWAVE impact sockets and metric and SAE 3/8\" ratchet sets, next to Snap-on, Matco and Mac Tools 3/8\" metric impact socket sets. Prices read from each seller's own page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const CHECKED = "December 29, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; kind: string; what: string };

const TRUCK: Row[] = [
  { key: "SXPM156BRPT", url: "https://www.mactools.com/products/sxpm156brpt", title: "Mac Tools 15 pc 3/8\" Drive Metric Impact Socket Set, 6-PT (SXPM156BRPT)", where: "mactools.com", price: 177.99, kind: "3/8\", 15 pc impact, 10-24 mm", what: "Chrome-moly steel; the listing does not call this set deep" },
  { key: "SBPM266V", url: "https://www.matcotools.com/catalog/product/SBPM266V/SBPM266V--26-PIECE-3-8-DRIVE-METRIC-6-POINT-STANDARD-AND-DEEP-ADV-IMPACT-SOCKET-SET", title: "Matco 26 pc 3/8\" Drive Metric 6 Point Standard and Deep ADV Impact Socket Set (SBPM266V)", where: "matcotools.com", price: 194.95, kind: "3/8\", 26 pc impact, 7-19 mm", what: "Standard 7-19 mm and deep 7-19 mm; blow-molded case" },
  { key: "SBDPMA10R", url: "https://www.matcotools.com/catalog/product/sbdpma10r/10-piece-3-8-drive-metric-deep-pro-non-slip-impact-socket-set", title: "Matco 10 pc 3/8\" Drive Metric Deep Pro Non-Slip Impact Socket Set (SBDPMA10R)", where: "matcotools.com", price: 254.95, kind: "3/8\", 10 pc deep impact, 10-19 mm", what: "Laser and impression stamped size markings" },
  { key: "SXDPM156BRPT", url: "https://www.mactools.com/products/sxdpm156brpt", title: "Mac Tools 15 pc 3/8\" Drive Metric Deep Impact Socket Set, 6-PT (SXDPM156BRPT)", where: "mactools.com", price: 314.99, kind: "3/8\", 15 pc deep impact, 10-24 mm", what: "Chrome-moly steel" },
  { key: "SXIPM176TR", url: "https://www.mactools.com/products/sxipm176tr", title: "Mac Tools 17 pc 3/8\" Drive Metric Intermediate Impact Socket Set, 6-PT (SXIPM176TR)", where: "mactools.com", price: 314.99, kind: "3/8\", 17 pc intermediate impact, 8-24 mm", what: "Mac-Drive; forged alloy steel; black oxide finish" },
  { key: "214SIMFMYA", url: "https://b2b.snapon.com/productDetails/214SIMFMYA/2", title: "Snap-on 14 pc 3/8\" Drive 6-Point Metric Flank Drive Deep Impact Socket Set (214SIMFMYA)", where: "b2b.snapon.com (list price)", price: 420, kind: "3/8\", 14 pc deep impact", what: "8-19, 21 and 24 mm in a storage tray; in stock when checked" },
];

type Info = { url: string; model: string; kind: string; what: string };
const INFO: Record<string, Info> = {
  "milwaukee-32-piece-3-8-in-metric-ratchet-and-socket-packout-set-48-22-9482": {
    url: "https://www.toolnut.com/products/milwaukee-48-22-9482-32-piece-3-8-metric-ratchet-and-socket-packout-set",
    model: "48-22-9482",
    kind: "3/8\" metric hand set, 32 pc",
    what: "Standard and deep metric sockets, 6-19 mm; 90-tooth ratchet with 4° arc swing; extensions; low-profile PACKOUT organizer listed as IP65",
  },
  "milwaukee-3-8-in-28-piece-sae-ratchet-and-socket-packout-set-48-22-9481": {
    url: "https://www.toolnut.com/products/milwaukee-48-22-9481-3-8-28-piece-sae-ratchet-and-socket-packout-set",
    model: "48-22-9481",
    kind: "3/8\" SAE hand set, 28 pc",
    what: "Standard and deep SAE sockets; 90-tooth ratchet with 4° arc swing; 3\" and 6\" extensions; low-profile PACKOUT organizer listed as IP65",
  },
  "milwaukee-shockwave-impact-duty-socket-3-8-in-drive-19-piece-metric-packout-se": {
    url: "https://www.toolnut.com/products/milwaukee-49-66-6801-shockwave-impact-duty-socket-3-8-in-19-piece-metric-packout-set",
    model: "49-66-6801",
    kind: "3/8\" metric deep impact set, 19 pc",
    what: "19 deep 6-point sockets, 6-24 mm; stamped and ink-filled size markings; removable tray and low-profile PACKOUT organizer with clear top",
  },
  "milwaukee-shockwave-impact-duty-socket-1-2-in-drive-31-piece-packout-set-49-66-6": {
    url: "https://www.toolnut.com/products/milwaukee-49-66-6806-shockwave-impact-duty-socket-1-2-in-31-piece-packout-set",
    model: "49-66-6806",
    kind: "1/2\" SAE and metric deep impact set, 31 pc",
    what: "SAE and metric deep 6-point impact sockets plus a 3\" extension; PACKOUT organizer with clear top and removable tray",
  },
};

const isPackoutSockets = (d: Deal) =>
  /milwaukee/i.test(d.brand) && /packout/i.test(d.title) && /socket/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function MilwaukeePackoutSocketSets() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isPackoutSockets).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const find = (model: string) => tools.find((d) => INFO[d.slug]?.model === model);
  const impact = find("49-66-6801");
  const metricHand = find("48-22-9482");
  const deepMac = TRUCK.find((r) => r.key === "SXDPM156BRPT")!;
  const deepSnap = TRUCK.find((r) => r.key === "214SIMFMYA")!;
  const r2 = (n: number) => Math.round(n * 100) / 100;
  const gap = (truck: number, online: number) =>
    truck > online ? <>{usd(r2(truck - online))} more</> : truck < online ? <>{usd(r2(online - truck))} less</> : <>the same price</>;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Which Milwaukee PACKOUT socket set should a mechanic buy?</h1>
        <p className="mt-3 max-w-3xl">
          The 3/8" sets do different jobs. One is a set of deep metric impact sockets, and the other two are hand ratchet sets in metric or SAE. Here {tools.length === 1 ? "is the 1 Milwaukee PACKOUT socket set deal" : <>are the {tools.length} Milwaukee PACKOUT socket set deals</>} we track right now{tools.length ? <>, prices last checked {checkedOn}</> : null}.
        </p>
      </header>

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live Milwaukee PACKOUT socket set deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No Milwaukee PACKOUT socket set deals are live right now. <Link className="text-safety-400 hover:underline" href="/impact-socket-sets-for-mechanics">See impact socket set deals</Link>.</p>}
      </section>

      <TopSignup source="seo-top-milwaukee-packout-sockets" />

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">What comes in each set, and what the truck brands charge</h2>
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
                  <td className="py-2 pr-3">{INFO[d.slug]?.kind ?? "Socket set"}</td>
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
          Milwaukee details come from ToolNut&apos;s product pages, read {CHECKED}. Snap-on, Matco and Mac Tools prices were read from each maker&apos;s own site the same day. Crossed-out prices are the retailer&apos;s own compare-at prices. Prices can change, and the price on a truck can differ from the website. The sets cover different sizes and socket lengths, so they are not identical sets.
        </p>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">If this is your only socket set, get a hand set.</strong> The 48-22-9482 metric set and the 48-22-9481 SAE set each include a 90-tooth ratchet, extensions, and both standard and deep sockets. ToolNut lists chrome vanadium steel for both.</li>
          <li><strong className="text-white">Use impact-rated sockets on an impact wrench.</strong> The SHOCKWAVE 49-66-6801 is 19 deep metric impact sockets from 6 to 24 mm. ToolNut says it is made for impact wrenches, impact drivers and ratchets. It makes the most sense as an addition to a hand set you already have.</li>
          <li><strong className="text-white">Metric or SAE.</strong> Look at what you work on. The two hand sets are separate metric and SAE sets. If you need both systems in one box, see our <Link className="text-safety-400 hover:underline" href="/ratchet-sets-for-mechanics">ratchet set deals</Link>.</li>
          <li><strong className="text-white">The bigger 1/2" set.</strong> The 49-66-6806 puts SAE and metric deep 1/2" impact sockets and a 3" extension in one organizer. Check that it matches the drive size of your impact wrench before you buy.</li>
          <li><strong className="text-white">The case.</strong> Each set comes in a PACKOUT-compatible organizer. That is handy if you already carry PACKOUT, but on its own it is not a reason to buy the wrong sockets. See <Link className="text-safety-400 hover:underline" href="/tool-carts-and-storage-for-mechanics">tool carts and storage</Link> for the storage boxes themselves.</li>
          {impact && (
            <li><strong className="text-white">Against truck-brand deep sets.</strong> The Milwaukee 49-66-6801 at ToolNut is {usd(impact.sale_price)}. The Mac Tools SXDPM156BRPT deep set (10-24 mm, 15 pc) was {usd(deepMac.price)} ({gap(deepMac.price, impact.sale_price)}), and the Snap-on 214SIMFMYA deep set (8-19, 21 and 24 mm, 14 pc) listed at {usd(deepSnap.price)} ({gap(deepSnap.price, impact.sale_price)}) on {CHECKED}.</li>
          )}
          <li><strong className="text-white">Warranty as ToolNut states it.</strong> For both SHOCKWAVE sets, ToolNut says Milwaukee&apos;s Lifetime Guarantee covers the impact sockets and extensions only. For both hand sets, ToolNut lists a Lifetime Guarantee on the mechanics hand tool set and a limited lifetime warranty on the PACKOUT organizer.</li>
        </ul>
      </section>

      <section aria-labelledby="faq">
        <h2 id="faq" className="mb-2 text-2xl font-black text-white">Common questions</h2>
        <ul className="space-y-3">
          <li><strong className="text-white">What sizes are in the Milwaukee 49-66-6801?</strong> ToolNut lists 19 deep 3/8" drive metric impact sockets, from 6 mm through 24 mm.</li>
          <li><strong className="text-white">Milwaukee 49-66-6801 or 48-22-9482?</strong> The 49-66-6801 has 19 deep metric impact sockets (6-24 mm). The 48-22-9482 is a 32-piece hand set with a ratchet, extensions, and standard and deep metric sockets from 6 to 19 mm{impact && metricHand ? <>. Current prices: {usd(impact.sale_price)} for the impact set and {usd(metricHand.sale_price)} for the hand set</> : null}.</li>
          <li><strong className="text-white">Can you take the sockets out of the PACKOUT organizer?</strong> ToolNut says the trays in the two SHOCKWAVE sets are removable, so you can move them to a tool chest.</li>
        </ul>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Milwaukee details read {CHECKED} from ToolNut: {Object.values(INFO).map((m, i) => (<span key={m.model}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.model}</a></span>))}.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {TRUCK.map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>See also <Link className="text-safety-400 hover:underline" href="/impact-socket-sets-for-mechanics">impact socket sets for mechanics</Link> and <Link className="text-safety-400 hover:underline" href="/universal-joint-impact-sockets-for-mechanics">universal joint impact sockets</Link>.</li>
          <li>Prices can change; the price on a truck can differ from the website.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-milwaukee-packout-sockets" />
    </article>
  );
}
