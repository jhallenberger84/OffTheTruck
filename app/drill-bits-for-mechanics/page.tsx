import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/drill-bits-for-mechanics";
export const metadata: Metadata = {
  title: "Drill bits for mechanics: Milwaukee SHOCKWAVE titanium drill bit set price vs Matco and Mac Tools cobalt sets",
  description:
    "What does a drill bit set cost a mechanic? The live Milwaukee SHOCKWAVE RED HELIX Titanium 23-piece drill bit set deal at ToolNut, next to Matco cobalt, Hyper-Step and quick-change drill bit sets and Mac Tools 29 pc cobalt drill bit sets. Prices read from each seller's own page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 27, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; was?: number; kind: string; what: string };

/** Matco drill bit sets, read on CHECKED from matcotools.com. "was" is the crossed-out price shown on the page when it listed a sale. */
const MATCO: Row[] = [
  { key: "DBQC21HSBS", url: "https://www.matcotools.com/catalog/product/DBQC21HSBS/hyper-step-quick-change-high-speed-steel-stubby-drill-bit-set-21-piece", title: "Matco Hyper-Step Quick-Change High Speed Steel Stubby Drill Bit Set, 21 pc (DBQC21HSBS)", where: "matcotools.com", price: 372.5, was: 465.95, kind: "quick-change 1/4\" hex shank, stubby, 21 pc", what: "Solid 1/4\" hex quick-change shanks \"for use in drills or impact drivers\"; stubby length; 1/16\" to 3/8\" by 64ths; PVD coating; \"Lifetime warranty on bits 17/64\" and larger\"; indexed case" },
  { key: "DMC13A", url: "https://www.matcotools.com/catalog/product/DMC13A/13-piece-cobalt-drill-set", title: "Matco 13 pc Cobalt Drill Set (DMC13A)", where: "matcotools.com", price: 112.95, kind: "cobalt, round shank, 13 pc", what: "13 cobalt drill bits 1/16\" through 1/4\" in 64ths; M42 8% cobalt; 135 degree split point; indexed case" },
  { key: "DBC13HSM2", url: "https://www.matcotools.com/catalog/product/DBC13HSM2/gen2-cobalt-mechanics-length-drill-bit-set-13-piece", title: "Matco Gen2 Cobalt Mechanic's Length Drill Bit Set, 13 pc (DBC13HSM2)", where: "matcotools.com", price: 119.5, was: 148.95, kind: "cobalt, mechanic's length, 13 pc", what: "Gen2 Hyper-Step design in cobalt; mechanic's length, \"approximately 75% the length of traditional drill bits\"; indexed case. The page does not list the size range" },
  { key: "DB13HS2", url: "https://www.matcotools.com/catalog/product/DB13HS2/gen2-hyper-step-high-speed-drill-bit-set-13-piece", title: "Matco Gen2 Hyper-Step High-Speed Drill Bit Set, 13 pc (DB13HS2)", where: "matcotools.com", price: 97.95, kind: "high-speed steel, 13 pc", what: "Sizes 1/16\" through 1/4\" by 64ths; Gen2 Hyper-Step stepped tip; indexed case" },
  { key: "DB21NTS", url: "https://www.matcotools.com/catalog/product/DB21NTS/21-piece-nitro-tip-drill-bit-set", title: "Matco 21 pc Nitro-Tip Drill Bit Set (DB21NTS)", where: "matcotools.com", price: 179.95, kind: "nitro-tip, 21 pc", what: "1/16\" through 3/8\" by 64ths; nitride coated flutes; indexed case" },
  { key: "DMC21A", url: "https://www.matcotools.com/catalog/product/DMC21A/21-piece-cobalt-drill-bit-set", title: "Matco 21 pc Cobalt Drill Bit Set (DMC21A)", where: "matcotools.com", price: 199.95, kind: "cobalt, round shank, 21 pc", what: "21 cobalt drill bits 1/16\" through 3/8\" in 64ths; M42 8% cobalt; 135 degree split point; indexed case" },
  { key: "DB21HSG2", url: "https://www.matcotools.com/catalog/product/DB21HSG2/gen2-hyper-step-high-speed-drill-bit-set-21-piece", title: "Matco Gen2 Hyper-Step High-Speed Drill Bit Set, 21 pc (DB21HSG2)", where: "matcotools.com", price: 221.95, was: 276.95, kind: "high-speed steel, 21 pc", what: "Sizes 1/16\" through 3/8\" by 64ths; \"Lifetime warranty on bits larger than 17/64\"\"; indexed case" },
  { key: "DB29NTSRSA", url: "https://www.matcotools.com/catalog/product/DB29NTSRSA/nitro-tip-reduced-shank-drill-bit-set-29-piece", title: "Matco Nitro-Tip Reduced Shank Drill Bit Set, 29 pc (DB29NTSRSA)", where: "matcotools.com", price: 239.95, kind: "nitro-tip, reduced shank, 29 pc", what: "1/16\" through 1/2\" by 64ths; reduced shank above 3/8\"; metal case" },
  { key: "DBC21HSM2", url: "https://www.matcotools.com/catalog/product/DBC21HSM2/gen2-cobalt-mechanics-length-drill-bit-set-21-piece", title: "Matco Gen2 Cobalt Mechanic's Length Drill Bit Set, 21 pc (DBC21HSM2)", where: "matcotools.com", price: 328.5, was: 410.95, kind: "cobalt, mechanic's length, 21 pc", what: "Gen2 Hyper-Step design in cobalt; mechanic's length; \"Lifetime warranty on bits 17/64\" and larger\"; wall rack. The page does not list the size range" },
  { key: "DM2938A", url: "https://www.matcotools.com/catalog/product/DM2938A/29-piece-high-speed-steel-drill-bit-set", title: "Matco 29 pc High Speed Steel Drill Bit Set (DM2938A)", where: "matcotools.com", price: 358.95, kind: "high-speed steel, 29 pc", what: "29 M2 high speed steel drill bits 1/16\" through 1/2\" in 64ths; 3/8\" reduced shanks above 3/8\"; indexed case" },
  { key: "DB29HSG2", url: "https://www.matcotools.com/catalog/product/DB29HSG2/gen2-hyper-step-high-speed-steel-drill-bit-set-29-piece", title: "Matco Gen2 Hyper-Step High-Speed Steel Drill Bit Set, 29 pc (DB29HSG2)", where: "matcotools.com", price: 398.95, was: 498.95, kind: "high-speed steel, 29 pc", what: "Sizes 1/16\" through 1/2\" by 64ths; \"Lifetime warranty on bits 17/64\" and larger\"" },
  { key: "DMC29A", url: "https://www.matcotools.com/catalog/product/DMC29A/cobalt-drill-bit-set-29-piece", title: "Matco Cobalt Drill Bit Set, 29 pc (DMC29A)", where: "matcotools.com", price: 414.95, kind: "cobalt, round shank, 29 pc", what: "29 cobalt drill bits 1/16\" through 1/2\" in 64ths; M42 8% cobalt; 135 degree split point; indexed case" },
  { key: "DBC29HSRM2", url: "https://www.matcotools.com/catalog/product/DBC29HSRM2/gen2-cobalt-mechanics-length-drill-bit-set-29-piece", title: "Matco Gen2 Cobalt Mechanic's Length Drill Bit Set, 29 pc (DBC29HSRM2)", where: "matcotools.com", price: 616.5, was: 770.95, kind: "cobalt, mechanic's length, 29 pc", what: "Gen2 Hyper-Step design in cobalt; mechanic's length; 3/8\" reduced shanks; \"Lifetime warranty on bits 17/64\" and larger\"; wall rack. The page does not list the size range" },
];

/** Mac Tools drill bit sets, read on CHECKED from mactools.com. */
const MAC: Row[] = [
  { key: "6338DSC", url: "https://www.mactools.com/products/6338dsc", title: "Mac Tools 29 pc Cobalt Drill Bit Set (6338DSC)", where: "mactools.com", price: 479.99, kind: "cobalt, jobber, 29 pc", what: "\"Great for use on stainless steel, heat-treated steel, forgings, and chilled cast iron\"; style: Jobber. The page does not list the size range" },
  { key: "6429DSB", url: "https://www.mactools.com/products/6429dsb", title: "Mac Tools 29 pc Cobalt Drill AH Flute Set (6429DSB)", where: "mactools.com", price: 499.99, kind: "cobalt, advanced helical flute, 29 pc", what: "\"For use on hardened steel and tough alloys\"; includes 1/16\" to 1/2\"; style: Advanced Helical Flute" },
];

const isDrillBit = (d: Deal) => /drill bit/i.test(d.title) && !/hammer drill|step drill/i.test(d.title);
const isMilw = (d: Deal) => /milwaukee/i.test(d.brand) && /drill bit/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function DrillBits() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isDrillBit).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const milw = tools.find(isMilw);
  const t = (k: string) => [...MATCO, ...MAC].find((r) => r.key === k)!;
  const r2 = (n: number) => Math.round(n * 100) / 100;
  const gap = (truck: number, online: number, name: string) =>
    truck > online ? <>{usd(r2(truck - online))} more than {name}</> : truck < online ? <>{usd(r2(online - truck))} less than {name}</> : <>the same as {name}</>;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Drill bits for mechanics: what a drill bit set costs online vs on the truck</h1>
        <p className="mt-3 max-w-3xl">
          Drill bits get used for broken bolts, rivets, body panels and brackets. New on the site today is the Milwaukee SHOCKWAVE RED HELIX Titanium 23-piece drill bit set (48-89-4631), which ToolNut lists with 1/4" hex shanks for impact drivers and drill drivers. Below {tools.length === 1 ? "is the 1 drill bit deal" : <>are the {tools.length} drill bit deals</>} we track right now{tools.length ? <>, prices last checked {checkedOn} on the seller&apos;s own page</> : null}, next to Matco drill bit sets and Mac Tools cobalt drill bit sets, all read on {CHECKED}.
        </p>
      </header>

      <TopSignup source="seo-top-drill-bits" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live drill bit deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No drill bit deals are live right now. <Link className="text-safety-400 hover:underline" href="/impact-wrenches-for-mechanics">See impact wrench deals</Link>.</p>}
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Drill bit set prices vs the truck brands, today</h2>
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
                  <td className="py-2 pr-3">{isMilw(d) ? "titanium coated, 1/4\" hex shank, 23 pc" : "Drill bits"}</td>
                  <td className="py-2 pr-3">{isMilw(d) ? "ToolNut lists: 23-piece twist drill bit set for metal, wood and plastics; sizes 1/16\" to 3/8\"; 1/4\" hex shank for impact drivers and drill drivers; QUAD EDGE tip; titanium coating; some smaller sizes come two to a size; customizable accessory case designed for PACKOUT. ToolNut lists \"No warranty\". Page showed in stock" : "See the seller page for details"}</td>
                  <td className="py-2 font-mono font-semibold text-safety-400">{usd(d.sale_price)}{d.list_price > d.sale_price ? <span className="ml-1 text-xs font-normal text-steel-400 line-through">{usd(d.list_price)}</span> : null}</td>
                </tr>
              ))}
              {[...MATCO, ...MAC].sort((a, b) => a.price - b.price).map((m) => (
                <tr key={m.key} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="underline decoration-shop-600 underline-offset-2 hover:text-white" href={m.url} rel="nofollow noopener" target="_blank">{m.title}</a> on {m.where}</td>
                  <td className="py-2 pr-3">{m.kind}</td>
                  <td className="py-2 pr-3">{m.what}.</td>
                  <td className="py-2 font-mono font-semibold">{usd(m.price)}{m.was ? <span className="ml-1 text-xs font-normal text-steel-400 line-through">{usd(m.was)}</span> : null}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-steel-400">
          Live deals come from our deals database. Matco prices are from matcotools.com and Mac Tools prices are from mactools.com, all read {CHECKED}; a crossed-out price is the higher price shown on that page. Prices can change, and the price on a truck can differ from the website. Sets differ in coating, shank, length, size range and piece count, so compare the bits you use, not just the price.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {milw && (
            <li><strong className="text-white">Hex shank sets for impact drivers.</strong> ToolNut lists the Milwaukee SHOCKWAVE RED HELIX Titanium 23-piece drill bit set at {usd(milw.sale_price)}{milw.list_price > milw.sale_price ? <> (their compare-at is {usd(milw.list_price)})</> : null}, with 1/4" hex shanks and sizes 1/16" to 3/8". The closest match we found on a truck site is the Matco Hyper-Step quick-change stubby drill bit set (DBQC21HSBS), 21 pc, 1/16" to 3/8" by 64ths, with solid 1/4" hex quick-change shanks "for use in drills or impact drivers", at {usd(t("DBQC21HSBS").price)} on sale (shown crossed out: {usd(t("DBQC21HSBS").was!)}). That is {gap(t("DBQC21HSBS").price, milw.sale_price, "the Milwaukee set at ToolNut")}. The two are not the same bit: Milwaukee's is titanium coated, and Matco's is high speed steel with a PVD coating and a stepped Hyper-Step tip.</li>
          )}
          {milw && (
            <li><strong className="text-white">Cobalt sets on the truck sites.</strong> Cobalt bits are a different material from a titanium-coated bit. Matco lists cobalt sets at {usd(t("DMC13A").price)} (DMC13A, 13 pc, 1/16" through 1/4"), {usd(t("DMC21A").price)} (DMC21A, 21 pc, 1/16" through 3/8") and {usd(t("DMC29A").price)} (DMC29A, 29 pc, 1/16" through 1/2"), and Gen2 cobalt mechanic's length sets at {usd(t("DBC13HSM2").price)} (DBC13HSM2, 13 pc), {usd(t("DBC21HSM2").price)} (DBC21HSM2, 21 pc) and {usd(t("DBC29HSRM2").price)} (DBC29HSRM2, 29 pc). Mac Tools lists a 29 pc cobalt drill bit set (6338DSC) at {usd(t("6338DSC").price)} and a 29 pc cobalt advanced helical flute set (6429DSB, 1/16" to 1/2") at {usd(t("6429DSB").price)}. The lowest cobalt set we read, Matco DMC13A, is {gap(t("DMC13A").price, milw.sale_price, "the Milwaukee set at ToolNut")}, and it stops at 1/4".</li>
          )}
          {milw && (
            <li><strong className="text-white">High-speed steel and nitro-tip sets on Matco.</strong> Matco lists Gen2 Hyper-Step high-speed drill bit sets at {usd(t("DB13HS2").price)} (DB13HS2, 13 pc, 1/16" through 1/4"), {usd(t("DB21HSG2").price)} (DB21HSG2, 21 pc, 1/16" through 3/8", on sale) and {usd(t("DB29HSG2").price)} (DB29HSG2, 29 pc, 1/16" through 1/2", on sale). Nitro-tip sets are {usd(t("DB21NTS").price)} (DB21NTS, 21 pc, 1/16" through 3/8") and {usd(t("DB29NTSRSA").price)} (DB29NTSRSA, 29 pc, 1/16" through 1/2"). The 29 pc M2 high speed steel set (DM2938A) is {usd(t("DM2938A").price)}. Every Matco set we read is priced above the Milwaukee set at ToolNut.</li>
          )}
          <li><strong className="text-white">Snap-on.</strong> We tried to read Snap-on drill bit set pages on b2b.snapon.com on {CHECKED}, but the page only returned a "Loading..." shell, so we don't list a Snap-on price here.</li>
          <li><strong className="text-white">Warranty as each page states it.</strong> ToolNut's page for the Milwaukee set says "No warranty." Several Matco pages say "Lifetime warranty on bits 17/64" and larger" (DBQC21HSBS, DBC21HSM2, DBC29HSRM2, DB29HSG2) or "on bits larger than 17/64"" (DB21HSG2). The Mac Tools pages we read did not state a warranty in the product text.</li>
        </ul>
      </section>

      <section aria-labelledby="faq">
        <h2 id="faq" className="mb-2 text-2xl font-black text-white">Common questions</h2>
        <ul className="space-y-3">
          <li><strong className="text-white">What sizes are in the Milwaukee 48-89-4631?</strong> ToolNut lists 23 pieces from 1/16" to 3/8", with two of some smaller sizes: two each of 1/16", 5/64", 7/64", 1/8", 9/64", 5/32", 3/16" and 1/4", and one each of 3/32", 11/64", 13/64", 7/32", 15/64", 5/16" and 3/8".</li>
          <li><strong className="text-white">Can these drill bits go in an impact driver?</strong> ToolNut says the Milwaukee set has a 1/4" hex shank that lets the bits run in both impact drivers and drill drivers. Matco says its quick-change set DBQC21HSBS has solid 1/4" hex quick-change shanks for use in drills or impact drivers. The other Matco and Mac sets above are described with round or reduced shanks, or the page does not mention a hex shank.</li>
          <li><strong className="text-white">Is titanium the same as cobalt?</strong> No. ToolNut lists the Milwaukee set's coating as titanium. Matco describes its cobalt sets as made from M42 8% cobalt. They are different bits, so a price gap between them is not a like-for-like comparison.</li>
          <li><strong className="text-white">Is the truck always more expensive?</strong> Every Matco and Mac Tools drill bit set we read on {CHECKED} was priced higher than the Milwaukee set at ToolNut. Truck prices can differ from the website, and the sets differ in material and size range.</li>
        </ul>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online deals: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Seller details read {CHECKED} from the <a className="text-safety-400 hover:underline" href="https://www.toolnut.com/products/milwaukee-48-89-4631-kit-23-pc-tin-shockwave" rel="nofollow noopener" target="_blank">ToolNut Milwaukee 48-89-4631 page</a>.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {[...MATCO, ...MAC].map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Prices can change; the price on a truck can differ from the website.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-drill-bits" />
    </article>
  );
}
