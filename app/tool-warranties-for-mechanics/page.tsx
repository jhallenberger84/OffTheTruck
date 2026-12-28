import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/tool-warranties-for-mechanics";
export const metadata: Metadata = {
  title: "Tool warranties for mechanics: Snap-on, Matco and Mac vs Tekton, GearWrench, Icon and Knipex",
  description:
    "Is the tool truck warranty worth the higher price? Each brand's warranty in its own words (Snap-on, Matco, Mac Tools, Tekton, GearWrench, Harbor Freight/Icon, Knipex, Wera, Milwaukee, DeWALT), how a claim actually works, and live online deals from lifetime-warranty brands.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 7, 2026";

const SRC = {
  snapon: "https://www.snapon.com/Terms-and-Conditions-of-Sale",
  snaponItem: "https://shop.snapon.com/product/Handled-Drivers-Instinct-Handle/1-4%22-Drive-6-13%2F16%22-Instinct-Soft-Grip-Standard-Shank-Driver-(Red)/SGT4BR",
  matco: "https://www.matcotools.com/customercare/warranty-info",
  matcoService: "https://www.matcotools.com/commercial/service-warranty",
  matcoReturns: "https://www.matcotools.com/customercare/product-returns",
  mac: "https://www.mactools.com/pages/warranty-and-returns",
  tekton: "https://www.tekton.com/our-warranty",
  gearwrench: "https://www.gearwrench.com/warranty",
  hf: "https://www.harborfreight.com/customer-support/warranties/replacement-parts",
  icon: "https://www.harborfreight.com/guides-news/featured-videos/icon-pro-tools",
  knipex: "https://www.knipex-tools.com/our-warranty-0",
  wera: "https://22518787.hs-sites.com/wera-tools-warranty-submission",
  milwaukee: "https://www.milwaukeetool.com/support/registration-and-warranty",
  dewalt: "https://www.dewalt.com/support/warranty",
};

type Row = { brand: string; kind: "Truck" | "Online / store"; length: string; claim: string; catch: string; src: string[] };

/** Each line paraphrases or quotes the brand's own warranty page, read on CHECKED. */
const ROWS: Row[] = [
  {
    brand: "Snap-on",
    kind: "Truck",
    length: "Set per product by a \"warranty code\"; the duration \"depends upon the nature of the Product\". Example: the SGT4BR screwdriver page on shop.snapon.com says \"Lifetime Warranty ... for as long as purchaser owns the Tools.\"",
    claim: "Ask the selling franchisee for the warranty code. Personal-use claims go through the Customer Care Center and need date and proof of purchase.",
    catch: "Original customer only, can't be transferred. Consumables (drill bits, blades, discs, O2 sensors, batteries and more) are only covered for defects at the time of sale.",
    src: [SRC.snapon, SRC.snaponItem],
  },
  {
    brand: "Matco",
    kind: "Truck",
    length: "Matco's commercial page: \"a lifetime warranty for all hand tools\". Each product carries a warranty code in Matco's price list.",
    claim: "\"As easy as a phone call to your Matco Tools representative\"; a replacement is issued when the damaged tool is received. Online warranty returns: you pay shipping to the distribution center, Matco ships the replacement free.",
    catch: "Not covered if Matco judges the tool altered, misused, abused, \"badly worn\", lost or improperly maintained. Discontinued with no replacement: a coupon for the value at time of sale.",
    src: [SRC.matcoService, SRC.matco, SRC.matcoReturns],
  },
  {
    brand: "Mac Tools",
    kind: "Truck",
    length: "A limited warranty to the original purchasing owner; \"See your distributor for the limited warranty period of a particular product.\"",
    claim: "Through your Mac distributor. No distributor: mail the tools to Mac in Columbus, Ohio and allow 2 to 3 weeks.",
    catch: "Not covered if improperly used, altered, abused or repaired by others. Products Mac distributes but doesn't make carry the maker's warranty.",
    src: [SRC.mac],
  },
  {
    brand: "Tekton",
    kind: "Online / store",
    length: "\"No Time Limits\". \"If you own the tool, our support comes with it.\"",
    claim: "No receipt needed; they often ask for a photo. Tekton pays shipping on the replacement.",
    catch: "Discontinued with no direct replacement: a credit \"greater than the last MSRP\" to use on tekton.com, not cash.",
    src: [SRC.tekton],
  },
  {
    brand: "GearWrench",
    kind: "Online / store",
    length: "Mechanics hand tools: lifetime of the original end-user purchaser. Torque products 1 year (calibration guaranteed 90 days), diagnostics 2 years, tool storage 3 years, tool carts 5 years.",
    claim: "\"EZ Warranty\": send a photo of the damage, \"no need to return the tool itself\". They may ask for proof of purchase.",
    catch: "U.S. and Canada users. Torque products go to an authorized repair center, and you pay shipping there.",
    src: [SRC.gearwrench],
  },
  {
    brand: "Harbor Freight (Icon)",
    kind: "Online / store",
    length: "\"All hand tools are covered by a lifetime warranty\"; Harbor Freight says \"every ICON hand tool\" is backed by a lifetime warranty.",
    claim: "Walk into a store and hand over the broken tool for a replacement.",
    catch: "No coverage for loss or theft. If the exact item isn't available, they can substitute a \"substantially similar\" one.",
    src: [SRC.hf, SRC.icon],
  },
  {
    brand: "Knipex",
    kind: "Online / store",
    length: "Lifetime Limited Warranty to the original end-user against defects in material and workmanship.",
    claim: "Get an RGA number, send the tool with proof of purchase. \"All shipping and transportation costs are excluded.\"",
    catch: "Doesn't cover misuse, abuse, alteration, accident, lack of maintenance, or \"tools worn out by use\".",
    src: [SRC.knipex],
  },
  {
    brand: "Wera",
    kind: "Online / store",
    length: "Limited lifetime warranty on professional hand tools for breakage from defects \"throughout the product's normal lifespan\".",
    claim: "Online form with photos or video; Wera may ask for the tool to be sent in.",
    catch: "\"L-Keys, bits, and bitholders are excluded\" as consumable items.",
    src: [SRC.wera],
  },
  {
    brand: "Milwaukee",
    kind: "Online / store",
    length: "Hand tools sold with a Limited Lifetime Warranty: lifetime of the tool. Power tools: 5 years unless noted. M18 packs such as 48-11-1850, 48-11-1850R and 48-11-1881 are listed at 3 years.",
    claim: "Power tools and batteries go back to a Milwaukee factory service center or authorized service station, freight prepaid and insured, with a copy of the proof of purchase. Milwaukee examines the tool and repairs or replaces it.",
    catch: "Original purchaser from an authorized Milwaukee distributor only. Wear and tear, abuse and outside repairs aren't covered.",
    src: [SRC.milwaukee],
  },
  {
    brand: "DeWALT",
    kind: "Online / store",
    length: "Mechanics tools: \"FULL LIFETIME WARRANTY ... If any DEWALT Mechanics Tool ever fails for any reason, DEWALT will replace it.\" Most power tools: 3-year limited warranty.",
    claim: "Mechanics tools: call DeWALT customer care, \"NO PROOF OF PURCHASE required\", don't return it to the store.",
    catch: "Hand tools with electronics: \"not to exceed one year\". Power tool warranty is for the original end-user and excludes normal wear.",
    src: [SRC.dewalt],
  },
];

/** Online brands with a lifetime-type hand tool warranty in the table above. */
const LIFETIME_BRANDS = new Set(["Tekton", "GearWrench", "Knipex", "Wera", "Milwaukee"]);
const isHandTool = (d: Deal) =>
  LIFETIME_BRANDS.has(d.brand) &&
  ["sockets-ratchets", "wrenches", "specialty"].includes(d.category) &&
  !/bit|light|flood|torque|organizer|packout/i.test(d.title);
const isBattery = (d: Deal) => /battery|batteries/i.test(d.title) && !/inflator|grinder|jigsaw|starter kit|light|flood|saw|drill|heat gun|tool only/i.test(d.title) && (d.brand === "Milwaukee" || d.brand === "DeWALT");

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function ToolWarranties() {
  const f = await catalogFacts();
  const hand = f.deals.filter(isHandTool).sort((a, b) => a.sale_price - b.sale_price);
  const batteries = f.deals.filter(isBattery).sort((a, b) => a.sale_price - b.sale_price);
  const pairs = f.withTruck.sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest([...hand, ...batteries]);
  const a = (href: string, text: string) => (
    <a className="text-safety-400 hover:underline" href={href} rel="noopener" target="_blank">{text}</a>
  );

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Warranty check, deals updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Tool warranties for mechanics: is the truck warranty worth the price?</h1>
        <p className="mt-3 max-w-3xl">
          &ldquo;You&apos;re paying for the warranty&rdquo; is the usual reason given for truck prices. So we read the warranty page of ten brands on {CHECKED}: Snap-on, Matco and Mac Tools from the trucks, and Tekton, GearWrench, Harbor Freight&apos;s Icon, Knipex, Wera, Milwaukee and DeWALT online. Below: what each one covers, how you make a claim, and {hand.length} live hand-tool deal{hand.length === 1 ? "" : "s"} from online brands with a lifetime-type warranty, prices last checked {checkedOn}.
        </p>
      </header>

      <TopSignup source="seo-top-tool-warranties" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live hand-tool deals with a lifetime-type warranty ({hand.length})</h2>
        <p className="mb-3 text-sm">Tekton, GearWrench, Knipex, Wera and Milwaukee hand tools. Bits, torque wrenches and storage are left out because their warranty terms are different (see the table).</p>
        {hand.length ? <DealGrid deals={hand} /> : <p>No matching hand-tool deals are live right now. <Link className="text-safety-400 hover:underline" href="/">See all {f.total} deals</Link>.</p>}
      </section>

      <section aria-labelledby="table">
        <h2 id="table" className="mb-2 text-2xl font-black text-white">Each warranty, from the brand&apos;s own page</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Brand</th><th className="py-2 pr-3">How long</th><th className="py-2 pr-3">How you claim</th><th className="py-2">The catch</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.brand} className="border-b border-shop-800 align-top">
                  <td className="py-2 pr-3 text-white">{r.brand}<br /><span className="text-xs text-steel-400">{r.kind}</span></td>
                  <td className="py-2 pr-3">{r.length}</td>
                  <td className="py-2 pr-3">{r.claim}</td>
                  <td className="py-2">{r.catch} <span className="text-xs">({r.src.map((s, i) => (<span key={s}>{i ? ", " : ""}{a(s, `source ${i + 1}`)}</span>))})</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-steel-400">Read on {CHECKED}. Short quotes are in quotation marks; the rest is a plain summary. Terms change, so read the full page before you count on it.</p>
      </section>

      <section aria-labelledby="takeaways">
        <h2 id="takeaways" className="mb-2 text-2xl font-black text-white">What it means in the bay</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">On hand tools, the length is mostly a tie.</strong> Matco says lifetime on all hand tools. Tekton, GearWrench, Icon, Knipex, Wera, Milwaukee and DeWALT mechanics tools all say lifetime on their own pages. Snap-on and Mac set the period per product, so ask your dealer.</li>
          <li><strong className="text-white">What the truck price really buys is the swap.</strong> With a truck you hand the broken ratchet to the rep. Online it&apos;s a photo (Tekton, GearWrench), a store counter (Harbor Freight), or mailing it in (Knipex, where shipping isn&apos;t covered; Mac direct, 2 to 3 weeks). Decide what a few days without the tool costs you.</li>
          <li><strong className="text-white">Most warranties stay with the first buyer.</strong> Snap-on, Mac, Knipex, GearWrench and Milwaukee tie theirs to the original purchaser. Tekton (&ldquo;If you own the tool&rdquo;) and DeWALT mechanics tools (&ldquo;no proof of purchase&rdquo;) are the easy-going ones. Keep that in mind before you pay up for used truck tools for the warranty.</li>
          <li><strong className="text-white">Torque wrenches, bits and electronics aren&apos;t &ldquo;lifetime&rdquo;.</strong> GearWrench torque products get 1 year, Wera excludes bits and L-keys, Snap-on calls bits and batteries consumables, and DeWALT caps hand tools with electronics at one year. See our <Link className="text-safety-400 hover:underline" href="/torque-wrenches-for-mechanics">torque wrench page</Link> for recert terms.</li>
          <li><strong className="text-white">Cordless is years, not lifetime.</strong> Milwaukee power tools are 5 years unless noted and the M18 XC5.0 pack (48-11-1850) is listed at 3 years. Most DeWALT power tools are 3 years.</li>
          <li><strong className="text-white">Financing doesn&apos;t change the warranty.</strong> If a tool is going on a truck account, run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first. Interest is part of what the tool costs you, warranty or not.</li>
        </ul>
      </section>

      {pairs.length > 0 && (
        <section aria-labelledby="pairs">
          <h2 id="pairs" className="mb-2 text-2xl font-black text-white">The price gap you&apos;d be paying the warranty with</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-shop-700 text-steel-400">
                  <th className="py-2 pr-3">Online deal</th><th className="py-2 pr-3">Price</th><th className="py-2 pr-3">Closest truck tool</th><th className="py-2 pr-3">Truck price</th><th className="py-2">Difference</th>
                </tr>
              </thead>
              <tbody>
                {pairs.map((d) => {
                  const diff = (d.truck_price as number) - d.sale_price;
                  return (
                    <tr key={d.slug} className="border-b border-shop-800">
                      <td className="py-2 pr-3"><a className="text-safety-400 hover:underline" href={`/go/${d.slug}`} rel="nofollow sponsored noopener" target="_blank">{d.title}</a> at {d.retailer}</td>
                      <td className="py-2 pr-3 font-mono font-semibold text-safety-400">{usd(d.sale_price)}</td>
                      <td className="py-2 pr-3"><a className="underline decoration-shop-600 underline-offset-2 hover:text-white" href={d.truck_url ?? "#"} rel="nofollow noopener" target="_blank">{d.truck_title}</a></td>
                      <td className="py-2 pr-3 font-mono">{usd(d.truck_price as number)}</td>
                      <td className="py-2 font-mono">{diff >= 0 ? `${usd(diff)} less online` : `${usd(-diff)} more online`}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-steel-400">Online prices are live from our deals database. Truck prices are what Mac Tools lists on mactools.com, last checked {fmtDate(pairs.reduce<string | null>((m, d) => (d.truck_checked_at && (!m || d.truck_checked_at > m) ? d.truck_checked_at : m), null))}; your dealer&apos;s price can differ. These are close matches, not identical tools. Sometimes the truck tool is cheaper, and then the warranty question goes away.</p>
        </section>
      )}

      {batteries.length > 0 && (
        <section aria-labelledby="batteries">
          <h2 id="batteries" className="mb-2 text-2xl font-black text-white">Live cordless battery deals ({batteries.length}): years, not lifetime</h2>
          <p className="mb-3 text-sm">Snap-on lists batteries as consumables, and Milwaukee lists M18 packs like 48-11-1850, 48-11-1850R and 48-11-1881 at 3 years. Check the warranty period for the exact pack on the maker&apos;s page before you buy. More on packs: <Link className="text-safety-400 hover:underline" href="/cordless-tool-batteries-for-mechanics">cordless batteries for mechanics</Link>.</p>
          <DealGrid deals={batteries} />
        </section>
      )}

      <section aria-labelledby="more">
        <h2 id="more" className="mb-2 text-2xl font-black text-white">Before you pay extra for a warranty</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Ask the dealer for the warranty code or period in writing for the exact tool (Snap-on and Mac both say the dealer has it).</li>
          <li>Keep receipts or order emails. Snap-on, Knipex and Milwaukee ask for proof of purchase; Tekton and DeWALT mechanics tools don&apos;t.</li>
          <li>Count downtime, not just the tool. A same-day swap matters most for the tools you use every hour.</li>
          <li>Buy where the warranty is honored. Milwaukee and Snap-on cover purchases from authorized sellers only.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, <Link className="text-safety-400 hover:underline" href="/gearwrench-vs-tekton-for-mechanics">GearWrench vs Tekton</Link>, <Link className="text-safety-400 hover:underline" href="/knipex-vs-tool-truck-pliers">Knipex vs tool truck pliers</Link>, <Link className="text-safety-400 hover:underline" href="/wera-vs-tool-truck-tools">Wera vs tool truck tools</Link>, <Link className="text-safety-400 hover:underline" href="/ratchet-sets-for-mechanics">ratchet sets</Link>, <Link className="text-safety-400 hover:underline" href="/wrench-sets-for-mechanics">wrench sets</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online prices: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database.</li>
          <li>Snap-on: {a(SRC.snapon, "Terms and Conditions of Sale")} (professional and personal use warranty) and the {a(SRC.snaponItem, "SGT4BR product page")}.</li>
          <li>Matco: {a(SRC.matcoService, "commercial warranty page")}, {a(SRC.matco, "Warranty Info")}, {a(SRC.matcoReturns, "Product Returns")}.</li>
          <li>Mac Tools: {a(SRC.mac, "Warranty and Returns")}. Tekton: {a(SRC.tekton, "Our Warranty Explained")}. GearWrench: {a(SRC.gearwrench, "Product Warranty")}.</li>
          <li>Harbor Freight / Icon: {a(SRC.hf, "Warranty Replacement Parts")} and {a(SRC.icon, "ICON Pro Tools")}. Knipex: {a(SRC.knipex, "Our Warranty (USA & Canada)")}. Wera: {a(SRC.wera, "Wera Tools Warranty Submission")}.</li>
          <li>Milwaukee: {a(SRC.milwaukee, "Registration and Warranty")}. DeWALT: {a(SRC.dewalt, "Warranty")}.</li>
          <li>All warranty pages read {CHECKED}.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-tool-warranties" />
    </article>
  );
}
