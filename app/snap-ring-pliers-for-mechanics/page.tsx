import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/snap-ring-pliers-for-mechanics";
export const metadata: Metadata = {
  title: "Snap ring pliers for mechanics: Knipex, Milwaukee and Astro circlip pliers prices vs Snap-on, Matco and Mac Tools",
  description:
    "What do snap ring (circlip) pliers cost online vs on the truck? The live snap ring plier deals (Knipex 46 11 A0 and 45-degree internal circlip pliers, Astro Pneumatic 94222 4-piece set, Milwaukee 48-22-6539 9-piece set) next to Snap-on snap ring plier sets (SRPCR105, SRPCR107, SRPCR112, SRP400B), Matco sets (MST49025F, SMSTP6B, SPRC3A, SPRS12SP, MST1225B, SPRIE8) and Mac Tools sets and pliers (PR2K, PK4Q, SRPS4, PK1250). Prices read from each seller's own page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 21, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; kind: string; what: string };

const SNAP_WHERE = "b2b.snapon.com (Snap-on Industrial list price)";

/** Snap-on snap ring pliers and sets, read on CHECKED from the Snap-on Industrial site (b2b.snapon.com, public list price), rendered in headless Chrome. */
const SNAPON: Row[] = [
  { key: "SRPCR3800", url: "https://b2b.snapon.com/productDetails/SRPCR3800/2", title: "Snap-on Snap Ring Pliers, red (.038\" tip, 6-7/16\" long) (SRPCR3800)", where: SNAP_WHERE, price: 35.0, kind: "Single convertible plier", what: "Convertible; push-button quick-release design converts from internal to external rings; .038\" tip dia.; 1/8-1\" ring size range; 6-7/16\" long; 0-degree jaw angle. Page said in stock" },
  { key: "SRPCR105", url: "https://b2b.snapon.com/productDetails/SRPCR105/2", title: "Snap-on 5 pc Snap Ring Pliers Set, red (SRPCR105)", where: SNAP_WHERE, price: 183.5, kind: "5-piece set", what: "Includes 3 straight tip and 2 angle tip (.030-.070\") in a tray; push-button quick-release design converts from internal to external rings; longer 45-degree and 90-degree jaws. Page said in stock" },
  { key: "SRPCR107", url: "https://b2b.snapon.com/productDetails/SRPCR107/2", title: "Snap-on 7 pc Snap Ring Pliers Set, red (SRPCR107)", where: SNAP_WHERE, price: 287.0, kind: "7-piece set", what: "Includes 3 straight tip and 4 angle tip (.030-.090\") in a tray; push-button quick-release design converts from internal to external rings. Page said backorder, estimated in stock 01/07/2027" },
  { key: "SRP400B", url: "https://b2b.snapon.com/productDetails/SRP400B/2", title: "Snap-on 4 pc Snap Ring Pliers Set (SRP400B)", where: SNAP_WHERE, price: 364.0, kind: "4-piece set (transmission lock-ring style)", what: "Includes SRP1C, SRP2B, SRP3B and SRP5B snap ring pliers in a storage tray; listed under Transmission > Snap Ring Pliers" },
  { key: "SRPCR112", url: "https://b2b.snapon.com/productDetails/SRPCR112/2", title: "Snap-on 12 pc Snap Ring Pliers Set, red (SRPCR112)", where: SNAP_WHERE, price: 585.0, kind: "12-piece set", what: "Includes 4 straight tip, 4 45-degree tip and 4 90-degree tip in a molded case with foam insert; push-button quick-release design converts from internal to external rings. Page said backorder, estimated in stock 12/31/2026" },
];

/** Matco snap ring pliers sets and Knipex circlip pliers, read on CHECKED from matcotools.com product pages, rendered in headless Chrome. */
const MATCO: Row[] = [
  { key: "PSR132", url: "https://www.matcotools.com/catalog/product/PSR132/knipex-circlip-snap-ring-pliers-internal-45-angled-forged-tip-size-2", title: "Matco Knipex Circlip Snap-Ring Pliers, internal 45-degree angled forged tip, size 2 (PSR132)", where: "matcotools.com", price: 44.95, kind: "Single Knipex internal 45-degree plier", what: "Internal circlip pliers for installing or removing circlips in bore holes, 45-degree angled tips; bore size capacity 3/4\" to 2-23/64\"; 0.070\" tip dia.; 7\" long" },
  { key: "MST49025F", url: "https://www.matcotools.com/catalog/product/MST49025F/4-piece-convertible-fixed-tip-snap-ring-pliers-set-90", title: "Matco 4 Piece Convertible Fixed Tip Snap Ring Pliers Set, 90 degrees (MST49025F)", where: "matcotools.com", price: 89.95, kind: "4-piece set", what: "For internal and external snap rings; 0.038\", 0.047\", 0.070\" and 0.090\" tip sizes, all 90-degree tip angle. Page carried a \"Last Chance\" badge" },
  { key: "SMSTP6B", url: "https://www.matcotools.com/catalog/product/SMSTP6B/6-piece-snap-ring-pliers-set", title: "Matco 6 Piece Snap Ring Pliers Set (SMSTP6B)", where: "matcotools.com", price: 229.95, kind: "6-piece set", what: "Three of the most popular tip sizes (.038\", .047\", .070\") in straight and 90-degree angle configurations; removes and installs internal and external snap rings; blow molded case" },
  { key: "SPRC3A", url: "https://www.matcotools.com/catalog/product/SPRC3A/3-piece-snap-ring-pliers-set", title: "Matco 3 Piece Snap Ring Pliers Set (SPRC3A)", where: "matcotools.com", price: 249.95, kind: "3-piece set with interchangeable tips", what: "Three pliers (1\", 2\", 4\") for internal ring sizes 1/4\"-4\" and external ring sizes 1/8\"-4\"; flip the tab and cycle the pliers to change between internal and external; 16 pairs of interchangeable tips. Page carried a \"Last Chance\" badge" },
  { key: "SPRS12SP", url: "https://www.matcotools.com/catalog/product/SPRS12SP/12-piece-snap-ring-pliers-set-purple", title: "Matco 12 Piece Snap Ring Pliers Set, purple (SPRS12SP)", where: "matcotools.com", price: 289.95, kind: "12-piece set", what: "Four large 13\" pliers in 0.090\" tip size and two sets of four 7\" pliers in 0.067\" and 0.050\"; each set includes internal and external pliers in both 90-degree bent and straight; hardened 6150 alloy steel" },
  { key: "MST1225B", url: "https://www.matcotools.com/catalog/product/MST1225B/12-piece-snap-ring-pliers-set", title: "Matco 12 Piece Snap Ring Pliers Set (MST1225B)", where: "matcotools.com", price: 299.95, kind: "12-piece set", what: "Four tip sizes in straight, 45-degree and 90-degree angle configurations; convertible for internal and external snap rings; internal 3/8\"-3\", external 1/4\"-3-1/2\"; made in the USA" },
  { key: "SPRIE8", url: "https://www.matcotools.com/catalog/product/SPRIE8/knipex-8-piece-snap-ring-pliers-set", title: "Matco Knipex 8 Piece Snap Ring Pliers Set (SPRIE8)", where: "matcotools.com", price: 340.95, kind: "8-piece Knipex set", what: "Non-slip solid tips; four straight tips, two 90-degree angle tips and two 45-degree angle tips; includes PSR112, PSR113, PSR122, PSR132, PSR212, PSR213, PSR222 and PSR232" },
];

/** Mac Tools snap ring pliers and sets, read on CHECKED via the collection products.json (price, availability) and the product page (features, warranty). */
const MAC: Row[] = [
  { key: "PR1", url: "https://www.mactools.com/products/pr1", title: "Mac Tools Small Internal/External Replaceable Tip Retaining Ring Pliers (PR1)", where: "mactools.com", price: 54.49, kind: "Single convertible plier with replaceable tips", what: "Internal 1/4\"-1\", external 1/8\"-1\"; straight tips .023\", .039\", .047\", 90-degree bent tips .039\", .047\"; convert between internal and external with a quick flip of a switch; Limited Lifetime Warranty. Page showed Add to cart" },
  { key: "PR2K", url: "https://www.mactools.com/products/pr2k", title: "Mac Tools 2-PC. Internal/External Retaining Ring Pliers Set (PR2K)", where: "mactools.com", price: 122.99, kind: "2-piece set", what: "One small and one medium internal/external snap ring pliers; small covers internal 1/4\"-1\" and external 1/8\"-1\"; medium covers internal 3/8\"-2\" and external 1/4\"-2\"; quick flip of a switch converts internal/external. Page showed Add to cart" },
  { key: "PK4Q", url: "https://www.mactools.com/products/pk4q", title: "Mac Tools 4-PC. Quarter-Turn Convertible Straight Snap Ring Plier Set (PK4Q)", where: "mactools.com", price: 148.99, kind: "4-piece set", what: "Quarter-turn function converts pliers from internal to external mode; internal range 3/8\"-3\", external range 1/4\"-3-1/2\". Page showed Add to cart" },
  { key: "SRPS4", url: "https://www.mactools.com/products/srps4", title: "Mac Tools 4-PC. Internal/External Snap Ring Pliers (SRPS4)", where: "mactools.com", price: 179.99, kind: "4-piece set", what: "Includes 2 internal and 2 external; piano wire tips; narrow head and tips. Page said Out of Stock" },
  { key: "PK1250", url: "https://www.mactools.com/products/pk1250", title: "Mac Tools 12-PC. Quarter-Turn Retaining Ring Pliers Set (PK1250)", where: "mactools.com", price: 399.99, kind: "12-piece set", what: "Quarter-turn function converts pliers from internal to external mode; internal range 3/8\"-3\", external range 1/4\"-3-1/2\". Page showed Add to cart" },
];

/** What the seller page says for the live DB deals, read on CHECKED. */
const LIVE_SPECS: { re: RegExp; kind: string; what: string }[] = [
  { re: /46-11-a0|46 11 A0/i, kind: "Single Knipex external straight-tip plier", what: "External circlip pliers for 3 to 10 mm shafts; straight tips; black atramentized alloy steel with plastic-coated handles; 140 mm overall length (ToolNut page). Page showed available" },
  { re: /45-degree-internal|45° Angled Internal/i, kind: "Single Knipex internal 45-degree plier", what: "KC Tool SKU 4431J42; for fitting circlips into bores; 45-degree angled tips; bore size 85-140 mm; chrome vanadium steel, forged, oil-hardened; black atramentized (KC Tool page). Page showed available" },
  { re: /astro-94222|94222/i, kind: "4-piece large set", what: "Includes internal and external straight and 90-degree bent pliers; 13\" long pliers; Amazon lists the tip size as 0.90\" (2.3 mm); hardened chrome vanadium; dipped non-slip handles (Amazon listing)" },
  { re: /48-22-6539/i, kind: "9-piece convertible set", what: "Nine convertible pliers; anti-slip dial switches each plier between internal and external; tip sizes .038\", .047\", .070\"; tip angles 18, 45 and 90 degrees; fixed tips; adaptable storage rack; Limited Lifetime Warranty (ToolNut page). Page showed available" },
];

const isSnapRing = (d: Deal) => /snap[- ]?ring|circlip|retaining ring/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function SnapRingPliers() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isSnapRing).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const spec = (d: Deal) => LIVE_SPECS.find((s) => s.re.test(d.slug) || s.re.test(d.title));
  const find = (re: RegExp) => tools.find((d) => re.test(d.slug + " " + d.title));
  const knxExt = find(/46-11-a0|46 11 A0/i);
  const knxInt = find(/45-degree-internal|45° Angled Internal/i);
  const astro = find(/94222/i);
  const milw = find(/48-22-6539/i);
  const t = (k: string) => [...SNAPON, ...MATCO, ...MAC].find((r) => r.key === k)!;
  const gap = (truck: number, online: number, name: string) =>
    truck > online ? <>{usd(truck - online)} more than the {name}</> : truck < online ? <>{usd(online - truck)} less than the {name}</> : <>the same as the {name}</>;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Snap ring pliers for mechanics: what circlip pliers and sets cost online vs on the truck</h1>
        <p className="mt-3 max-w-3xl">
          Snap ring pliers (also called circlip or retaining ring pliers) come as single pliers and as sets, and internal and external rings need different jaws. Below {tools.length === 1 ? "is the 1 snap ring plier deal" : <>are the {tools.length} snap ring plier deals</>} we track right now{tools.length ? <>, prices last checked {checkedOn} on the seller&apos;s own page</> : null}, next to Snap-on, Matco and Mac Tools snap ring pliers and sets read from their own sites on {CHECKED}.
        </p>
      </header>

      <TopSignup source="seo-top-snap-ring-pliers" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live snap ring plier deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No snap ring plier deals are live right now. <Link className="text-safety-400 hover:underline" href="/c/specialty">See specialty tool deals</Link>.</p>}
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Snap ring plier prices, today</h2>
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
              {[...SNAPON, ...MATCO, ...MAC].map((m) => (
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
          Live deals come from our deals database. Snap-on prices are the public list prices on the Snap-on Industrial site (b2b.snapon.com), Matco prices are from matcotools.com, and Mac Tools prices are from mactools.com, all read {CHECKED}; they can change, and the price on a truck can differ from the website. These are not all the same thing: some are single pliers, some are sets, and piece counts, tip sizes and tip angles differ. Check what each one includes before you compare.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {milw && (
            <li><strong className="text-white">The 9-piece convertible set vs truck-brand sets.</strong> ToolNut lists the Milwaukee 48-22-6539 9-piece snap ring pliers set at {usd(milw.sale_price)}{milw.list_price ? <> (their compare-at is {usd(milw.list_price)})</> : null}, with .038&quot;, .047&quot; and .070&quot; tips in 18, 45 and 90 degree angles. Snap-on&apos;s 5 pc SRPCR105 lists at {usd(t("SRPCR105").price)}, {gap(t("SRPCR105").price, milw.sale_price, "Milwaukee set")}, and its 7 pc SRPCR107 at {usd(t("SRPCR107").price)}, {gap(t("SRPCR107").price, milw.sale_price, "Milwaukee set")} (backorder). Matco&apos;s 6 piece SMSTP6B is {usd(t("SMSTP6B").price)}, {gap(t("SMSTP6B").price, milw.sale_price, "Milwaukee set")}. Matco&apos;s 4 piece MST49025F, all 90-degree tips, is {usd(t("MST49025F").price)}, {gap(t("MST49025F").price, milw.sale_price, "Milwaukee set")}. Mac Tools&apos; 4-PC PK4Q is {usd(t("PK4Q").price)}, {gap(t("PK4Q").price, milw.sale_price, "Milwaukee set")}, and its 2-PC PR2K is {usd(t("PR2K").price)}, {gap(t("PR2K").price, milw.sale_price, "Milwaukee set")}.</li>
          )}
          {milw && (
            <li><strong className="text-white">12-piece sets cost more on every truck site we read.</strong> Snap-on&apos;s 12 pc SRPCR112 lists at {usd(t("SRPCR112").price)}, Matco&apos;s 12 piece sets are {usd(t("SPRS12SP").price)} (SPRS12SP) and {usd(t("MST1225B").price)} (MST1225B), and Mac Tools&apos; 12-PC PK1250 is {usd(t("PK1250").price)}. Matco&apos;s Knipex 8 piece set SPRIE8 is {usd(t("SPRIE8").price)}.</li>
          )}
          {astro && (
            <li><strong className="text-white">The Astro set is for large rings.</strong> Amazon lists the Astro Pneumatic 94222 13&quot; 4-piece internal/external set at {usd(astro.sale_price)}{astro.list_price ? <> (compare-at {usd(astro.list_price)})</> : null}, with internal and external straight and 90-degree bent pliers. The truck-brand 4-piece sets we read are different tools: Mac Tools SRPS4 at {usd(t("SRPS4").price)} (out of stock), Matco MST49025F at {usd(t("MST49025F").price)}, Mac PK4Q at {usd(t("PK4Q").price)} and Snap-on SRP400B at {usd(t("SRP400B").price)}, which is a transmission lock-ring style set.</li>
          )}
          {knxInt && (
            <li><strong className="text-white">Single Knipex pliers.</strong> KC Tool lists the Knipex 45-degree internal circlip pliers for 85-140 mm bores at {usd(knxInt.sale_price)}{knxInt.list_price ? <> (their compare-at is {usd(knxInt.list_price)})</> : null}. Matco sells Knipex circlip pliers too; its internal 45-degree size 2 (PSR132) is {usd(t("PSR132").price)}, but Matco lists that one for 3/4&quot; to 2-23/64&quot; bores, so it is a different size, not the same plier.</li>
          )}
          {knxExt && (
            <li><strong className="text-white">The small external Knipex is the lowest price here.</strong> ToolNut lists the Knipex 46 11 A0 external straight-tip circlip pliers for 3-10 mm shafts at {usd(knxExt.sale_price)}{knxExt.list_price ? <> (their compare-at is {usd(knxExt.list_price)})</> : null}. Single convertible truck-brand pliers we read: Snap-on SRPCR3800 {usd(t("SRPCR3800").price)} and Mac Tools PR1 {usd(t("PR1").price)}. Those are convertible internal/external pliers for bigger ranges, so they are not the same tool.</li>
          )}
          <li><strong className="text-white">Warranty lines we saw.</strong> ToolNut lists a Limited Lifetime Warranty on the Milwaukee 48-22-6539 set. Mac Tools lists a Limited Lifetime Warranty on the PR1.</li>
        </ul>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Internal or external?</strong> Internal rings sit in a bore and external rings sit on a shaft. Convertible pliers switch between the two; dedicated pliers do one job.</li>
          <li><strong className="text-white">Match the tip size and angle.</strong> Sets list tip sizes such as .038&quot;, .047&quot; and .070&quot; and angles such as straight, 45 and 90 degrees. Buy for the rings and the access you actually see.</li>
          <li><strong className="text-white">One plier or a set?</strong> If you only hit one size now and then, a single plier may be enough. If you do transmissions, axles or bearings often, a set saves hunting.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/knipex-vs-tool-truck-pliers">Knipex vs tool truck pliers</Link>, <Link className="text-safety-400 hover:underline" href="/c/specialty">specialty tool deals</Link>, <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online deals: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Seller details read {CHECKED} from ToolNut, KC Tool and Amazon product pages.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {[...SNAPON, ...MATCO, ...MAC].map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Prices can change; the price on a truck can differ from the website.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-snap-ring-pliers" />
    </article>
  );
}
