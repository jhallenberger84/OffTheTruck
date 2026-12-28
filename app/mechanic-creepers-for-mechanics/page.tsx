import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/mechanic-creepers-for-mechanics";
export const metadata: Metadata = {
  title: "Mechanic creepers for mechanics: Hazet 195N-3 creeper seat price vs Snap-on, Matco and Mac Tools",
  description:
    "What does a mechanic's creeper cost online vs on the truck? The live Hazet 195N-3 creeper (converts from a seat to a creeper) next to Snap-on creepers and creeper seats (JCW62BL, JCW67BL, JCW80ABL, JCWDCCBL), Matco creepers and creeper seats (SEC6, MCR3, LOWCZ450A, MTCV6ADJ, CSS2N1) and Mac Tools creepers (CR921, CR400SPI, CR3000Z, CR189VR). Prices read from each seller's own page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 20, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; kind: string; what: string };

const SNAP_WHERE = "b2b.snapon.com (Snap-on Industrial list price)";

/** Snap-on creepers, read on CHECKED from the Snap-on Industrial site (b2b.snapon.com, public list price), rendered in headless Chrome. */
const SNAPON: Row[] = [
  { key: "JCW62BL", url: "https://b2b.snapon.com/productDetails/JCW62BL/2", title: "Snap-on Standard Creeper, black (JCW62BL)", where: SNAP_WHERE, price: 372.0, kind: "Flat creeper", what: "Flat-oval tubing; solid plywood core; fully padded with high-density 80 lb foam; heavy-duty vinyl cover; 40\" L x 17\" W x 4\" H; six 2-1/2\" casters. Page said the requested quantity is not currently available, estimated in stock 12/20/2026" },
  { key: "JCW67BL", url: "https://b2b.snapon.com/productDetails/JCW67BL/2", title: "Snap-on Flat-Oval Adjustable Creeper, black (JCW67BL)", where: SNAP_WHERE, price: 390.0, kind: "Adjustable flat creeper", what: "Hinge mechanism allows one-handed height adjustment; four-position headrest; 40\" L x 17\" W x 4\" H; six 2-1/2\" casters. Page said the requested quantity is not currently available, estimated in stock 12/20/2026" },
  { key: "JCW80ABL", url: "https://b2b.snapon.com/productDetails/JCW80ABL/2", title: "Snap-on Creeper Seat, black (JCW80ABL)", where: SNAP_WHERE, price: 251.0, kind: "Creeper seat", what: "Integrated storage drawer and parts tray; 16-gauge, 1\" steel frame; high-density foam pad; overall 14-1/4\" L x 19\" W x 15\" H; seat 10\" L x 14-1/4\" W. Page said backorder, estimated in stock 12/28/2026" },
  { key: "JCWDCCBL", url: "https://b2b.snapon.com/productDetails/JCWDCCBL/2", title: "Snap-on Hi/Lo Convertible Creeper, black (JCWDCCBL)", where: SNAP_WHERE, price: 595.0, kind: "Hi/lo convertible creeper", what: "Convertible creeper for high- or low-clearance vehicles; pad and casters switch from high to low position with no tools; low ride height 4\" with 3/4\" ground clearance, high ride height 9\" with 5-1/2\" ground clearance; four-position headrest; four 3\" casters; 40\" L x 25\" W x 5\" H. Page said backorder, estimated in stock 12/31/2026" },
];

/** Matco creepers and creeper seats, read on CHECKED from matcotools.com product pages. */
const MATCO: Row[] = [
  { key: "SEC6", url: "https://www.matcotools.com/catalog/product/SEC6/silver-eagle-heavy-duty-padded-mechanic-creeper-with-fixed-headrest", title: "Matco Silver Eagle Padded Mechanic Creeper, fixed headrest (SEC6)", where: "matcotools.com", price: 129.95, kind: "Flat creeper", what: "Low profile design; padded black tubular powder coated frame with fixed headrest; both sides knocked out for easy access; six 2-1/2\" casters; 40\" L x 18\" W x 5.75\" H, 17 lbs; 300 lb maximum" },
  { key: "MCR3", url: "https://www.matcotools.com/catalog/product/MCR3/38-heavy-duty-mechanic-inline-skate-creeper-red", title: "Matco 38\" Heavy-Duty Mechanic Inline Skate Creeper, red (MCR3)", where: "matcotools.com", price: 182.95, kind: "Plastic creeper", what: "Inline skate rollers in steel bushings molded into the body; blow-molded one-piece high-density polyethylene; surface resistant to solvents, greases and fuels; 300 lb maximum; 38\" long, 17.5\" wide, 4\" high; 2-1/2\" wheels" },
  { key: "CSS2N1", url: "https://www.matcotools.com/catalog/product/CSS2N1/matco-2-in-1-creeper-seat-stool", title: "Matco 2-in-1 Creeper Seat Stool (CSS2N1)", where: "matcotools.com", price: 184.95, kind: "Creeper seat / stool", what: "Functions as both a rolling seat and a built-in stool; anti-slip steel tread plate on the stool; tool tray; not adjustable; height 16.5\" to 18\"; 25 lbs; 400 lb maximum" },
  { key: "LOWCZ450A", url: "https://www.matcotools.com/catalog/product/LOWCZ450A/matco-low-profile-z-foldable-creeper", title: "Matco Low Profile Z Foldable Creeper (LOWCZ450A)", where: "matcotools.com", price: 219.95, kind: "Foldable creeper / seat", what: "Z fold design for storage and transport; fully upholstered pad; reinforced steel frame; 3\" polyurethane wheels; height in the seating position 13.77\"; product height 4.7\"; 1.5\" ground clearance; 36 lbs; 450 lb maximum" },
  { key: "MTCV6ADJ", url: "https://www.matcotools.com/catalog/product/mtcv6adj/40-adjustable-headrest-creeper-red", title: "Matco 40\" Adjustable Headrest Creeper, red (MTCV6ADJ)", where: "matcotools.com", price: 260.95, kind: "Adjustable flat creeper", what: "Fully padded with heavy-duty vinyl, powder coated frame; six 2-1/2\" oil resistant rollers with full bearings; 17\" x 40\"; 570 lb capacity; 1-1/4\" ground clearance" },
];

/** Mac Tools creepers, read on CHECKED via product .js (price, availability) and the product page (features, warranty). */
const MAC: Row[] = [
  { key: "CR921", url: "https://www.mactools.com/products/cr921", title: "Mac Tools 38\" Plastic Creeper, red (CR921)", where: "mactools.com", price: 172.99, kind: "Plastic creeper", what: "Resistant to solvents, grease and fuels; 7/8\" ground clearance; Limited Lifetime Warranty. Page showed Add to cart" },
  { key: "CR400SPI", url: "https://www.mactools.com/products/cr400spi", title: "Mac Tools 40\" Spider Creeper (CR400SPI)", where: "mactools.com", price: 223.49, kind: "Low-profile creeper", what: "40\" heavy-duty creeper; 1/2\" ground clearance with 2\" minimum height for work beneath low-profile vehicles; 1 Year Warranty. Page showed Add to cart" },
  { key: "CR3000Z", url: "https://www.mactools.com/products/cr3000z", title: "Mac Tools Folding Z-Creeper/Creeper Seat (CR3000Z)", where: "mactools.com", price: 223.49, kind: "Foldable creeper / seat", what: "Full size 40\" creeper converts to a sturdy 18\" padded seat in seconds; 3/4\" wide powder-coated frame; six 3\" polyurethane wheels; weighs 19 lbs; 3\" ground clearance; 1 Year Warranty. Page showed Add to cart" },
  { key: "CR189VR", url: "https://www.mactools.com/products/cr189vr", title: "Mac Tools Padded Steel Creeper, red (CR189VR)", where: "mactools.com", price: 238.99, kind: "Padded steel creeper", what: "570 lbs weight capacity; six 2-1/2\" poly casters; 1 Year Warranty. Page said Out of Stock" },
];

/** What the seller page says for the live DB deals, read on CHECKED. */
const LIVE_SPECS: { re: RegExp; kind: string; what: string }[] = [
  { re: /195N-3/i, kind: "Creeper that converts to a seat", what: "Convenient for working on and underneath the vehicle; loading capacity up to 150 kg, lying or sitting; tubular steel frame with 2.4 mm material thickness; six 2.5\" castors; easily converts from a pneumatic chair to a creeper; cushioned, easy-to-clean recline surface; seat height 420 mm; seat surface 300 x 310 mm; flat dimensions 700 x 455 mm (KC Tool page). Page said in stock" },
];

const isCreeper = (d: Deal) => /creeper/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function MechanicCreepers() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isCreeper).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const spec = (d: Deal) => LIVE_SPECS.find((s) => s.re.test(d.slug) || s.re.test(d.title));
  const hazet = tools.find((d) => /195N-3/i.test(d.slug + d.title));
  const t = (k: string) => [...SNAPON, ...MATCO, ...MAC].find((r) => r.key === k)!;
  const gap = (truck: number, online: number) =>
    truck > online ? <>{usd(truck - online)} more than the Hazet</> : truck < online ? <>{usd(online - truck)} less than the Hazet</> : <>the same as the Hazet</>;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Mechanic creepers for mechanics: what a creeper or creeper seat costs online vs on the truck</h1>
        <p className="mt-3 max-w-3xl">
          A creeper is one of those things you use every day, so it is worth knowing what it costs in more than one place. Below {tools.length === 1 ? "is the 1 creeper deal" : <>are the {tools.length} creeper deals</>} we track right now{tools.length ? <>, prices last checked {checkedOn} on the seller&apos;s own page</> : null}, next to Snap-on, Matco and Mac Tools creepers and creeper seats read from their own sites on {CHECKED}.
        </p>
      </header>

      <TopSignup source="seo-top-mechanic-creepers" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live creeper deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No creeper deals are live right now. <Link className="text-safety-400 hover:underline" href="/c/storage">See tool storage deals</Link>.</p>}
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Creeper prices, today</h2>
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
          Live deals come from our deals database. Snap-on prices are the public list prices on the Snap-on Industrial site (b2b.snapon.com), Matco prices are from matcotools.com, and Mac Tools prices are from mactools.com, all read {CHECKED}; they can change, and the price on a truck can differ from the website. These are not all the same kind of creeper: some are flat creepers, some are plastic, and some fold or convert into a seat. Check what each one does before you compare.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {hazet && (
            <li><strong className="text-white">The Hazet is a seat that turns into a creeper.</strong> KC Tool lists the Hazet 195N-3 at {usd(hazet.sale_price)}{hazet.list_price ? <> (their compare-at is {usd(hazet.list_price)})</> : null}, and says it &quot;easily converts from a pneumatic chair to creeper&quot;, with a loading capacity up to 150 kg, lying or sitting. The closest truck-brand matches by function are the foldable creeper seats: Mac Tools&apos; CR3000Z Folding Z-Creeper/Creeper Seat at {usd(t("CR3000Z").price)}, {gap(t("CR3000Z").price, hazet.sale_price)}, and Matco&apos;s LOWCZ450A Low Profile Z Foldable Creeper at {usd(t("LOWCZ450A").price)}, {gap(t("LOWCZ450A").price, hazet.sale_price)}. Snap-on&apos;s JCWDCCBL is also called convertible, but its page describes switching between high and low ride heights, not turning into a seat; it lists at {usd(t("JCWDCCBL").price)}, {gap(t("JCWDCCBL").price, hazet.sale_price)}.</li>
          )}
          {hazet && (
            <li><strong className="text-white">Flat creepers: some truck-brand ones cost less.</strong> Matco&apos;s SEC6 Silver Eagle padded creeper is {usd(t("SEC6").price)}, {gap(t("SEC6").price, hazet.sale_price)}. Mac Tools&apos; CR921 38&quot; plastic creeper is {usd(t("CR921").price)}, {gap(t("CR921").price, hazet.sale_price)}, and Matco&apos;s MCR3 38&quot; plastic inline skate creeper is {usd(t("MCR3").price)}, {gap(t("MCR3").price, hazet.sale_price)}. Mac Tools&apos; CR400SPI 40&quot; Spider Creeper is {usd(t("CR400SPI").price)}, {gap(t("CR400SPI").price, hazet.sale_price)}, and the CR189VR Padded Steel Creeper is {usd(t("CR189VR").price)}, {gap(t("CR189VR").price, hazet.sale_price)} (its page said Out of Stock). Matco&apos;s MTCV6ADJ 40&quot; adjustable headrest creeper is {usd(t("MTCV6ADJ").price)}, {gap(t("MTCV6ADJ").price, hazet.sale_price)}.</li>
          )}
          {hazet && (
            <li><strong className="text-white">Snap-on lists higher.</strong> The Snap-on JCW62BL Standard Creeper lists at {usd(t("JCW62BL").price)}, {gap(t("JCW62BL").price, hazet.sale_price)}, and the JCW67BL adjustable creeper at {usd(t("JCW67BL").price)}, {gap(t("JCW67BL").price, hazet.sale_price)}. Snap-on&apos;s JCW80ABL creeper seat, which is a rolling seat with a drawer, lists at {usd(t("JCW80ABL").price)}, {gap(t("JCW80ABL").price, hazet.sale_price)}. Matco&apos;s CSS2N1 2-in-1 creeper seat stool is {usd(t("CSS2N1").price)}, {gap(t("CSS2N1").price, hazet.sale_price)}.</li>
          )}
          <li><strong className="text-white">Check the weight rating.</strong> KC Tool lists the Hazet for up to 150 kg. Matco lists 300 lbs for the SEC6 and MCR3, 400 lbs for the CSS2N1, 450 lbs for the LOWCZ450A and 570 lbs for the MTCV6ADJ. Mac Tools lists 570 lbs for the CR189VR.</li>
          <li><strong className="text-white">Warranty lines differ.</strong> Mac Tools lists a Limited Lifetime Warranty on the CR921 plastic creeper and a 1 Year Warranty on the CR400SPI, CR3000Z and CR189VR.</li>
        </ul>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Lie down or sit?</strong> If you spend time at the wheel or in the engine bay sitting, a creeper that converts to a seat, or a creeper seat, may fit better than a flat creeper.</li>
          <li><strong className="text-white">Low cars or lifted trucks?</strong> Ground clearance and ride height matter. Mac Tools lists 7/8&quot; clearance on the CR921 and Snap-on lists low and high ride heights on the JCWDCCBL.</li>
          <li><strong className="text-white">Storage space.</strong> Foldable creepers like the Mac CR3000Z and Matco LOWCZ450A are made to fold for storage and transport.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/b/hazet">Hazet deals</Link>, <Link className="text-safety-400 hover:underline" href="/hazet-vs-tool-truck-tools">Hazet vs tool truck prices</Link>, <Link className="text-safety-400 hover:underline" href="/tool-carts-and-storage-for-mechanics">tool carts and storage</Link>, <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online deals: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Hazet 195N-3 details from KC Tool&apos;s product page, read {CHECKED}.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {[...SNAPON, ...MATCO, ...MAC].map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Prices can change; the price on a truck can differ from the website.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-mechanic-creepers" />
    </article>
  );
}
