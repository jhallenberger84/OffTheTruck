import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/air-ratchets-for-mechanics";
export const metadata: Metadata = {
  title: "Air ratchets for mechanics: Hazet 9021P-2 mini air ratchet price vs Snap-on, Matco and Mac Tools",
  description:
    "What does an air ratchet cost online vs on the truck? The live Hazet 9021P-2 3/8\" mini air ratchet deal next to Snap-on air ratchets (PTR2505, PTR2500, PTR72, PTR50, PTR838, PTR817, PTR768, PTR778), Matco pneumatic ratchets (MT2835A, MT2834A, MT1857A, MT2815R, MT2854, MT2855R) and Mac Tools air ratchets (ARP525, ARP538, AR154, AR380RH, AR249, AR38RP, MPF59025, MPF59038). Prices read from each seller's own page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 22, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; kind: string; what: string };

const SNAP_WHERE = "b2b.snapon.com (Snap-on Industrial list price)";

/** Snap-on air ratchets, read on CHECKED from the Snap-on Industrial site (b2b.snapon.com, public list price), rendered in headless Chrome. */
const SNAPON: Row[] = [
  { key: "PTR2505", url: "https://b2b.snapon.com/productDetails/PTR2505/2", title: "Snap-on 3/8\" Drive Mini Air Ratchet (Red) (PTR2505)", where: SNAP_WHERE, price: 434.0, kind: "3/8\" mini", what: "46 ft-lb (62 N·m) bolt breakaway torque and 35 ft-lb (47 N·m) working torque; 225 RPM free speed; 7.8\" (198 mm) long; 1.4 lb; zerk fitting on the ratchet head; variable-speed trigger; 1 Year warranty. Page said available in stock" },
  { key: "PTR2500", url: "https://b2b.snapon.com/productDetails/PTR2500/2", title: "Snap-on 1/4\" Drive Mini Air Ratchet (Red) (PTR2500)", where: SNAP_WHERE, price: 444.0, kind: "1/4\" mini", what: "Same specs as the PTR2505 with a 1/4\" drive: 35 ft-lb (47 N·m) working torque; 225 RPM free speed; 7.8\" (198 mm) long; 1 Year warranty. Page said available in stock" },
  { key: "PTR817", url: "https://b2b.snapon.com/productDetails/PTR817/2", title: "Snap-on 1/4\" Drive Long-Neck Air Ratchet (Red) (PTR817)", where: SNAP_WHERE, price: 476.0, kind: "1/4\" long-neck", what: "Extra-long reach to access hard-to-reach fasteners; withstands 46 ft-lb of manual torque; 225 RPM free speed; 10.5\" (267 mm) long; 1.75 lb. Page said backorder, estimated in stock 01/03/2027" },
  { key: "PTR838", url: "https://b2b.snapon.com/productDetails/PTR838/2", title: "Snap-on 3/8\" Drive Long-Neck Air Ratchet (Red) (PTR838)", where: SNAP_WHERE, price: 476.0, kind: "3/8\" long-neck", what: "Long-neck ratchet with extra-long reach; manual torque load of 46 ft-lb (62 N·m); 225 RPM free speed; torque range 0-35 ft-lb (0-47 N·m). Page said backorder, estimated in stock 01/03/2027" },
  { key: "PTR72", url: "https://b2b.snapon.com/productDetails/PTR72/2", title: "Snap-on 3/8\" Drive Super-Duty Air Ratchet (Red) (PTR72)", where: SNAP_WHERE, price: 491.0, kind: "3/8\" super-duty", what: "70 ft-lb torque output; easily withstands 158 ft-lb of manual torque; 275 RPM free speed; dual pawls; 12.1\" (308 mm) long; 2.9 lb; 2 Year warranty. Page said backorder, estimated in stock 12/31/2026" },
  { key: "PTR50", url: "https://b2b.snapon.com/productDetails/PTR50/2", title: "Snap-on 1/2\" Drive Super-Duty Air Ratchet (Red) (PTR50)", where: SNAP_WHERE, price: 479.0, kind: "1/2\" super-duty", what: "70 ft-lb torque; easily withstands 158 ft-lb of manual torque; 275 RPM free speed; dual pawls; 12.1\" (308 mm) long; 2.9 lb; 2 Year warranty. Page said backorder, estimated in stock 01/03/2027" },
  { key: "PTR768", url: "https://b2b.snapon.com/productDetails/PTR768/2", title: "Snap-on 3/8\" Drive Long-Neck Air Ratchet (Red) (PTR768)", where: SNAP_WHERE, price: 515.0, kind: "3/8\" long-neck, super-duty", what: "70 ft-lb torque; easily withstands 158 ft-lb of manual torque; 275 RPM free speed; 14-1/2\" long for access; 3.5 lb; 2 Year warranty. Page said backorder, estimated in stock 01/03/2027" },
  { key: "PTR778", url: "https://b2b.snapon.com/productDetails/PTR778/2", title: "Snap-on 1/2\" Drive Long-Neck Air Ratchet (Red) (PTR778)", where: SNAP_WHERE, price: 515.0, kind: "1/2\" long-neck, super-duty", what: "70 ft-lb torque; easily withstands 158 ft-lb of manual torque; 275 RPM free speed; 14-1/2\" long for access; 3.5 lb; 2 Year warranty. Page said backorder, estimated in stock 01/03/2027" },
];

/** Matco pneumatic ratchets, read on CHECKED from matcotools.com product pages. */
const MATCO: Row[] = [
  { key: "MT2835A", url: "https://www.matcotools.com/catalog/product/MT2835A/1-4-drive-composite-pneumatic-ratchet", title: "Matco 1/4\" Drive Composite Pneumatic Ratchet (MT2835A)", where: "matcotools.com", price: 262.95, kind: "1/4\" mini", what: "Style listed as Mini; 35 ft. lbs. maximum torque; 5-30 ft. lbs. working torque; composite housing; built-in regulator; 275 RPM free speed; 6.9\" long; 1.2 lbs.; 1 Year warranty. Page showed Add to cart" },
  { key: "MT2834A", url: "https://www.matcotools.com/catalog/product/MT2834A/1-4-drive-composite-mini-pneumatic-palm-ratchet", title: "Matco 1/4\" Drive Composite Mini Pneumatic Palm Ratchet (MT2834A)", where: "matcotools.com", price: 278.95, kind: "1/4\" palm", what: "Palm style; working torque 5-25 ft. lbs.; maximum torque 30 ft. lbs.; built-in regulator; 300 RPM free speed; 5.2\" long; 1 lb.; 1 Year warranty. Page showed Add to cart" },
  { key: "MT1857A", url: "https://www.matcotools.com/catalog/product/MT1857A/3-8-drive-pneumatic-ratchet", title: "Matco 3/8\" Drive Pneumatic Ratchet (MT1857A)", where: "matcotools.com", price: 322.95, kind: "3/8\" standard", what: "Style listed as Standard, aluminum; 60 ft. lbs. maximum torque; 10-55 ft. lbs. working torque; variable speed throttle paddle; rotating center handle exhaust; 200 RPM free speed; 10.4\" long; 2.5 lbs.; 1 Year warranty. Page showed Add to cart" },
  { key: "MT2815R", url: "https://www.matcotools.com/catalog/product/MT2815R/1-4-drive-sealed-flat-head-pneumatic-ratchet-with-rotating-throttle", title: "Matco 1/4\" Drive Sealed Flat Head Pneumatic Ratchet with Rotating Throttle (MT2815R)", where: "matcotools.com", price: 402.95, kind: "1/4\" flat head", what: "Rotating throttle with 8 throttle positions; fully sealed head; 35 ft. lbs. maximum torque; head 1-1/8\" wide x 1-1/8\" high; 220 RPM free speed; 7-5/8\" long; 1.6 lbs.; 2 Year warranty. Page showed Add to cart" },
  { key: "MT2854", url: "https://www.matcotools.com/catalog/product/MT2854/3-8-drive-composite-pneumatic-ratchet", title: "Matco 3/8\" Drive Composite Pneumatic Ratchet (MT2854)", where: "matcotools.com", price: 429.95, kind: "3/8\" heavy duty", what: "Style listed as Heavy Duty; 100 ft. lbs. maximum torque; 5-85 ft. lbs. working torque; 360-degree swivel exhaust; 200 RPM free speed; 10.2\" long; 2.5 lbs.; 1 Year warranty. Page showed Add to cart" },
  { key: "MT2855R", url: "https://www.matcotools.com/catalog/product/MT2855R/3-8-drive-sealed-flat-head-pneumatic-ratchet-with-rotating-throttle", title: "Matco 3/8\" Drive Sealed Flat Head Pneumatic Ratchet with Rotating Throttle (MT2855R)", where: "matcotools.com", price: 497.95, kind: "3/8\" flat head", what: "Rotating throttle with 8 throttle positions; fully sealed head; 90 ft. lbs. working torque; head 1-1/2\" wide x 1-1/2\" high; 250 RPM free speed; 11-1/2\" long; 3.2 lbs.; 2 Year warranty. Page showed Add to cart" },
];

/** Mac Tools air ratchets, read on CHECKED via products.json (price, availability) and the product page (features, specs). */
const MAC: Row[] = [
  { key: "ARP525", url: "https://www.mactools.com/products/arp525", title: "Mac Tools 1/4\" Drive Palm Composite Air Ratchet (ARP525)", where: "mactools.com", price: 199.99, kind: "1/4\" palm", what: "Palm style; composite body; cushion grip; lever throttle; rotating air inlet; triple planetary gears; maximum torque 20 ft-lbs.; 5.35\" long. Page listed it as available" },
  { key: "ARP538", url: "https://www.mactools.com/products/arp538", title: "Mac Tools 3/8\" Drive Palm Composite Air Ratchet (ARP538)", where: "mactools.com", price: 199.99, kind: "3/8\" palm", what: "Palm style; composite body; cushion grip; lever throttle; rotating air inlet; triple planetary gears; maximum torque 40 ft-lbs.; 5.4\" long. Page listed it as available" },
  { key: "AR154", url: "https://www.mactools.com/products/ar154", title: "Mac Tools 3/8\" Drive Aluminum Air Ratchet (AR154)", where: "mactools.com", price: 259.99, kind: "3/8\" standard", what: "Style listed as Standard; ideal for hard-to-reach areas; lever-type throttle; triple planetary gears; maximum torque 50 ft-lbs.; 10\" long. Page listed it as available" },
  { key: "AR380RH", url: "https://www.mactools.com/products/ar380rh", title: "Mac Tools 3/8\" Drive Rotating-Head Air Ratchet (AR380RH)", where: "mactools.com", price: 279.99, kind: "3/8\" mini, rotating head", what: "Style listed as Mini; compact head for confined areas; head adjustable in 90-degree increments; 360-degree rotating rear exhaust; built-in air regulator; maximum torque 20 ft-lbs.; 6.5\" long. Page listed it as available" },
  { key: "AR14RP", url: "https://www.mactools.com/products/ar14rp", title: "Mac Tools 1/4\" Drive Mini Impact Air Ratchet (AR14RP)", where: "mactools.com", price: 299.99, kind: "1/4\" mini impact", what: "Built-in impact mechanism; no reactionary torque; maximum torque 50 ft-lbs.; 6.25\" long. Page listed it as not available" },
  { key: "AR249", url: "https://www.mactools.com/products/ar249", title: "Mac Tools Mini Air Ratchet, 1/4\" Drive (AR249)", where: "mactools.com", price: 339.99, kind: "1/4\" mini", what: "Sealed head for reach and durability; fits in places normal ratchets can't reach; one-hand operation; maximum torque 25 ft-lbs.; 7.875\" long. Page listed it as available" },
  { key: "AR38RP", url: "https://www.mactools.com/products/ar38rp", title: "Mac Tools 3/8\" Drive Mini Impact Air Ratchet (AR38RP)", where: "mactools.com", price: 349.99, kind: "3/8\" mini impact", what: "Built-in impact mechanism; no reactionary torque; maximum torque 55 ft-lbs.; 6.25\" long. Page listed it as available" },
  { key: "MPF59025", url: "https://www.mactools.com/products/mpf59025", title: "Mac Tools 1/4\" and 3/8\" Compact Air Ratchet (MPF59025)", where: "mactools.com", price: 369.99, kind: "1/4\" and 3/8\" compact, dual drive", what: "Compact sealed-head design; dual-drive system changes between 1/4\" and 3/8\" drive; one-handed forward/reverse lever; maximum torque 40 ft-lbs. Page listed it as available" },
  { key: "MPF59038", url: "https://www.mactools.com/products/mpf59038", title: "Mac Tools 3/8\" and 1/2\" High-Power Air Ratchet (MPF59038)", where: "mactools.com", price: 419.99, kind: "3/8\" and 1/2\" high-power, dual drive", what: "Dual-drive system changes between 3/8\" and 1/2\" drive; withstands up to 175 ft-lbs. of manually applied torque; integrated clutch with two settings; 300 RPM free speed; maximum torque 80 ft-lbs. Page listed it as available" },
];

/** What the seller page says for the live DB deal, read on CHECKED. */
const LIVE_SPECS: { re: RegExp; kind: string; what: string }[] = [
  { re: /9021p-2/i, kind: "3/8\" mini", what: "Short design, 150 mm long; 3/8\" square drive; reversible; 300 RPM; net weight 0.5 kg (specs list 1.66 lb); air requirement 103 l/min; completely closed head; KC Tool says \"For hand retightening with torque values > 260 Nm\"; made in Taiwan (KC Tool page). The page said \"We don't normally stock this product\", with a shipment ETA of Wednesday, Jan 20" },
];

const isAirRatchet = (d: Deal) => /air ratchet|pneumatic ratchet/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function AirRatchets() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isAirRatchet).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const spec = (d: Deal) => LIVE_SPECS.find((s) => s.re.test(d.slug) || s.re.test(d.title));
  const hazet = tools.find((d) => /9021p-2/i.test(d.slug + " " + d.title));
  const t = (k: string) => [...SNAPON, ...MATCO, ...MAC].find((r) => r.key === k)!;
  const gap = (truck: number, online: number, name: string) =>
    truck > online ? <>{usd(truck - online)} more than the {name}</> : truck < online ? <>{usd(online - truck)} less than the {name}</> : <>the same as the {name}</>;

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Air ratchets for mechanics: what an air ratchet costs online vs on the truck</h1>
        <p className="mt-3 max-w-3xl">
          Air ratchets (also called pneumatic ratchets) spin off fasteners in tight spots where a hand ratchet is slow, and they come as mini, palm, standard, long-neck and impact styles in 1/4&quot;, 3/8&quot; and 1/2&quot; drive. Below {tools.length === 1 ? "is the 1 air ratchet deal" : <>are the {tools.length} air ratchet deals</>} we track right now{tools.length ? <>, prices last checked {checkedOn} on the seller&apos;s own page</> : null}, next to Snap-on, Matco and Mac Tools air ratchets read from their own sites on {CHECKED}.
        </p>
      </header>

      <TopSignup source="seo-top-air-ratchets" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live air ratchet deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No air ratchet deals are live right now. <Link className="text-safety-400 hover:underline" href="/c/impacts-power">See impact and power tool deals</Link>.</p>}
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Air ratchet prices, today</h2>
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
          Live deals come from our deals database. Snap-on prices are the public list prices on the Snap-on Industrial site (b2b.snapon.com), Matco prices are from matcotools.com, and Mac Tools prices are from mactools.com, all read {CHECKED}; they can change, and the price on a truck can differ from the website. These are not all the same tool: drive size, mini, palm, standard, long-neck and impact styles, and torque ratings differ. Each maker also states torque in its own way (working torque, maximum torque, breakaway torque), so check the specs before you compare.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {hazet && (
            <li><strong className="text-white">The Hazet mini vs other 3/8&quot; minis.</strong> KC Tool lists the Hazet 9021P-2 3/8&quot; mini air ratchet at {usd(hazet.sale_price)}{hazet.list_price ? <> (their compare-at is {usd(hazet.list_price)})</> : null}. Snap-on&apos;s 3/8&quot; mini PTR2505 lists at {usd(t("PTR2505").price)}, {gap(t("PTR2505").price, hazet.sale_price, "Hazet")}. Mac Tools&apos; 3/8&quot; rotating-head mini AR380RH is {usd(t("AR380RH").price)}, {gap(t("AR380RH").price, hazet.sale_price, "Hazet")}, and its 3/8&quot; mini impact air ratchet AR38RP is {usd(t("AR38RP").price)}, {gap(t("AR38RP").price, hazet.sale_price, "Hazet")}. The KC Tool page said the Hazet is not normally stocked there, with a shipment ETA of Wednesday, Jan 20.</li>
          )}
          {hazet && (
            <li><strong className="text-white">Some truck-brand air ratchets cost less than the Hazet.</strong> Mac Tools&apos; palm ratchets ARP525 (1/4&quot;) and ARP538 (3/8&quot;) are {usd(t("ARP525").price)} each, {gap(t("ARP525").price, hazet.sale_price, "Hazet")}. Mac&apos;s 3/8&quot; aluminum AR154 is {usd(t("AR154").price)}, {gap(t("AR154").price, hazet.sale_price, "Hazet")}. Matco&apos;s 1/4&quot; mini MT2835A is {usd(t("MT2835A").price)}, {gap(t("MT2835A").price, hazet.sale_price, "Hazet")}, and its 1/4&quot; palm MT2834A is {usd(t("MT2834A").price)}, {gap(t("MT2834A").price, hazet.sale_price, "Hazet")}. Palm and 1/4&quot; ratchets are a different style or drive from the 3/8&quot; Hazet.</li>
          )}
          {hazet && (
            <li><strong className="text-white">3/8&quot; standard and heavy-duty ratchets.</strong> Matco&apos;s 3/8&quot; standard MT1857A is {usd(t("MT1857A").price)} and its 3/8&quot; heavy-duty MT2854 is {usd(t("MT2854").price)}. Mac Tools&apos; 3/8&quot; and 1/2&quot; dual-drive high-power MPF59038 is {usd(t("MPF59038").price)}, and its 1/4&quot; and 3/8&quot; dual-drive compact MPF59025 is {usd(t("MPF59025").price)}. Snap-on&apos;s 3/8&quot; super-duty PTR72 lists at {usd(t("PTR72").price)} (backorder).</li>
          )}
          <li><strong className="text-white">The top of the range.</strong> The highest prices we read were Snap-on&apos;s long-neck super-duty PTR768 and PTR778 at {usd(t("PTR768").price)} each and Matco&apos;s 3/8&quot; sealed flat head MT2855R at {usd(t("MT2855R").price)}.</li>
          <li><strong className="text-white">Warranty lines we saw.</strong> Snap-on lists a 1 Year warranty on the PTR2505 and PTR2500 minis and 2 Year on the PTR72, PTR50, PTR768 and PTR778. Matco lists 1 Year on the MT2835A, MT2834A, MT1857A and MT2854, and 2 Year on the sealed flat head MT2815R and MT2855R. KC Tool&apos;s Hazet warranty text says Hazet tools are warranted free from defects in materials and workmanship, and lists exclusions such as parts designed to wear (for example ratchet internals); it doesn&apos;t give a term in years.</li>
        </ul>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Match the drive to your sockets.</strong> A 3/8&quot; air ratchet fits the sockets most techs already own for general work; 1/4&quot; suits small fasteners and 1/2&quot; bigger ones. Dual-drive models such as Mac&apos;s MPF59025 and MPF59038 switch between two sizes.</li>
          <li><strong className="text-white">Mini, palm, standard or long-neck?</strong> Mini and palm ratchets are short for tight spaces; long-neck ratchets reach fasteners deeper in. Look at the length and head size each page lists.</li>
          <li><strong className="text-white">Finish by hand.</strong> An air ratchet runs fasteners down; final torque belongs on a torque wrench. See <Link className="text-safety-400 hover:underline" href="/torque-wrenches-for-mechanics">torque wrenches for mechanics</Link>.</li>
          <li><strong className="text-white">Check stock and shipping.</strong> Several Snap-on air ratchets we read were on backorder, and KC Tool said the Hazet is not normally stocked, with a January shipment ETA.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/cordless-ratchets-for-mechanics">cordless ratchets for mechanics</Link>, <Link className="text-safety-400 hover:underline" href="/ratchet-sets-for-mechanics">ratchet sets for mechanics</Link>, <Link className="text-safety-400 hover:underline" href="/impact-wrenches-for-mechanics">impact wrenches for mechanics</Link>, <Link className="text-safety-400 hover:underline" href="/hazet-vs-tool-truck-tools">Hazet vs tool truck tools</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online deals: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Seller details read {CHECKED} from the KC Tool product page.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {[...SNAPON, ...MATCO, ...MAC].map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Prices can change; the price on a truck can differ from the website.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-air-ratchets" />
    </article>
  );
}
