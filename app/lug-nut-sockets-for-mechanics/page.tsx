import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/lug-nut-sockets-for-mechanics";
export const metadata: Metadata = {
  title: "Lug nut sockets for mechanics: Hazet and Koken wheel socket prices vs Blue-Point, Matco and Mac Tools",
  description:
    "What do lug nut sockets cost online vs on the truck? Live Hazet 903SPC/3 17/19/21 mm set, Hazet 903SLG-17/3 17 mm 3-pack and Koken 14145PM 22 mm thin-wall wheel nut socket deals next to Blue-Point (Snap-on Industrial) wheel flip sockets, Matco thin-wall flip sockets and Mac Tools wheel-protecting and flip lug sockets. Prices read from each seller's own page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 23, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; kind: string; what: string };

const BP_WHERE = "b2b.snapon.com (Snap-on Industrial list price)";

/** Blue-Point wheel flip sockets, read on CHECKED from the Snap-on Industrial site (b2b.snapon.com, public list price), rendered in headless Chrome. */
const BLUEPOINT: Row[] = [
  { key: "LSR1450", url: "https://b2b.snapon.com/productDetails/LSR1450/2", title: "Blue-Point Thin Wall Wheel Flip Socket (LSR1450)", where: BP_WHERE, price: 36.0, kind: "17 and 19 mm flip, single", what: "Covers 17 and 19 mm wheel lug sizes; Flank Drive wrenching; 1/2\" square drive at the center of the socket (requires optional extension LSR1000EXT); 3\" (76.2 mm) long. Page said backorder, estimated in stock 01/04/2027" },
  { key: "LSR1150", url: "https://b2b.snapon.com/productDetails/LSR1150/2", title: "Blue-Point 1/2\" Drive SAE 3/4\" and 13/16\" Thin Wall Wheel Flip Socket (LSR1150)", where: BP_WHERE, price: 39.5, kind: "3/4\" and 13/16\" flip, single", what: "Thin wall wheel flip socket covering 3/4\" and 13/16\" wheel lug sizes; for hand driver or impact wrench; requires LSR1000EXT extension; 3\" long. Page said available in stock" },
  { key: "LSR2501", url: "https://b2b.snapon.com/productDetails/LSR2501/2", title: "Blue-Point 19 mm Lug/Lock Flip Twist Socket (LSR2501)", where: BP_WHERE, price: 109.0, kind: "19 mm lug/lock twist flip, single", what: "Twist socket that removes damaged wheel lugs (six-flute end) or damaged wheel locks with damaged or lost keys (12-flute end); 2-5/8\" overall length. Page said backorder, estimated in stock 01/18/2027" },
  { key: "LSR2000", url: "https://b2b.snapon.com/productDetails/LSR2000/2", title: "Blue-Point 3 pc 1/2\" Drive Thin Wall Wheel Flip Socket Set (LSR2000)", where: BP_WHERE, price: 111.0, kind: "thin-wall flip set, 2 sockets + extension", what: "Covers 3/4\" and 13/16\", 19 and 21 mm; Flank Drive; drive at the center of the socket; includes 2 lug nut sockets and a 3-1/2\" extension in a storage case. Page said backorder, estimated in stock 12/31/2026" },
  { key: "LSR2000PLUS", url: "https://b2b.snapon.com/productDetails/LSR2000PLUS/2", title: "Blue-Point 3 pc 1/2\" Drive Lug Nut Flip Socket Set (LSR2000PLUS)", where: BP_WHERE, price: 120.5, kind: "flip set, 3 sockets", what: "Includes 3 lug nut flip sockets: 3/4\" and 13/16\", 7/8\" and 15/16\", and 19 and 21 mm; all 3\" long; requires optional LSR1000EXT extension (not included); storage case. Page said backorder, estimated in stock 01/24/2027" },
  { key: "LSR2500", url: "https://b2b.snapon.com/productDetails/LSR2500/2", title: "Blue-Point Lug/Lock Flip Twist Socket Set (LSR2500)", where: BP_WHERE, price: 215.5, kind: "lug/lock twist set", what: "Removes damaged wheel lugs (six-flute end) or damaged wheel locks (12-flute end); includes LSR2501 and LSR2502 lug/lock sockets and a 3-1/2\" extension in a case. Page said backorder, estimated in stock 01/18/2027" },
  { key: "LSR1500", url: "https://b2b.snapon.com/productDetails/LSR1500/2", title: "Blue-Point 6 pc Standard/Twist Wheel Flip Socket Set (LSR1500)", where: BP_WHERE, price: 319.0, kind: "standard/twist flip set, 5 sockets + extension", what: "Includes 5 sockets for 13/16\" and 7/8\", 17, 19 and 21 mm, and a 3-1/2\" extension in a storage case; 6-point end and six-fluted twist end for damaged wheel lugs; 1/2\" drive. Page said backorder, estimated in stock 01/25/2027" },
];

/** Matco lug nut sockets, read on CHECKED from matcotools.com product pages. */
const MATCO: Row[] = [
  { key: "DBL19", url: "https://www.matcotools.com/catalog/product/DBL19/19mm-flip-socket", title: "Matco 19 mm Flip Socket (DBL19)", where: "matcotools.com", price: 41.95, kind: "19 mm flip, single", what: "Page calls it a double-duty dual-sided flip socket" },
  { key: "DBL17", url: "https://www.matcotools.com/catalog/product/DBL17/17mm-flip-socket", title: "Matco 17 mm Flip Socket (DBL17)", where: "matcotools.com", price: 42.95, kind: "17 mm flip, single", what: "Page calls it a double-duty dual-sided flip socket" },
  { key: "DBL21", url: "https://www.matcotools.com/catalog/product/DBL21/21mm-flip-socket", title: "Matco 21 mm Flip Socket (DBL21)", where: "matcotools.com", price: 42.95, kind: "21 mm flip, single", what: "Page calls it a double-duty dual-sided flip socket" },
  { key: "CP19-21M6A", url: "https://www.matcotools.com/catalog/product/CP19-21M6A/1-2-drive-19mm-x-21mm-metric-6-point-flip-socket", title: "Matco 1/2\" Drive 19 mm x 21 mm 6-Point Flip Socket (CP19-21M6A)", where: "matcotools.com", price: 46.95, kind: "19 x 21 mm flip, single", what: "6-point socket openings on both ends" },
  { key: "CPT17-19M6", url: "https://www.matcotools.com/catalog/product/CPT17-19M6/1-2-drive-17mm-x-19mm-metric-6-point-thin-wall-flip-socket", title: "Matco 1/2\" Drive 17 mm x 19 mm 6-Point Thin Wall Flip Socket (CPT17-19M6)", where: "matcotools.com", price: 51.95, kind: "17 x 19 mm thin-wall flip, single", what: "1/2\" drive; thin wall flip socket" },
  { key: "CPT19-21M6", url: "https://www.matcotools.com/catalog/product/CPT19-21M6/1-2-drive-19mm-x-21mm-metric-6-point-thin-wall-flip-socket", title: "Matco 1/2\" Drive 19 mm x 21 mm 6-Point Thin Wall Flip Socket (CPT19-21M6)", where: "matcotools.com", price: 51.95, kind: "19 x 21 mm thin-wall flip, single", what: "Thin wall design for access and high strength (page wording)" },
  { key: "CPT21-22M6", url: "https://www.matcotools.com/catalog/product/CPT21-22M6/1-2-drive-21-22mm-metric-6-point-thin-wall-flip-impact-socket", title: "Matco 1/2\" Drive 21-22 mm 6-Point Thin Wall Flip Impact Socket (CPT21-22M6)", where: "matcotools.com", price: 52.95, kind: "21 x 22 mm thin-wall flip, single", what: "Listed as new sizes, 21 mm x 22 mm" },
  { key: "CDPT22M6", url: "https://www.matcotools.com/catalog/product/CDPT22M6/1-2-drive-22mm-metric-6-point-deep-thin-wheel-lug-socket", title: "Matco 1/2\" Drive 22 mm 6-Point Deep Thin Wheel Lug Socket (CDPT22M6)", where: "matcotools.com", price: 57.95, kind: "22 mm deep thin-wall, single", what: "Listing is for the individual metric deep thin-wall socket (the page says a set is pictured)" },
  { key: "WLFS5-3", url: "https://www.matcotools.com/catalog/product/WLFS5-3/17mm-lug-lock-flip-socket", title: "Matco 17 mm Lug & Lock Flip Socket (WLFS5-3)", where: "matcotools.com", price: 57.95, kind: "17 mm lug/lock flip, single", what: "Removes damaged lugs with a 6-fluted side and wheel locks with a 12-fluted side" },
  { key: "SCPT36PTB", url: "https://www.matcotools.com/catalog/product/SCPT36PTB/1-2-drive-3-piece-6-point-thin-wall-flip-socket-set", title: "Matco 1/2\" Drive 3-Piece 6-Point Thin Wall Flip Socket Set (SCPT36PTB)", where: "matcotools.com", price: 124.95, kind: "thin-wall flip set, 3 pc", what: "Thin wall design for access and high strength (page wording)" },
  { key: "WLFS5", url: "https://www.matcotools.com/catalog/product/WLFS5/5-piece-lug-and-lock-flip-socket-set", title: "Matco 5-Piece Lug and Lock Flip Socket Set (WLFS5)", where: "matcotools.com", price: 184.95, kind: "lug/lock flip set, 5 pc", what: "Each socket has 6-fluted twists for damaged lugs and 12-fluted twists on the opposite end for wheel locks" },
];

/** Mac Tools lug nut sockets, read on CHECKED from mactools.com product pages, rendered in headless Chrome (price and availability from the page data). */
const MAC: Row[] = [
  { key: "VPT617MM", url: "https://www.mactools.com/products/vpt617mm", title: "Mac Tools Wheel-Protecting Lug Nut Socket, 17 mm (VPT617MM)", where: "mactools.com", price: 35.99, kind: "17 mm wheel-protecting, single", what: "Plastic sleeves and inserts protect wheel and lug nut finish; thin wall; 3.375\" long. Page listed it as out of stock" },
  { key: "VPT621MM", url: "https://www.mactools.com/products/vpt621mm", title: "Mac Tools Wheel-Protecting Lug Nut Socket, 21 mm (VPT621MM)", where: "mactools.com", price: 35.99, kind: "21 mm wheel-protecting, single", what: "Plastic sleeves and inserts protect wheel and lug nut finish; thin wall; 3.375\" long. Page listed it as out of stock" },
  { key: "VPT619MM", url: "https://www.mactools.com/products/vpt619mm", title: "Mac Tools Wheel-Protecting Lug Nut Socket, 19 mm (VPT619MM)", where: "mactools.com", price: 36.99, kind: "19 mm wheel-protecting, single", what: "Plastic sleeves and inserts protect wheel and lug nut finish; thin wall; 3.375\" long. Page listed it as out of stock" },
  { key: "VPT306", url: "https://www.mactools.com/products/vpt306", title: "Mac Tools Wheel-Protecting Lug Nut Socket, 15/16\" (VPT306)", where: "mactools.com", price: 37.99, kind: "15/16\" wheel-protecting, single", what: "Plastic sleeves and inserts protect wheel and lug nut finish; thin wall; 3.375\" long; Limited Lifetime Warranty. Page listed it as in stock" },
  { key: "LT1250A", url: "https://www.mactools.com/products/lt1250a", title: "Mac Tools 1/2\" Drive 18.5 mm/19.5 mm Chrome-Capped Lug Nut Flip Socket (LT1250A)", where: "mactools.com", price: 40.69, kind: "18.5/19.5 mm chrome-capped flip", what: "For removing damaged or distorted lug nuts with steel caps; Limited Lifetime Warranty. Page listed it as available" },
  { key: "DBL19MA", url: "https://www.mactools.com/products/dbl-19ma", title: "Mac Tools Double-Duty Flip Socket 19 mm (DBL-19MA)", where: "mactools.com", price: 52.99, kind: "19 mm flip, single", what: "One end is a standard 6-point socket, the other a twist socket for damaged wheel lugs; Limited Lifetime Warranty. Page listed it as available" },
  { key: "DBL17MA", url: "https://www.mactools.com/products/dbl-17ma", title: "Mac Tools Double-Duty Flip Socket 17 mm (DBL-17MA)", where: "mactools.com", price: 53.99, kind: "17 mm flip, single", what: "One end is a standard 6-point socket, the other a twist socket for damaged wheel lugs; Limited Lifetime Warranty. Page listed it as available" },
  { key: "TFL19M", url: "https://www.mactools.com/products/tfl-19m", title: "Mac Tools 1/2\" Drive Flip Socket 19 mm (TFL-19M)", where: "mactools.com", price: 57.99, kind: "19 mm flip, single", what: "Thin wall design allows access to wheel lugs where standard sockets will not fit; Limited Lifetime Warranty. Page listed it as available" },
  { key: "TFL21M", url: "https://www.mactools.com/products/tfl-21m", title: "Mac Tools 1/2\" Drive Flip Socket 21 mm (TFL-21M)", where: "mactools.com", price: 59.99, kind: "21 mm flip, single", what: "Thin wall design allows access to wheel lugs where standard sockets will not fit; Limited Lifetime Warranty. Page listed it as available" },
  { key: "VP246266", url: "https://www.mactools.com/products/vp246266", title: "Mac Tools Wheel Lug Socket, 3/4\" x 13/16\" (VP246266)", where: "mactools.com", price: 60.99, kind: "3/4\" x 13/16\" dual-sided", what: "Dual sided for 3/4\" and 13/16\" lug nuts; impact grade; Limited Lifetime Warranty. Page listed it as available" },
  { key: "TFL17M", url: "https://www.mactools.com/products/tfl-17m", title: "Mac Tools 1/2\" Drive Flip Socket 17 mm (TFL-17M)", where: "mactools.com", price: 62.99, kind: "17 mm flip, single", what: "Thin wall design allows access to wheel lugs where standard sockets will not fit; Limited Lifetime Warranty. Page listed it as available" },
  { key: "TSDB17", url: "https://www.mactools.com/products/tsdb-17", title: "Mac Tools 1/2\" Drive Lug and Lock Flip Socket 17 mm (TSDB-17)", where: "mactools.com", price: 71.49, kind: "17 mm lug/lock flip, single", what: "Thin wall design allows access to wheel lugs where standard sockets will not fit; Limited Lifetime Warranty. Page listed it as available" },
  { key: "STFL3SET", url: "https://www.mactools.com/products/stfl3set", title: "Mac Tools 3-Piece Thin Wall Flip Socket Set (STFL3SET)", where: "mactools.com", price: 86.49, kind: "thin-wall flip set, 2 sockets + extension", what: "Dual-sided flip sockets covering the four most common metric lug nut sizes; plastic sleeves to protect wheels; includes STFL1719MM, STFL2122MM and a 3\" impact extension. Page listed it as available" },
  { key: "LT1230A", url: "https://www.mactools.com/products/lt1230a", title: "Mac Tools 5-Piece Lug and Lock Flip Socket Set (LT1230A)", where: "mactools.com", price: 131.99, kind: "lug/lock flip set, 5 pc", what: "Covers 21/21.5 mm, 18.5/19.5 mm, 22/22.5 mm and 1-1/16\"/27.5 mm; Limited Lifetime Warranty. Page listed it as available" },
  { key: "SVPT126B", url: "https://www.mactools.com/products/svpt126b", title: "Mac Tools 12 pc 1/2\" Drive Impact Socket Wheel/Lug Protector Set (SVPT126B)", where: "mactools.com", price: 274.49, kind: "wheel/lug protector set, 12 pc", what: "Set of wheel and lug protector impact sockets. Page listed it as available" },
];

/** What the seller page says for each live DB deal, read on CHECKED. */
const LIVE_SPECS: { re: RegExp; kind: string; what: string }[] = [
  { re: /903spc/i, kind: "17, 19 and 21 mm set, 3 pc", what: "1/2\" drive 6-point impact sockets 903SLG-17, 903SLG-19 and 903SLG-21; plastic insert to protect the wheel bolt surface and replaceable outside plastic sleeve to protect rims; color-coded sleeves; long design; made in Germany (KC Tool page). Page showed 7 in stock" },
  { re: /903slg-17/i, kind: "17 mm, 3-pack", what: "3 sockets of 17 mm in a storage tube; plastic insert and rotating external plastic sleeve to protect rims; 85 mm total length; optimized contours for deeper rim holes (KC Tool names Audi S-Line, AMG, OZ); made in Germany. Page showed 1 in stock" },
  { re: /14145pm/i, kind: "22 mm, single", what: "1/2\" drive extra thin wall wheel nut socket, 22 mm, 110 mm length, color coded with protector (Amazon listing). Amazon showed In Stock" },
];

const isLugSocket = (d: Deal) => /lug nut|wheel nut/i.test(d.title) && /socket/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function LugNutSockets() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isLugSocket).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const spec = (d: Deal) => LIVE_SPECS.find((s) => s.re.test(d.slug) || s.re.test(d.title));
  const hazetSet = tools.find((d) => /903spc/i.test(d.slug + " " + d.title));
  const koken = tools.find((d) => /14145pm/i.test(d.slug + " " + d.title));
  const t = (k: string) => [...BLUEPOINT, ...MATCO, ...MAC].find((r) => r.key === k)!;
  const gap = (truck: number, online: number, name: string) =>
    truck > online ? <>{usd(truck - online)} more than the {name}</> : truck < online ? <>{usd(online - truck)} less than the {name}</> : <>the same as the {name}</>;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Lug nut sockets for mechanics: what wheel sockets cost online vs on the truck</h1>
        <p className="mt-3 max-w-3xl">
          Lug nut sockets (wheel sockets) come as thin-wall and wheel-protecting singles with plastic sleeves, as flip sockets with a different size on each end, and as twist sockets for damaged lugs and wheel locks. Below {tools.length === 1 ? "is the 1 lug nut socket deal" : <>are the {tools.length} lug nut socket deals</>} we track right now{tools.length ? <>, prices last checked {checkedOn} on the seller&apos;s own page</> : null}, next to Blue-Point (sold by Snap-on), Matco and Mac Tools lug nut sockets read from their own sites on {CHECKED}.
        </p>
      </header>

      <TopSignup source="seo-top-lug-nut-sockets" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live lug nut socket deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No lug nut socket deals are live right now. <Link className="text-safety-400 hover:underline" href="/c/sockets-ratchets">See socket and ratchet deals</Link>.</p>}
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Lug nut socket prices, today</h2>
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
                    <td className="py-2 pr-3"><a className="text-safety-400 hover:underline" href={"/go/" + d.slug} rel="nofollow sponsored noopener" target="_blank">{d.title}</a> at {d.retailer} (live deal)</td>
                    <td className="py-2 pr-3">{s ? s.kind : "See seller page"}</td>
                    <td className="py-2 pr-3">{s ? s.what : "See the seller page for details"}</td>
                    <td className="py-2 font-mono font-semibold text-safety-400">{usd(d.sale_price)}</td>
                  </tr>
                );
              })}
              {[...BLUEPOINT, ...MATCO, ...MAC].sort((a, b) => a.price - b.price).map((m) => (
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
          Live deals come from our deals database. Blue-Point prices are the public list prices on the Snap-on Industrial site (b2b.snapon.com), Matco prices are from matcotools.com, and Mac Tools prices are from mactools.com, all read {CHECKED}; they can change, and the price on a truck can differ from the website. We did not find Snap-on-brand (non-Blue-Point) lug nut sockets with a public price on b2b.snapon.com. These are not all the same tool: single sizes, flip sockets, twist sockets and sets of different piece counts are mixed here, so compare like with like.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {hazetSet && (
            <li><strong className="text-white">A 3-size set vs truck-brand sets.</strong> KC Tool lists the Hazet 903SPC/3 set (17, 19 and 21 mm, with wheel-protecting sleeves) at {usd(hazetSet.sale_price)}{hazetSet.list_price ? <> (their compare-at is {usd(hazetSet.list_price)})</> : null}. The closest sets we read: Mac Tools&apos; 3-piece thin wall flip socket set STFL3SET (2 sockets plus a 3&quot; extension) is {usd(t("STFL3SET").price)}, {gap(t("STFL3SET").price, hazetSet.sale_price, "Hazet set")}; Blue-Point&apos;s LSR2000 (2 sockets plus extension) is {usd(t("LSR2000").price)}, {gap(t("LSR2000").price, hazetSet.sale_price, "Hazet set")}; Blue-Point&apos;s LSR2000PLUS (3 sockets) is {usd(t("LSR2000PLUS").price)}, {gap(t("LSR2000PLUS").price, hazetSet.sale_price, "Hazet set")}; and Matco&apos;s 3-piece thin wall flip socket set SCPT36PTB is {usd(t("SCPT36PTB").price)}, {gap(t("SCPT36PTB").price, hazetSet.sale_price, "Hazet set")}. Contents differ, so check what each set includes.</li>
          )}
          <li><strong className="text-white">Single sockets.</strong> Mac Tools&apos; 17, 19 and 21 mm wheel-protecting sockets (VPT617MM, VPT619MM, VPT621MM) list at {usd(t("VPT617MM").price)}, {usd(t("VPT619MM").price)} and {usd(t("VPT621MM").price)}, but all three pages listed them as out of stock. Blue-Point&apos;s 17/19 mm thin wall flip socket LSR1450 lists at {usd(t("LSR1450").price)} (backorder). Matco&apos;s single flip sockets run {usd(t("DBL19").price)} to {usd(t("CPT21-22M6").price)}, and Mac Tools&apos; single flip sockets {usd(t("DBL19MA").price)} to {usd(t("TFL17M").price)}. A flip socket has a size on each end, so one can cover two sizes.</li>
          {koken && (
            <li><strong className="text-white">22 mm.</strong> Amazon lists the Koken 14145PM.110-22 22 mm thin-wall wheel nut socket at {usd(koken.sale_price)}. Matco&apos;s 22 mm deep thin wheel lug socket CDPT22M6 is {usd(t("CDPT22M6").price)}, {gap(t("CDPT22M6").price, koken.sale_price, "Koken")}.</li>
          )}
          <li><strong className="text-white">Damaged lugs and wheel locks.</strong> Twist-style lug/lock sockets cost more: Blue-Point&apos;s 19 mm LSR2501 lists at {usd(t("LSR2501").price)}, Mac Tools&apos; 17 mm lug and lock flip socket TSDB-17 is {usd(t("TSDB17").price)}, and Matco&apos;s 17 mm lug and lock flip socket WLFS5-3 is {usd(t("WLFS5-3").price)}. Sets: Mac LT1230A {usd(t("LT1230A").price)}, Matco WLFS5 {usd(t("WLFS5").price)}, Blue-Point LSR2500 {usd(t("LSR2500").price)} and LSR1500 {usd(t("LSR1500").price)}.</li>
          <li><strong className="text-white">Stock.</strong> Several truck-brand sockets we read were on backorder or out of stock: most Blue-Point sets and singles (backorder, estimated in stock late December 2026 to late January 2027) and the Mac Tools 17, 19 and 21 mm wheel-protecting sockets. Both Hazet deals showed in stock at KC Tool, and Amazon showed the Koken in stock.</li>
          <li><strong className="text-white">Warranty lines we saw.</strong> The Mac Tools lug socket pages we read list a Limited Lifetime Warranty. KC Tool&apos;s Hazet warranty text says KC Tool will repair or replace Hazet tools with proof of purchase that meet the warranty guidelines, and lists exclusions; it doesn&apos;t give a term in years. We did not see a warranty term on the Blue-Point or Matco product pages we read.</li>
        </ul>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Protect the wheels.</strong> On alloy wheels, a socket with a plastic sleeve helps avoid marks on the rim. The Hazet and Mac Tools wheel-protecting sockets list sleeves; check the listing for the sockets you are comparing.</li>
          <li><strong className="text-white">Know your sizes.</strong> 17, 19, 21 and 22 mm cover a lot of cars, but trucks and older vehicles use SAE sizes like 3/4&quot;, 13/16&quot; and 7/8&quot;. Flip sockets cover two sizes each.</li>
          <li><strong className="text-white">Thin walls for deep lug holes.</strong> Thin-wall sockets fit deeper or narrower lug holes; the Hazet 903SLG-17/3 page mentions deeper rim holes on some wheels.</li>
          <li><strong className="text-white">Finish with a torque wrench.</strong> An impact runs lug nuts on; final torque belongs on a torque wrench. See <Link className="text-safety-400 hover:underline" href="/torque-wrenches-for-mechanics">torque wrenches for mechanics</Link> and <Link className="text-safety-400 hover:underline" href="/impact-wrenches-for-mechanics">impact wrenches for mechanics</Link>.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/impact-socket-sets-for-mechanics">impact socket sets for mechanics</Link>, <Link className="text-safety-400 hover:underline" href="/tire-inflators-for-mechanics">tire inflators for mechanics</Link>, <Link className="text-safety-400 hover:underline" href="/hazet-vs-tool-truck-tools">Hazet vs tool truck tools</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online deals: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Seller details read {CHECKED} from the KC Tool product pages and the Amazon listing.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {[...BLUEPOINT, ...MATCO, ...MAC].map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Prices can change; the price on a truck can differ from the website.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-lug-nut-sockets" />
    </article>
  );
}
