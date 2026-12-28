import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/universal-joint-impact-sockets-for-mechanics";
export const metadata: Metadata = {
  title: "Universal joint impact sockets for mechanics: Hazet 1/2\" drive swivel socket set price vs Snap-on, Matco and Mac Tools",
  description:
    "What do swivel (universal joint) impact sockets cost a mechanic? The live Hazet 900SG-1316/4 metric 1/2\" drive universal joint impact socket set deal at KC Tool, next to Snap-on, Matco and Mac Tools 13, 14, 15 and 16 mm universal impact sockets and sets. Prices read from each seller's own page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 28, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; kind: string; what: string };

/** Snap-on Industrial list prices, read on CHECKED from b2b.snapon.com. */
const SNAPON: Row[] = [
  { key: "IPLM13C", url: "https://b2b.snapon.com/productDetails/IPLM13C/2", title: "Snap-on 1/2\" Drive 6-Point Metric 13 mm Flank Drive Shallow Swivel Impact Socket (IPLM13C)", where: "b2b.snapon.com", price: 82.5, kind: "single, 13 mm, shallow swivel", what: "Flank Drive; laser-welded pivot pin allows \"30° of smooth, uninterrupted action\"; in stock" },
  { key: "IPLM14C", url: "https://b2b.snapon.com/productDetails/IPLM14C/2", title: "Snap-on 1/2\" Drive 6-Point Metric 14 mm Flank Drive Shallow Swivel Impact Socket (IPLM14C)", where: "b2b.snapon.com", price: 83.25, kind: "single, 14 mm, shallow swivel", what: "Flank Drive; 30° swivel action; in stock" },
  { key: "IPLM15C", url: "https://b2b.snapon.com/productDetails/IPLM15C/2", title: "Snap-on 1/2\" Drive 6-Point Metric 15 mm Flank Drive Shallow Swivel Impact Socket (IPLM15C)", where: "b2b.snapon.com", price: 83.25, kind: "single, 15 mm, shallow swivel", what: "Flank Drive; 30° swivel action; in stock" },
  { key: "IPLM16C", url: "https://b2b.snapon.com/productDetails/IPLM16C/2", title: "Snap-on 1/2\" Drive 6-Point Metric 16 mm Flank Drive Shallow Swivel Impact Socket (IPLM16C)", where: "b2b.snapon.com", price: 93.5, kind: "single, 16 mm, shallow swivel", what: "Flank Drive; 30° swivel action; in stock" },
  { key: "307RIPLMS", url: "https://b2b.snapon.com/productDetails/307RIPLMS/2", title: "Snap-on 7 pc 1/2\" Drive 6-Point Metric Long-Reach Low-Profile Swivel Impact Socket Set, 13-19 mm (307RIPLMS)", where: "b2b.snapon.com", price: 605.0, kind: "set, 7 pc, 13-19 mm, long-reach low-profile", what: "Swivel near the drive square end \"for impact gun accessibility in tight areas, like clearing a CV cup, strut bolts, or ABS rings\"; 30° action; storage tray; backorder, estimated in stock 01/07/2027" },
];

/** Matco prices, read on CHECKED from matcotools.com. */
const MATCO: Row[] = [
  { key: "CUP13M6B", url: "https://www.matcotools.com/catalog/product/CUP13M6B/CUP13M6B--1-2-DRIVE-13MM-METRIC-6-POINT-UNIVERSAL-IMPACT-SOCKET", title: "Matco 1/2\" Drive 13 mm Metric 6 Point Universal Impact Socket (CUP13M6B)", where: "matcotools.com", price: 87.95, kind: "single, 13 mm, standard length", what: "\"True pinless design eliminates the retaining ring improving access\"; socket type: impact universal" },
  { key: "CUP14M6B", url: "https://www.matcotools.com/catalog/product/CUP14M6B/CUP14M6B--1-2-DRIVE-14MM-METRIC-6-POINT-UNIVERSAL-IMPACT-SOCKET", title: "Matco 1/2\" Drive 14 mm Metric 6 Point Universal Impact Socket (CUP14M6B)", where: "matcotools.com", price: 87.95, kind: "single, 14 mm, standard length", what: "True pinless design; socket type: impact universal" },
  { key: "CUP15M6B", url: "https://www.matcotools.com/catalog/product/CUP15M6B/CUP15M6B--1-2-DRIVE-15MM-METRIC-6-POINT-UNIVERSAL-IMPACT-SOCKET", title: "Matco 1/2\" Drive 15 mm Metric 6 Point Universal Impact Socket (CUP15M6B)", where: "matcotools.com", price: 80.95, kind: "single, 15 mm, standard length", what: "True pinless design; socket type: impact universal" },
  { key: "CUP16M6C", url: "https://www.matcotools.com/catalog/product/CUP16M6C/CUP16M6C--1-2-DRIVE-16MM-METRIC-6-POINT-UNIVERSAL-IMPACT-SOCKET", title: "Matco 1/2\" Drive 16 mm Metric 6 Point Universal Impact Socket (CUP16M6C)", where: "matcotools.com", price: 76.95, kind: "single, 16 mm, standard length", what: "True pinless design; socket type: impact universal" },
  { key: "SCUPM136V", url: "https://www.matcotools.com/catalog/product/SCUPM136V/SCUPM136V--13-PIECE-1-2-DRIVE-METRIC-6-POINT", title: "Matco 13 pc 1/2\" Drive Metric 6 Point ADV Universal Impact Socket Set, 12-24 mm (SCUPM136V)", where: "matcotools.com", price: 479.95, kind: "set, 13 pc, 12-24 mm", what: "Opti-Torque system; blow-molded case" },
];

/** Mac Tools prices, read on CHECKED from mactools.com. */
const MAC: Row[] = [
  { key: "VUP613MMR", url: "https://www.mactools.com/products/vup613mmr", title: "Mac Tools 1/2\" Drive Universal Impact Socket, 13 mm (VUP613MMR)", where: "mactools.com", price: 75.49, kind: "single, 13 mm", what: "\"Universal design provides a 30° working angle\"; Mac-Drive; made in the U.S.A.; Limited Lifetime Warranty. The page title does not say the point count" },
  { key: "VUP614MMR", url: "https://www.mactools.com/products/vup614mmr", title: "Mac Tools 1/2\" Drive Universal Impact Socket, 14 mm (VUP614MMR)", where: "mactools.com", price: 75.49, kind: "single, 14 mm", what: "30° working angle; Mac-Drive; made in the U.S.A.; Limited Lifetime Warranty" },
  { key: "VUP615MMR", url: "https://www.mactools.com/products/vup615mmr", title: "Mac Tools 1/2\" Drive Universal Impact Socket, 15 mm (VUP615MMR)", where: "mactools.com", price: 78.49, kind: "single, 15 mm", what: "30° working angle; Mac-Drive; made in the U.S.A.; Limited Lifetime Warranty" },
  { key: "VUP616MMR", url: "https://www.mactools.com/products/vup616mmr", title: "Mac Tools 1/2\" Drive Universal Impact Socket, 16 mm (VUP616MMR)", where: "mactools.com", price: 79.49, kind: "single, 16 mm", what: "30° working angle; Mac-Drive; made in the U.S.A.; Limited Lifetime Warranty" },
  { key: "SVUPM96TR", url: "https://www.mactools.com/products/svupm96tr", title: "Mac Tools 9 pc 1/2\" Drive Metric Impact Universal Socket Set, 6-PT, 13-24 mm (SVUPM96TR)", where: "mactools.com", price: 614.49, kind: "set, 9 pc, 13-24 mm", what: "30° working angle; metal socket tray; made in the U.S.A." },
  { key: "SVUPDM76PTR", url: "https://www.mactools.com/products/svupdm76ptr", title: "Mac Tools 7 pc 1/2\" Drive Metric Deep Impact Universal Socket Set, 6-PT, 13-19 mm (SVUPDM76PTR)", where: "mactools.com", price: 517.99, kind: "set, 7 pc deep, 13-19 mm", what: "Deep universal sockets; plastic socket tray" },
];

const isUJ = (d: Deal) => /universal joint|swivel/i.test(d.title) && /socket/i.test(d.title);
const isHazet = (d: Deal) => /hazet/i.test(d.brand) && /900SG-1316/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function UniversalJointSockets() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isUJ).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const hz = tools.find(isHazet);
  const all = [...SNAPON, ...MATCO, ...MAC];
  const t = (k: string) => all.find((r) => r.key === k)!;
  const r2 = (n: number) => Math.round(n * 100) / 100;
  const sum = (keys: string[]) => r2(keys.reduce((s, k) => s + t(k).price, 0));
  const snap4 = sum(["IPLM13C", "IPLM14C", "IPLM15C", "IPLM16C"]);
  const matco4 = sum(["CUP13M6B", "CUP14M6B", "CUP15M6B", "CUP16M6C"]);
  const mac4 = sum(["VUP613MMR", "VUP614MMR", "VUP615MMR", "VUP616MMR"]);
  const gap = (truck: number, online: number, name: string) =>
    truck > online ? <>{usd(r2(truck - online))} more than {name}</> : truck < online ? <>{usd(r2(online - truck))} less than {name}</> : <>the same as {name}</>;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Universal joint impact sockets for mechanics: what swivel impact sockets cost online vs on the truck</h1>
        <p className="mt-3 max-w-3xl">
          Universal joint impact sockets (also called swivel impact sockets) let an impact wrench reach a fastener at an angle, like strut bolts, CV and axle hardware, or brake and chassis bolts in tight spots. New on the site today is the Hazet 900SG-1316/4 metric universal joint 1/2" impact socket set, 4 pieces (13, 14, 15 and 16 mm). Below {tools.length === 1 ? "is the 1 universal joint socket deal" : <>are the {tools.length} universal joint socket deals</>} we track right now{tools.length ? <>, prices last checked {checkedOn} on the seller&apos;s own page</> : null}, next to Snap-on, Matco and Mac Tools universal (swivel) impact sockets in the same sizes, all read on {CHECKED}.
        </p>
      </header>

      <TopSignup source="seo-top-universal-joint-sockets" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live universal joint socket deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No universal joint socket deals are live right now. <Link className="text-safety-400 hover:underline" href="/impact-socket-sets-for-mechanics">See impact socket set deals</Link>.</p>}
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Universal joint impact socket prices vs the truck brands, today</h2>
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
                  <td className="py-2 pr-3">{isHazet(d) ? "set, 4 pc, 13-16 mm, 6-point" : "Universal joint socket"}</td>
                  <td className="py-2 pr-3">{isHazet(d) ? "KC Tool lists: swivelling design \"ideal for chassis and brake repairs in the commercial vehicle sector where space is limited\"; 6-point; 25° angular movement; borehole for locking pin or safety spring and groove for an o-ring; HAZET Safety-Insert-System foam tray; made in Germany. KC Tool says \"We don't normally stock this product\" with a shipment ETA of Friday, Jan 22" : "See the seller page for details"}</td>
                  <td className="py-2 font-mono font-semibold text-safety-400">{usd(d.sale_price)}{d.list_price > d.sale_price ? <span className="ml-1 text-xs font-normal text-steel-400 line-through">{usd(d.list_price)}</span> : null}</td>
                </tr>
              ))}
              {all.sort((a, b) => a.price - b.price).map((m) => (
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
          Live deals come from our deals database. Snap-on prices are Snap-on Industrial list prices from b2b.snapon.com, Matco prices are from matcotools.com and Mac Tools prices are from mactools.com, all read {CHECKED}. Prices can change, and the price on a truck can differ from the website. Sockets differ in length, angle and design, so compare what you need, not just the price.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {hz && (
            <li><strong className="text-white">Same four sizes, bought one at a time.</strong> KC Tool lists the Hazet 900SG-1316/4 set (13, 14, 15 and 16 mm) at {usd(hz.sale_price)}{hz.list_price > hz.sale_price ? <> (their compare-at is {usd(hz.list_price)})</> : null}. Buying the same four sizes as single sockets: Snap-on IPLM13C, IPLM14C, IPLM15C and IPLM16C add up to {usd(snap4)} ({gap(snap4, hz.sale_price, "the Hazet set")}); Matco CUP13M6B, CUP14M6B, CUP15M6B and CUP16M6C add up to {usd(matco4)} ({gap(matco4, hz.sale_price, "the Hazet set")}); Mac Tools VUP613MMR, VUP614MMR, VUP615MMR and VUP616MMR add up to {usd(mac4)} ({gap(mac4, hz.sale_price, "the Hazet set")}). The Hazet set comes in a foam tray. The singles are not identical to the Hazet sockets: KC Tool lists 25° of angular movement for the Hazet set, while Snap-on and Mac Tools list 30°.</li>
          )}
          {hz && (
            <li><strong className="text-white">Bigger truck-brand sets.</strong> The truck sites also sell larger sets that include these sizes: Matco 13 pc 1/2" drive metric 6 point ADV universal impact socket set (SCUPM136V, 12-24 mm) at {usd(t("SCUPM136V").price)}; Mac Tools 9 pc metric impact universal socket set (SVUPM96TR, 13-24 mm) at {usd(t("SVUPM96TR").price)} and 7 pc metric deep impact universal socket set (SVUPDM76PTR, 13-19 mm) at {usd(t("SVUPDM76PTR").price)}; Snap-on 7 pc metric long-reach low-profile swivel impact socket set (307RIPLMS, 13-19 mm) at {usd(t("307RIPLMS").price)} list. Those sets cover more sizes than the 4-piece Hazet set, so they are not a like-for-like comparison.</li>
          )}
          <li><strong className="text-white">Availability.</strong> KC Tool says it doesn&apos;t normally stock the Hazet set and gives a shipment ETA of Friday, Jan 22. Snap-on Industrial showed the four single swivel sockets in stock and the 307RIPLMS set on backorder, estimated in stock 01/07/2027.</li>
          <li><strong className="text-white">Warranty as each page states it.</strong> KC Tool says HAZET products are warranted to be free from defects in materials and workmanship, and that KC Tool will repair or replace them with proof of purchase. The Mac Tools single socket pages say Limited Lifetime Warranty. The Snap-on and Matco pages we read did not state a warranty in the text we captured.</li>
        </ul>
      </section>

      <section aria-labelledby="faq">
        <h2 id="faq" className="mb-2 text-2xl font-black text-white">Common questions</h2>
        <ul className="space-y-3">
          <li><strong className="text-white">What is a universal joint impact socket?</strong> It is an impact socket with a swivel joint built in, so the socket can sit at an angle to the impact wrench. Snap-on and Mac Tools call theirs swivel or universal sockets and list a 30° working angle; KC Tool lists 25° of angular movement for the Hazet set.</li>
          <li><strong className="text-white">What sizes are in the Hazet 900SG-1316/4?</strong> KC Tool lists four sizes: 13, 14, 15 and 16 mm, 1/2" drive, 6-point, in a foam tray.</li>
          <li><strong className="text-white">Is it cheaper to buy the set or single sockets?</strong> On {CHECKED}, the four matching single sockets added up to {usd(snap4)} at Snap-on Industrial list, {usd(matco4)} at Matco and {usd(mac4)} at Mac Tools{hz ? <>, while the 4-piece Hazet set at KC Tool was {usd(hz.sale_price)}</> : null}. Truck prices can differ from the website.</li>
          <li><strong className="text-white">Is the Hazet set in stock?</strong> KC Tool&apos;s page said on {CHECKED}: &quot;We don&apos;t normally stock this product&quot;, with a shipment ETA of Friday, Jan 22. Check the seller page before you order.</li>
        </ul>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online deals: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Seller details read {CHECKED} from the <a className="text-safety-400 hover:underline" href="https://www.kctool.com/products/hazet-900sg-1316-4-metric-universal-joint-1-2-impact-socket-set-4-pieces" rel="nofollow noopener" target="_blank">KC Tool Hazet 900SG-1316/4 page</a>.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {all.map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Prices can change; the price on a truck can differ from the website.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-universal-joint-sockets" />
    </article>
  );
}
