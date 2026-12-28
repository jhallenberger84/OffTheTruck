import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/hex-keys-for-mechanics";
export const metadata: Metadata = {
  title: "Hex keys for mechanics: Milwaukee folding hex key set price vs Matco and Mac Tools fold-up sets",
  description:
    "What does a folding hex key (Allen key) set cost? The live Milwaukee 17-key folding hex key sets (SAE/metric) deal at ToolNut and the Tekton ball end hex key set at Tekton Outlet, next to Matco folding hex key sets and Mac Tools fold-up hex keys. Prices read from each seller's own page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 26, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; kind: string; what: string };

/** Matco hex key sets, read on CHECKED from matcotools.com. */
const MATCO: Row[] = [
  { key: "SHKF9R", url: "https://www.matcotools.com/catalog/product/SHKF9R/ergonomic-folding-hex-key-set-9-piece-sae-set-050-3-16", title: "Matco Ergonomic Folding Hex Key Set, 9 pc SAE, .050\"-3/16\" (SHKF9R)", where: "matcotools.com", price: 15.95, kind: "folding, SAE, 9 pc", what: "Sizes .050\" to 3/16\"; hard plastic shell with soft over-mold grip; heat treated, bright zinc finish; fold a key to a right angle for leverage or straight out to use like a screwdriver; length 3-7/8\"" },
  { key: "SHKF9", url: "https://www.matcotools.com/catalog/product/SHKF9/9-piece-5-64-1-4-folding-hex-key-set", title: "Matco 9 pc 5/64\"-1/4\" Folding Hex Key Set (SHKF9)", where: "matcotools.com", price: 16.95, kind: "folding, SAE, 9 pc", what: "Sizes 5/64\" to 1/4\"; proprietary alloy steel, heat treated, black finish; \"Made in the USA\"; length 4-3/8\"" },
  { key: "SHKFM7", url: "https://www.matcotools.com/catalog/product/SHKFM7/7-piece-1-5-6mm-folding-hex-key-set", title: "Matco 7 pc 1.5-6 mm Folding Hex Key Set (SHKFM7)", where: "matcotools.com", price: 13.95, kind: "folding, metric, 7 pc", what: "Sizes 1.5 to 6 mm; proprietary alloy steel, heat treated, black finish; \"Made in the USA\"; length 3-2/3\"" },
  { key: "SHKFM6", url: "https://www.matcotools.com/catalog/product/SHKFM6/6-piece-3-10mm-folding-hex-key-set", title: "Matco 6 pc 3-10 mm Folding Hex Key Set (SHKFM6)", where: "matcotools.com", price: 21.95, kind: "folding, metric, 6 pc", what: "Sizes 3 to 10 mm; durable steel handle; fold out to screwdriver position or use at a right angle; \"Made in USA\"; length 5-3/8\"" },
  { key: "SHKB13", url: "https://www.matcotools.com/catalog/product/SHKB13/13-piece-050-3-8-ball-hex-key-set", title: "Matco 13 pc .050-3/8\" Ball Hex Key Set (SHKB13)", where: "matcotools.com", price: 50.95, kind: "ball end L-keys, SAE, 13 pc (not folding)", what: "Sizes .050 to 3/8\"; turns socket head fasteners at up to a 30 degree angle; \"Made in USA\"" },
  { key: "SHKBM9", url: "https://www.matcotools.com/catalog/product/SHKBM9/9-piece-1-5-10mm-ball-hex-key-set", title: "Matco 9 pc 1.5-10 mm Ball Hex Key Set (SHKBM9)", where: "matcotools.com", price: 39.95, kind: "ball end L-keys, metric, 9 pc (not folding)", what: "Sizes 1.5 to 10 mm; turns socket head fasteners at up to a 30 degree angle; \"Made in USA\"" },
  { key: "SHK12", url: "https://www.matcotools.com/catalog/product/SHK12/12-piece-ergonomic-folding-hex-key-set-assortment", title: "Matco 12 pc Ergonomic Folding Hex Key Set Assortment (SHK12)", where: "matcotools.com", price: 259.95, kind: "assortment of 12 folding sets (not one set)", what: "\"Assortment includes two each of folding hex key sets SHKF6MB, SHKF6R, SHKF6TG, SHKF7MB, SHKF8TG and SHKF9R\"; weight 7.25 lb" },
];

/** Mac Tools fold-up hex keys and sets, read on CHECKED from mactools.com. Mac's pages do not list a piece count. */
const MAC: Row[] = [
  { key: "SHK9", url: "https://www.mactools.com/products/shk9", title: "Mac Tools Fold-Up Hex Key (SHK9)", where: "mactools.com", price: 17.99, kind: "fold-up, SAE", what: "Includes 0.050\" to 3/16\"; composite handle, ergonomic grip; 8650 chrome nickel alloy steel; Limited Lifetime Warranty" },
  { key: "SHKM7", url: "https://www.mactools.com/products/shkm7", title: "Mac Tools Fold-Up Hex Key (SHKM7)", where: "mactools.com", price: 17.99, kind: "fold-up, metric", what: "Includes 1.5 mm to 6 mm; composite handle, ergonomic grip; 8650 chrome nickel alloy steel; Limited Lifetime Warranty" },
  { key: "SHK5", url: "https://www.mactools.com/products/shk5", title: "Mac Tools Fold-Up Hex Key (SHK5)", where: "mactools.com", price: 29.99, kind: "fold-up, SAE", what: "Includes 3/16\" to 3/8\"; composite handle, ergonomic grip; 8650 chrome nickel alloy steel; Limited Lifetime Warranty" },
  { key: "SHKM6", url: "https://www.mactools.com/products/shkm6", title: "Mac Tools Fold-Up Hex Key (SHKM6)", where: "mactools.com", price: 29.99, kind: "fold-up, metric", what: "Includes 3 mm to 10 mm; composite handle, ergonomic grip; 8650 chrome nickel alloy steel; Limited Lifetime Warranty" },
  { key: "SHKSMF34", url: "https://www.mactools.com/products/shksmf34", title: "Mac Tools 34 pc SAE/Metric Hex L-Key and Folding Key Set (SHKSMF34)", where: "mactools.com", price: 96.99, kind: "L-keys and folding keys, SAE and metric, 34 pc", what: "Includes 0.05\", 1/16\" to 3/8\", 1.5 mm to 10 mm; composite handle; 8650 chrome nickel alloy steel" },
];

const isHexKey = (d: Deal) => /hex key/i.test(d.title) && !/socket|bit/i.test(d.title);
const isMilw = (d: Deal) => /milwaukee/i.test(d.brand) && /folding hex key/i.test(d.title);
const isTekton = (d: Deal) => /tekton/i.test(d.brand) && /hex key/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function HexKeys() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isHexKey).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const milw = tools.find(isMilw);
  const tekton = tools.find(isTekton);
  const t = (k: string) => [...MATCO, ...MAC].find((r) => r.key === k)!;
  const r2 = (n: number) => Math.round(n * 100) / 100;
  const matcoPair = r2(t("SHKF9").price + t("SHKFM7").price);
  const macPair = r2(t("SHK9").price + t("SHKM7").price);
  const gap = (truck: number, online: number, name: string) =>
    truck > online ? <>{usd(r2(truck - online))} more than {name}</> : truck < online ? <>{usd(r2(online - truck))} less than {name}</> : <>the same as {name}</>;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Hex keys for mechanics: what a folding hex key set costs online vs on the truck</h1>
        <p className="mt-3 max-w-3xl">
          Folding hex keys (Allen keys) ride in a pocket or pouch and keep every size together. New on the site today is the Milwaukee 17-key folding hex key sets, SAE and metric (48-22-2183), which ToolNut lists as two folding sets in one package. Below {tools.length === 1 ? "is the 1 hex key deal" : <>are the {tools.length} hex key deals</>} we track right now{tools.length ? <>, prices last checked {checkedOn} on the seller&apos;s own page</> : null}, next to Matco folding and ball hex key sets and Mac Tools fold-up hex keys, all read on {CHECKED}.
        </p>
      </header>

      <TopSignup source="seo-top-hex-keys" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live hex key deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No hex key deals are live right now. <Link className="text-safety-400 hover:underline" href="/wrench-sets-for-mechanics">See wrench deals</Link>.</p>}
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Hex key prices vs the truck brands, today</h2>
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
                  <td className="py-2 pr-3">{isMilw(d) ? "folding, SAE and metric, 17 keys in 2 sets" : isTekton(d) ? "ball end L-keys with holder, SAE, 13 pc (not folding)" : "Hex keys"}</td>
                  <td className="py-2 pr-3">{isMilw(d) ? "ToolNut lists: 9 SAE keys 5/64\" to 1/4\" and 8 metric keys 1.5 to 8 mm; keys rotate up to 270 degrees; full metal body, heat-treated alloy steel keys, black oxide finish; box has 1 SAE and 1 metric folding set; Limited Lifetime warranty. Page showed in stock" : isTekton(d) ? "Tekton Outlet lists: ball end hex L-key set with holder, 13 pc, 0.050 to 3/8 in., chrome finish; \"Discontinued: We released a new line of hex keys with a durable manganese phosphate finish in 2023. This version is old.\"; No-Time-Limits Warranty" : "See the seller page for details"}</td>
                  <td className="py-2 font-mono font-semibold text-safety-400">{usd(d.sale_price)}</td>
                </tr>
              ))}
              {[...MATCO, ...MAC].sort((a, b) => a.price - b.price).map((m) => (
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
          Live deals come from our deals database. Matco prices are from matcotools.com and Mac Tools prices are from mactools.com, all read {CHECKED}; they can change, and the price on a truck can differ from the website. Sets differ in size range and piece count, so compare the sizes you use, not just the price.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {milw && (
            <li><strong className="text-white">SAE plus metric folding sets.</strong> ToolNut lists the Milwaukee 17-key folding hex key sets, SAE and metric, at {usd(milw.sale_price)}{milw.list_price ? <> (their compare-at is {usd(milw.list_price)})</> : null}, with one SAE set (5/64" to 1/4") and one metric set (1.5 to 8 mm). On the truck sites, the folding sets we found are sold one at a time. A Matco SAE folding set (SHKF9, 5/64" to 1/4", {usd(t("SHKF9").price)}) plus a Matco metric folding set (SHKFM7, 1.5 to 6 mm, {usd(t("SHKFM7").price)}) comes to {usd(matcoPair)}, {gap(matcoPair, milw.sale_price, "the Milwaukee set at ToolNut")}. A Mac Tools SAE fold-up (SHK9, 0.050" to 3/16", {usd(t("SHK9").price)}) plus a Mac metric fold-up (SHKM7, 1.5 to 6 mm, {usd(t("SHKM7").price)}) comes to {usd(macPair)}, {gap(macPair, milw.sale_price, "the Milwaukee set at ToolNut")}. Neither truck-brand metric set lists 8 mm, which the Milwaukee metric set includes.</li>
          )}
          <li><strong className="text-white">Single folding sets on the truck sites.</strong> Matco lists SAE folding sets at {usd(t("SHKF9R").price)} (SHKF9R, .050" to 3/16") and {usd(t("SHKF9").price)} (SHKF9, 5/64" to 1/4"), and metric folding sets at {usd(t("SHKFM7").price)} (SHKFM7, 1.5 to 6 mm) and {usd(t("SHKFM6").price)} (SHKFM6, 3 to 10 mm). Mac Tools lists fold-up hex keys at {usd(t("SHK9").price)} (SHK9, SAE; SHKM7, metric) and {usd(t("SHK5").price)} (SHK5, 3/16" to 3/8"; SHKM6, 3 to 10 mm). One of these can cost less than the Milwaukee two-set package, but it covers one measurement system.</li>
          <li><strong className="text-white">Larger truck-brand sets.</strong> The Mac Tools 34 pc SAE/metric hex L-key and folding key set (SHKSMF34) is {usd(t("SHKSMF34").price)}; it mixes L-keys and folding keys and runs up to 3/8" and 10 mm. The Matco 12 pc ergonomic folding hex key set assortment (SHK12) is {usd(t("SHK12").price)}, and Matco describes it as an assortment of folding sets, two each of six models, not a single pocket set.</li>
          {tekton && (
            <li><strong className="text-white">Ball end L-keys.</strong> Tekton Outlet lists the Tekton ball end hex key set with holder, 13 pc, 0.050 to 3/8 in., at {usd(tekton.sale_price)}{tekton.list_price ? <> (original price {usd(tekton.list_price)})</> : null}. It is an Outlet item that Tekton says is discontinued, replaced by a new line with a manganese phosphate finish in 2023. The Matco 13 pc .050-3/8" ball hex key set (SHKB13) is {usd(t("SHKB13").price)}, {gap(t("SHKB13").price, tekton.sale_price, "the Tekton set at Tekton Outlet")}. These are L-keys, not folding sets.</li>
          )}
          <li><strong className="text-white">Snap-on.</strong> We tried to read Snap-on folding hex key set pages on b2b.snapon.com on {CHECKED}, but the product details did not load for us, so we don&apos;t list a Snap-on price here.</li>
          <li><strong className="text-white">Warranty as each page states it.</strong> ToolNut lists the Milwaukee set with a Limited Lifetime warranty. The Mac Tools fold-up hex key pages say Limited Lifetime Warranty. Tekton says Outlet tools keep the No-Time-Limits Warranty, except for blemishes or irregularities that put the item on Outlet. The Matco pages point to your Matco distributor for warranty information.</li>
        </ul>
      </section>

      <section aria-labelledby="faq">
        <h2 id="faq" className="mb-2 text-2xl font-black text-white">Common questions</h2>
        <ul className="space-y-3">
          <li><strong className="text-white">Does the Milwaukee 48-22-2183 include SAE and metric?</strong> Yes. ToolNut says it includes 9 SAE keys (5/64" to 1/4") and 8 metric keys (1.5 to 8 mm), as one SAE folding set and one metric folding set.</li>
          <li><strong className="text-white">Are folding hex keys better than L-keys?</strong> They do different jobs. ToolNut notes that if you mostly work at a bench and need maximum reach on every fastener, individual long-arm keys may still have the edge, while a folding set is built for carry and speed. Ball end L-keys, like the Tekton and Matco ball hex sets above, turn fasteners at an angle.</li>
          <li><strong className="text-white">Is the truck always more expensive?</strong> Not for a single set. Some single Matco and Mac folding sets read lower than the Milwaukee two-set package. For one SAE set plus one metric set, the pairs we priced on matcotools.com and mactools.com read higher than the Milwaukee package.</li>
        </ul>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online deals: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Seller details read {CHECKED} from the <a className="text-safety-400 hover:underline" href="https://www.toolnut.com/products/milwaukee-48-22-2183-17-key-folding-hex-key-sets-sae-metric" rel="nofollow noopener" target="_blank">ToolNut Milwaukee 48-22-2183 page</a> and the <a className="text-safety-400 hover:underline" href="https://www.tekton.com/ball-end-hex-wrench-set-13-piece-klx91101" rel="nofollow noopener" target="_blank">Tekton Outlet KLX91101 page</a>.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {[...MATCO, ...MAC].map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Prices can change; the price on a truck can differ from the website.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-hex-keys" />
    </article>
  );
}
