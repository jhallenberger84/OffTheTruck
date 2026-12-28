import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/hazet-torque-wrenches-for-mechanics";
export const metadata: Metadata = {
  title: "Hazet torque wrenches for mechanics: hex-bit, insert and ratchet-head prices vs Snap-on, Matco and Mac Tools",
  description:
    "What does a Hazet torque wrench cost, including the 5108B-3CT for 1/4 inch hex bits? Live Hazet torque wrench deals at KC Tool next to Snap-on torque screwdrivers and interchangeable-head bodies, Matco torque wrenches and Mac Tools hex torque screwdrivers and torque wrenches. Prices read from each seller's own page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 24, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; kind: string; what: string };

const SNAP_WHERE = "b2b.snapon.com (Snap-on Industrial list price)";

/** Snap-on torque screwdrivers and interchangeable-head torque wrench bodies, read on CHECKED from the Snap-on Industrial site (b2b.snapon.com, public list price), rendered in headless Chrome. */
const SNAPON: Row[] = [
  { key: "QDRIVER3", url: "https://b2b.snapon.com/productDetails/QDRIVER3/2", title: "Snap-on Adjustable Torque Screwdriver (QDRIVER3)", where: SNAP_WHERE, price: 318.0, kind: "1/4\" hex bit torque screwdriver, 3-15 in-lb", what: "Page says the driver \"accepts all standard 1/4\\\" hex screwdriver bits\"; cam-over clutch free-wheels 90° at the set torque; accuracy ±6% clockwise; magnetic bit retention. Page said available in stock" },
  { key: "QDRIVER4", url: "https://b2b.snapon.com/productDetails/QDRIVER4/2", title: "Snap-on Adjustable Torque Screwdriver (QDRIVER4)", where: SNAP_WHERE, price: 348.0, kind: "1/4\" hex bit torque screwdriver, 5-40 in-lb", what: "Accepts standard 1/4\" hex screwdriver bits; cam-over clutch free-wheels 90° at the set torque; accuracy ±6% clockwise. Page said available in stock" },
  { key: "QDRIVER2", url: "https://b2b.snapon.com/productDetails/QDRIVER2/2", title: "Snap-on Adjustable Torque Screwdriver (QDRIVER2)", where: SNAP_WHERE, price: 327.0, kind: "1/4\" hex bit torque screwdriver, 20-100 in-oz", what: "Accepts standard 1/4\" hex screwdriver bits; cam-over clutch; accuracy ±6% clockwise. Page said backorder, estimated in stock 01/05/2027" },
  { key: "QDRIVER4NM", url: "https://b2b.snapon.com/productDetails/QDRIVER4NM/2", title: "Snap-on Adjustable Torque Screwdriver (QDRIVER4NM)", where: SNAP_WHERE, price: 362.0, kind: "1/4\" hex bit torque screwdriver, 50-450 N·cm", what: "Accepts standard 1/4\" hex screwdriver bits; cam-over clutch; accuracy ±6% clockwise. Page said backorder, estimated in stock 01/26/2027" },
  { key: "QDRIVER3A", url: "https://b2b.snapon.com/productDetails/QDRIVER3A/2", title: "Snap-on 1/4\" Drive Adjustable Torque Screwdriver (QDRIVER3A)", where: SNAP_WHERE, price: 288.0, kind: "1/4\" square drive torque screwdriver, 3-15 in-lb", what: "Page says the 1/4\" square drive end \"complements earlier QDRIVER models with 1/4\\\" hex bit holders\", so this one is not itself a hex bit holder; accuracy within ±6% clockwise. Page said backorder, estimated in stock 01/26/2027" },
  { key: "QC1I200", url: "https://b2b.snapon.com/productDetails/QC1I200/2", title: "Snap-on Torque Wrench Body, Adjustable (QC1I200)", where: SNAP_WHERE, price: 394.0, kind: "interchangeable-head body, 4-200 in-lb", what: "Takes interchangeable heads (ratcheting, fixed or open-end); push of the locking pin for quick change; QC series accurate to ±4% clockwise and ±6% counterclockwise. Page said available in stock" },
  { key: "QC2I75", url: "https://b2b.snapon.com/productDetails/QC2I75/2", title: "Snap-on Torque Wrench Body, Adjustable (QC2I75)", where: SNAP_WHERE, price: 348.0, kind: "interchangeable-head body, 5-75 ft-lb", what: "Takes interchangeable heads; QC series accurate to ±4% clockwise and ±6% counterclockwise. Page said backorder, estimated in stock 01/14/2027" },
  { key: "QD2IN50A", url: "https://b2b.snapon.com/productDetails/QD2IN50A/2", title: "Snap-on Torque Wrench Body, Adjustable Dual Scale (QD2IN50A)", where: SNAP_WHERE, price: 376.0, kind: "interchangeable-head body, 10-50 N·m", what: "Plug-and-play interchangeable heads; push buttons for quick release of the head; molded storage case; certificate of calibration. Page said backorder, estimated in stock 01/05/2027" },
  { key: "QD2IN100A", url: "https://b2b.snapon.com/productDetails/QD2IN100A/2", title: "Snap-on Torque Wrench Body, Adjustable Dual Scale (QD2IN100A)", where: SNAP_WHERE, price: 405.0, kind: "interchangeable-head body, 20-100 N·m", what: "Plug-and-play interchangeable heads; push buttons for quick release of the head; molded storage case; certificate of calibration. Page said backorder, estimated in stock 01/26/2027" },
  { key: "QD3IN200B", url: "https://b2b.snapon.com/productDetails/QD3IN200B/2", title: "Snap-on Torque Wrench Body, Adjustable Dual Range (QD3IN200B)", where: SNAP_WHERE, price: 434.0, kind: "interchangeable-head body, 40-200 N·m", what: "Plug-and-play interchangeable heads; push buttons for quick release of the head; molded storage case; certificate of calibration. Page said available in stock" },
  { key: "QD1RN25B", url: "https://b2b.snapon.com/productDetails/QD1RN25B/2", title: "Snap-on 1/4\" Drive Newton Meter Adjustable Click-Type Fixed Ratchet Torque Wrench (QD1RN25B)", where: SNAP_WHERE, price: 441.0, kind: "1/4\" ratchet head, 5-25 N·m", what: "Listed under Snap-on's microadjustable torque wrenches (N·m)" },
  { key: "QD2R100A", url: "https://b2b.snapon.com/productDetails/QD2R100A/2", title: "Snap-on 3/8\" Drive SAE Adjustable Click-Type Fixed Ratchet Torque Wrench (QD2R100A)", where: SNAP_WHERE, price: 477.0, kind: "3/8\" ratchet head, 20-100 ft-lb", what: "Listed under Snap-on's microadjustable torque wrenches (ft-lb)" },
  { key: "QD3R250A", url: "https://b2b.snapon.com/productDetails/QD3R250A/2", title: "Snap-on 1/2\" Drive SAE Adjustable Click-Type Fixed Ratchet Torque Wrench (QD3R250A)", where: SNAP_WHERE, price: 515.0, kind: "1/2\" ratchet head, 50-250 ft-lb", what: "Listed under Snap-on's microadjustable torque wrenches (ft-lb)" },
];

/** Matco torque wrenches, read on CHECKED from matcotools.com product pages. */
const MATCO: Row[] = [
  { key: "TRA50K", url: "https://www.matcotools.com/catalog/product/tra50k/1-4-drive-fixed-10-50-in-lbs-torque-wrench", title: "Matco 1/4\" Drive Fixed 10-50 in. lbs. Torque Wrench (TRA50K)", where: "matcotools.com", price: 389.95, kind: "1/4\" ratchet head, 10-50 in-lb", what: "72-tooth teardrop reversible ratchet head; audible click and/or impulse; accuracy 3% CW, 5% CCW; blow molded case" },
  { key: "TRA200K", url: "https://www.matcotools.com/catalog/product/tra200k/1-4-drive-fixed-40-200-in-lbs-torque-wrench", title: "Matco 1/4\" Drive Fixed 40-200 in. lbs. Torque Wrench (TRA200K)", where: "matcotools.com", price: 389.95, kind: "1/4\" ratchet head, 40-200 in-lb", what: "Accuracy 3% CW, 5% CCW" },
  { key: "TRA200FK", url: "https://www.matcotools.com/catalog/product/tra200fk/1-4-drive-flex-40-200-in-lbs-torque-wrench", title: "Matco 1/4\" Drive Flex 40-200 in. lbs. Torque Wrench (TRA200FK)", where: "matcotools.com", price: 389.95, kind: "1/4\" flex ratchet head, 40-200 in-lb", what: "Accuracy 3% CW, 5% CCW" },
  { key: "TRB250K", url: "https://www.matcotools.com/catalog/product/trb250k/3-8-drive-fixed-50-250-in-lbs-torque-wrench", title: "Matco 3/8\" Drive Fixed 50-250 in. lbs. Torque Wrench (TRB250K)", where: "matcotools.com", price: 389.95, kind: "3/8\" ratchet head, 50-250 in-lb", what: "Accuracy 3% CW, 5% CCW" },
  { key: "TRB75FK", url: "https://www.matcotools.com/catalog/product/trb75fk/3-8-drive-flex-15-75-ft-lbs-torque-wrench", title: "Matco 3/8\" Drive Flex 15-75 ft. lbs. Torque Wrench (TRB75FK)", where: "matcotools.com", price: 439.95, kind: "3/8\" flex ratchet head, 15-75 ft-lb", what: "Accuracy 3% CW, 5% CCW" },
  { key: "TRB100K", url: "https://www.matcotools.com/catalog/product/trb100k/3-8-drive-fixed-20-100-ft-lbs-torque-wrench", title: "Matco 3/8\" Drive Fixed 20-100 ft. lbs. Torque Wrench (TRB100K)", where: "matcotools.com", price: 424.95, kind: "3/8\" ratchet head, 20-100 ft-lb", what: "Accuracy 3% CW, 5% CCW" },
  { key: "TSB100F72", url: "https://www.matcotools.com/catalog/product/tsb100f72/3-8-drive-72-tooth-split-beam-20-100-ft-lbs-flex-head-torque-wrench", title: "Matco 3/8\" Drive 72 Tooth Split Beam 20-100 ft. lbs. Flex Head Torque Wrench (TSB100F72)", where: "matcotools.com", price: 344.95, kind: "3/8\" split beam, flex head, 20-100 ft-lb", what: "Split-beam design eliminates the need to reset to zero when not in use; accuracy meets or exceeds ASME B107.14M ±4% CW" },
  { key: "TRC250K", url: "https://www.matcotools.com/catalog/product/trc250k/1-2-drive-fixed-50-250-ft-lbs-torque-wrench", title: "Matco 1/2\" Drive Fixed 50-250 ft. lbs. Torque Wrench (TRC250K)", where: "matcotools.com", price: 479.95, kind: "1/2\" ratchet head, 50-250 ft-lb", what: "72-tooth teardrop reversible ratchet head; accuracy 3% CW, 5% CCW; blow molded case" },
  { key: "DTW20FA", url: "https://www.matcotools.com/catalog/product/dtw20fa/1-4-digital-torque-wrench", title: "Matco 1/4\" Digital Torque Wrench (DTW20FA)", where: "matcotools.com", price: 706.95, kind: "1/4\" digital, flex head, 1-20 ft-lb", what: "Torque, angle, torque-then-angle measurement; nine preset modes; one AA battery" },
];

/** Mac Tools torque tools, read on CHECKED from mactools.com product pages. */
const MAC: Row[] = [
  { key: "TSM4-22", url: "https://www.mactools.com/products/tsm4-22", title: "Mac Tools 1/4\" Hex Torque Screwdriver 4-22 in-lbs. (TSM4-22)", where: "mactools.com", price: 268.99, kind: "1/4\" hex bit torque screwdriver, 4-22 in-lb", what: "Hexagon socket drive for 1/4\" bits; one-way drivers, clockwise operation; accuracy exceeds ISO 6789 specified performance of +/-6%; includes MTSA 1/4\" adapter for sockets; 1 Year Warranty. Page listed it as out of stock" },
  { key: "TSM16-88", url: "https://www.mactools.com/products/tsm16-88", title: "Mac Tools 1/4\" Hex Torque Screwdriver 16-88 in-lbs. (TSM16-88)", where: "mactools.com", price: 279.49, kind: "1/4\" hex bit torque screwdriver, 16-88 in-lb", what: "Hexagon socket drive for 1/4\" bits; one-way drivers, clockwise operation; accuracy exceeds ISO 6789 specified performance of +/-6%; includes MTSA 1/4\" adapter for sockets; 1 Year Warranty. Page listed it as out of stock" },
  { key: "TWM50", url: "https://www.mactools.com/products/twm50", title: "Mac Tools 1/4\" Drive Round-Head Micro-Adjustable Torque Wrench 10-50 in-lbs. (TWM50)", where: "mactools.com", price: 385.99, kind: "1/4\" round head, 10-50 in-lb", what: "Micrometer (click); 1 Year Warranty" },
  { key: "TWM200A", url: "https://www.mactools.com/products/twm200a", title: "Mac Tools 1/4\" Drive Round-Head Micro-Adjustable Torque Wrench 30-200 in-lbs. (TWM200A)", where: "mactools.com", price: 380.99, kind: "1/4\" round head, 30-200 in-lb", what: "Micrometer (click); +/-4% clockwise; 1 Year Warranty" },
  { key: "TWM265IDA", url: "https://www.mactools.com/products/twm265ida", title: "Mac Tools Torque Wrench, Electronic (TWM265IDA)", where: "mactools.com", price: 482.49, kind: "electronic, flexible head, 1.25-22 ft-lb", what: "LED readout and audible beep; +/- 2% clockwise, +/- 3% counter clockwise; 1 Year Warranty" },
  { key: "TWX80FC", url: "https://www.mactools.com/products/twx80fc", title: "Mac Tools Torque Wrench, Micrometer (TWX80FC)", where: "mactools.com", price: 461.99, kind: "micrometer, reversible ratchet head, 10-80 ft-lb", what: "Reversible ratchet head; +/-4% clockwise, +/-6% counterclockwise; 1 Year Warranty" },
  { key: "TWXF75", url: "https://www.mactools.com/products/twxf75", title: "Mac Tools 3/8\" Drive Flex Round-Head Micro-Adjustable Torque Wrench 5-75 ft-lbs. (TWXF75)", where: "mactools.com", price: 399.99, kind: "3/8\" flex round head, 5-75 ft-lb", what: "Micrometer (click); +/-4% clockwise; 17° flex each direction; 1 Year Warranty" },
  { key: "TWX100P", url: "https://www.mactools.com/products/twx100p", title: "Mac Tools Split Beam Torque Wrench (TWX100P)", where: "mactools.com", price: 426.49, kind: "split beam, 20-100 ft-lb", what: "All steel construction; blow-molded case; +/-4% clockwise; 1 Year Warranty" },
  { key: "TWX100FC", url: "https://www.mactools.com/products/twx100fc", title: "Mac Tools Torque Wrench, Micrometer (TWX100FC)", where: "mactools.com", price: 471.99, kind: "micrometer, reversible ratchet head, 20-100 ft-lb", what: "Reversible ratchet head; +/-4% clockwise, +/-6% counterclockwise; 1 Year Warranty" },
  { key: "TWXF100", url: "https://www.mactools.com/products/twxf100", title: "Mac Tools 3/8\" Drive Flex Round-Head Micro-Adjustable Torque Wrench 10-100 ft-lbs. (TWXF100)", where: "mactools.com", price: 441.99, kind: "3/8\" flex round head, 10-100 ft-lb", what: "Micrometer (click); +/-4% clockwise; 1 Year Warranty" },
  { key: "TWV250P", url: "https://www.mactools.com/products/twv250p", title: "Mac Tools Split Beam Torque Wrench (TWV250P)", where: "mactools.com", price: 466.99, kind: "split beam, flex head, 40-250 ft-lb", what: "Flex head; blow-molded case; +/-4% clockwise; 1 Year Warranty" },
  { key: "TWVF250", url: "https://www.mactools.com/products/twvf250", title: "Mac Tools 1/2\" Drive Flex Round-Head Micro-Adjustable Torque Wrench 30-250 ft-lbs. (TWVF250)", where: "mactools.com", price: 482.49, kind: "1/2\" flex round head, 30-250 ft-lb", what: "Micrometer (click); +/-4% clockwise; 1 Year Warranty" },
  { key: "TWV150FC", url: "https://www.mactools.com/products/twv150fc", title: "Mac Tools Torque Wrench, Micrometer (TWV150FC)", where: "mactools.com", price: 532.99, kind: "micrometer, reversible ratchet head, 30-150 ft-lb", what: "Reversible ratchet head; +/-4% clockwise, +/-6% counterclockwise; 1 Year Warranty" },
];

/** What the KC Tool page says for each live Hazet torque wrench deal, read on CHECKED. */
const LIVE_SPECS: { re: RegExp; kind: string; what: string }[] = [
  { re: /5108b/i, kind: "1/4\" hex bits, reversible, 2.5-25 Nm", what: "Reversible ratchet for 1/4\" hex bits; accuracy +/- 3%; locking function; includes calibration certificate and serial number; 234 mm; made in Germany. Page showed 1 in stock" },
  { re: /5108-3ct/i, kind: "1/4\" ratchet head, 2.5-25 Nm", what: "Reversible ratchet, 20 tooth; adjustable in 0.25 Nm increments; tolerance 3%; slim head \"particularly suitable for use on motorcycles and passenger cars\"; made in Germany. Page showed it available for backorder (ship ETA Jan 21)" },
  { re: /5280/i, kind: "9 x 12 mm insert, 2.5-25 Nm", what: "For 9 x 12 mm end fittings; adjustable in 0.25 Nm increments; right- and left-hand threads by turning the insert tool; accuracy +/- 3%; 218 mm; made in Germany. Page showed 1 in stock" },
  { re: /5290/i, kind: "9 x 12 mm insert, 10-60 Nm", what: "For 9 x 12 mm end fittings; adjustable in 0.5 Nm increments; right- and left-hand threads by turning the insert tool; accuracy +/- 3%; 291 mm; made in Germany. Page showed 1 in stock" },
  { re: /5291/i, kind: "14 x 18 mm insert, 20-120 Nm", what: "Accepts standard 14x18 mm insert tools; right- and left-hand tightening by reversing the insert tool; haptic and audible click; accuracy +/- 3%; includes calibration certificate and serial number; made in Germany. Page showed 1 in stock" },
  { re: /5292/i, kind: "14 x 18 mm insert", what: "Plug connection for 14 x 18 mm insert tools; the title says 20-200 Nm but the description says \"Torque range: 40 - 200 Nm\", so check the range with KC Tool; adjustable in 1.0 Nm increments; tolerance 3%; calibration certificate; 484 mm; made in Germany. Page showed 1 in stock" },
  { re: /5111/i, kind: "3/8\" ratchet head, 20-120 Nm", what: "30 tooth; adjustable in 1.0 Nm increments; slim ratchet head \"particularly suitable for use on motorcycles\"; tolerance 3%; 375 mm; made in Germany. Page showed it available for backorder (ship ETA Jan 21)" },
  { re: /5122-3ct-pd|porsche/i, kind: "1/2\" ratchet head, 40-200 Nm, limited edition", what: "Porsche Motorsport limited edition; heavy-duty reversible, user-rebuildable ratchet; audible click and tactile slip; made in Germany. Page showed 3 in stock" },
  { re: /5122-3ct/i, kind: "1/2\" ratchet head, 40-200 Nm", what: "32-tooth reversible ratchet, easily rebuildable; accuracy +/- 3%; calibration certificate and serial number; plastic box; 519 mm; made in Germany. Page showed it available for backorder (ship ETA Jan 21)" },
  { re: /5123/i, kind: "1/2\" ratchet head, 60-320 Nm", what: "32 tooth; adjustable in 2.0 Nm increments; haptic and audible click; tolerance 3%; 628 mm; made in Germany. Page showed 2 in stock" },
  { re: /5143/i, kind: "1/2\" ratchet head, 100-400 Nm", what: "32 tooth; adjustable in 2.5 Nm increments; \"for applications with high torques\"; tolerance 3%; 790 mm; made in Germany. Page showed 7 in stock" },
];

const isHazetTorque = (d: Deal) => /hazet/i.test(d.brand) && /torque wrench/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function HazetTorqueWrenches() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isHazetTorque).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const spec = (d: Deal) => LIVE_SPECS.find((s) => s.re.test(d.slug) || s.re.test(d.title));
  const find = (re: RegExp) => tools.find((d) => re.test(d.slug + " " + d.title));
  const hexbit = find(/5108b/i);
  const ins5280 = find(/5280/i);
  const ins5291 = find(/5291/i);
  const half = find(/5122-3ct(?!-pd)/i);
  const t = (k: string) => [...SNAPON, ...MATCO, ...MAC].find((r) => r.key === k)!;
  const gap = (truck: number, online: number, name: string) =>
    truck > online ? <>{usd(truck - online)} more than the {name}</> : truck < online ? <>{usd(online - truck)} less than the {name}</> : <>the same as the {name}</>;
  const lo = tools.length ? tools[0] : null;
  const hi = tools.length ? tools[tools.length - 1] : null;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Hazet torque wrenches for mechanics: what they cost online vs on the truck</h1>
        <p className="mt-3 max-w-3xl">
          Hazet&apos;s click torque wrenches come three ways: with a square-drive ratchet head, with an insert mount (9 x 12 mm or 14 x 18 mm) that takes swap-in heads, and, new on the site today, the 5108B-3CT, a reversible ratchet made for 1/4&quot; hex bits. Below {tools.length === 1 ? "is the 1 Hazet torque wrench deal" : <>are the {tools.length} Hazet torque wrench deals</>} we track right now{tools.length ? <>, prices last checked {checkedOn} on the seller&apos;s own page</> : null}{lo && hi && tools.length > 1 ? <>, from {usd(lo.sale_price)} to {usd(hi.sale_price)}</> : null}, next to Snap-on, Matco and Mac Tools torque tools read from their own sites on {CHECKED}. For Tekton and Wera torque deals, see <Link className="text-safety-400 hover:underline" href="/torque-wrenches-for-mechanics">torque wrenches for mechanics</Link>.
        </p>
      </header>

      <TopSignup source="seo-top-hazet-torque-wrenches" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live Hazet torque wrench deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No Hazet torque wrench deals are live right now. <Link className="text-safety-400 hover:underline" href="/torque-wrenches-for-mechanics">See torque wrench deals</Link>.</p>}
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Hazet torque wrench prices vs the truck brands, today</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Tool</th><th className="py-2 pr-3">Type and range</th><th className="py-2 pr-3">What the seller page says</th><th className="py-2">Price</th>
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
              {[...SNAPON, ...MATCO, ...MAC].sort((a, b) => a.price - b.price).map((m) => (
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
          Live deals come from our deals database. Snap-on prices are the public list prices on the Snap-on Industrial site (b2b.snapon.com), Matco prices are from matcotools.com, and Mac Tools prices are from mactools.com, all read {CHECKED}; they can change, and the price on a truck can differ from the website. Ranges are shown as each page states them (Nm, ft-lb, in-lb or in-oz), so compare ranges as well as prices. The truck-brand rows mix hex-bit torque screwdrivers, interchangeable-head bodies and square-drive wrenches.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {hexbit && (
            <li><strong className="text-white">Torque for 1/4&quot; hex bits.</strong> KC Tool lists the Hazet 5108B-3CT (reversible ratchet for 1/4&quot; hex bits, 2.5-25 Nm per the title; the description says 2-25 Nm) at {usd(hexbit.sale_price)}{hexbit.list_price ? <> (their compare-at is {usd(hexbit.list_price)})</> : null}, +/- 3%. The closest truck-brand tools we read are torque screwdrivers that take 1/4&quot; hex bits: Mac Tools TSM4-22 (4-22 in-lb) {usd(t("TSM4-22").price)} and TSM16-88 (16-88 in-lb) {usd(t("TSM16-88").price)}, both listed out of stock; Snap-on QDRIVER3 (3-15 in-lb) {usd(t("QDRIVER3").price)}, QDRIVER4 (5-40 in-lb) {usd(t("QDRIVER4").price)}, QDRIVER2 (20-100 in-oz) {usd(t("QDRIVER2").price)} and QDRIVER4NM (50-450 N·cm) {usd(t("QDRIVER4NM").price)}. Those are screwdriver-style, clockwise-only tools with ±6% accuracy, not a reversible ratchet wrench, so they are not the same tool.</li>
          )}
          {(ins5280 || ins5291) && (
            <li><strong className="text-white">Insert (interchangeable-head) torque wrenches.</strong> {ins5280 && <>The Hazet 5280-3CT (9 x 12 mm insert, 2.5-25 Nm) is {usd(ins5280.sale_price)}. </>}{ins5291 && <>The Hazet 5291-3CT (14 x 18 mm insert, 20-120 Nm) is {usd(ins5291.sale_price)}. </>}Snap-on sells interchangeable-head torque wrench bodies: QC1I200 (4-200 in-lb) {usd(t("QC1I200").price)}, QC2I75 (5-75 ft-lb) {usd(t("QC2I75").price)}, QD2IN50A (10-50 N·m) {usd(t("QD2IN50A").price)}, QD2IN100A (20-100 N·m) {usd(t("QD2IN100A").price)}{ins5291 && <>, {gap(t("QD2IN100A").price, ins5291.sale_price, "Hazet 5291-3CT")}</>}, and QD3IN200B (40-200 N·m) {usd(t("QD3IN200B").price)}. Snap-on lists interchangeable torque heads (open end, box end, square drive, flare nut and others) in separate categories. We did not find an insert-style torque wrench on the Matco or Mac Tools torque wrench listings we read.</li>
          )}
          <li><strong className="text-white">Low-range 1/4&quot; square-drive wrenches.</strong> Matco&apos;s 1/4&quot; TRA50K (10-50 in-lb) and TRA200K (40-200 in-lb) are {usd(t("TRA50K").price)} and {usd(t("TRA200K").price)}; Mac Tools&apos; 1/4&quot; TWM50 and TWM200A are {usd(t("TWM50").price)} and {usd(t("TWM200A").price)}; Snap-on&apos;s 1/4&quot; QD1RN25B (5-25 N·m) is {usd(t("QD1RN25B").price)}.</li>
          {half && (
            <li><strong className="text-white">1/2&quot; wheel-torque range.</strong> KC Tool lists the Hazet 5122-3CT (1/2&quot;, 40-200 Nm) at {usd(half.sale_price)}, on backorder today. For the same kind of range: Matco TRC250K (50-250 ft-lb) {usd(t("TRC250K").price)}, {gap(t("TRC250K").price, half.sale_price, "Hazet 5122-3CT")}; Mac Tools TWV250P (40-250 ft-lb) {usd(t("TWV250P").price)}, {gap(t("TWV250P").price, half.sale_price, "Hazet 5122-3CT")}; Snap-on QD3R250A (50-250 ft-lb) {usd(t("QD3R250A").price)}, {gap(t("QD3R250A").price, half.sale_price, "Hazet 5122-3CT")}.</li>
          )}
          <li><strong className="text-white">Stock.</strong> At KC Tool today, the Hazet 5108-3CT, 5111-3CT and 5122-3CT showed available for backorder (ship ETA Jan 21); the other Hazet torque wrenches showed 1 to 7 in stock. Several Snap-on torque screwdrivers and bodies were on backorder, and both Mac Tools hex torque screwdrivers were out of stock.</li>
          <li><strong className="text-white">Warranty lines we saw.</strong> Every Mac Tools torque wrench and torque screwdriver page we read lists a 1 Year Warranty. KC Tool&apos;s Hazet warranty text says KC Tool will repair or replace Hazet tools with proof of purchase that meet the warranty guidelines, and lists exclusions (including parts designed to wear, such as ratchet internals); it doesn&apos;t give a term in years. We did not see a warranty term on the Snap-on or Matco product pages we read.</li>
        </ul>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Match the range to the job.</strong> Low-Nm work (small fasteners, some sensors and covers) needs a low-range tool; wheel lugs need a 1/2&quot; wrench in the wheel-torque range. Don&apos;t stretch one wrench across everything.</li>
          <li><strong className="text-white">Hex bits vs square drive.</strong> A 1/4&quot; hex bit torque tool drives bits directly, handy for small Torx and hex fasteners. A square-drive wrench needs a bit socket for the same job.</li>
          <li><strong className="text-white">Insert wrenches need heads.</strong> The Hazet 5280, 5290, 5291 and 5292 take insert tools, and the Snap-on bodies take interchangeable heads. Price the heads you need before comparing.</li>
          <li><strong className="text-white">Check calibration.</strong> Several Hazet pages say the wrench comes with a calibration certificate. Torque tools drift, so have any torque wrench checked on a schedule.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/torque-wrenches-for-mechanics">torque wrenches for mechanics</Link>, <Link className="text-safety-400 hover:underline" href="/hazet-vs-tool-truck-tools">Hazet vs tool truck tools</Link>, <Link className="text-safety-400 hover:underline" href="/lug-nut-sockets-for-mechanics">lug nut sockets for mechanics</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online deals: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Seller details read {CHECKED} from the KC Tool product pages.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {[...SNAPON, ...MATCO, ...MAC].map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Prices can change; the price on a truck can differ from the website.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-hazet-torque-wrenches" />
    </article>
  );
}
