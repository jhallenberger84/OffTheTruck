import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/screwdriver-sets-for-mechanics";
export const metadata: Metadata = {
  title: "Screwdriver, bit and nut driver sets for mechanics: online deals vs Mac Tools truck prices",
  description:
    "Is a $265 truck nut driver set or a $200 screwdriver set worth it? Live screwdriver, bit, bit ratchet and nut driver deals (Wera, Tekton, Gedore, Milwaukee) next to Mac Tools set prices read from mactools.com, plus what each warranty says about bits.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "November 30, 2026";
const MAC_WARRANTY = "https://www.mactools.com/pages/warranty-and-returns";
const TEKTON_WARRANTY = "https://www.tekton.com/our-warranty";
const WERA_WARRANTY = "https://22518787.hs-sites.com/wera-tools-warranty-submission";

/** Mac Tools screwdriver, bit and nut driver sets, read from each product page on mactools.com (price, contents) on CHECKED. */
const MAC_SETS = [
  { sku: "SDRB6FR", url: "https://www.mactools.com/products/sdrb6fr", title: "Mac Tools 6 pc Screwdriver Set in Foam, red (SDRB6FR)", price: 99.99, what: "6 fixed screwdrivers: PH1 x 3\", PH2 x 4\", PH2 x 8\", PH3 x 6\", slotted 1/4\" x 4\" and 5/16\" x 6\"" },
  { sku: "SDRB12FR", url: "https://www.mactools.com/products/sdrb12fr", title: "Mac Tools 12 pc Screwdriver Set in Foam, red (SDRB12FR)", price: 199.99, what: "12 fixed screwdrivers, PH1 to PH4 and slotted 7/32\" to 3/8\", including two 1.5\" stubbies and a 10\" slotted" },
  { sku: "SDB8DR-S", url: "https://www.mactools.com/products/sdb8dr-s", title: "Mac Tools 8 pc Mac-Grip Combination Screwdriver Set, red (SDB8DR-S)", price: 214.99, what: "8 Mac-Grip screwdrivers; page says solvent-resistant handle tested on 2x the solvents ASME B107.600 requires" },
  { sku: "SBDR32K", url: "https://www.mactools.com/products/sbdr32k", title: "Mac Tools 32 pc 1/4\" Hex Drive Ratcheting Bit Set (SBDR32K)", price: 124.99, what: "72-tooth mini bit ratchet, Phillips, Pozidriv, slotted, Robertson, star and hex bits (some 3\" and 5\" long), quick-release chuck, case" },
  { sku: "SBDR49SA", url: "https://www.mactools.com/products/sbdr49sa", title: "Mac Tools 49 pc 1/4\" Hex Drive Mac-Grip Ratcheting Bit Driver Set (SBDR49SA)", price: 169.99, what: "Ratcheting magnetic screwdriver, 2 bit adapters, quick-change chuck, hex, Phillips, Pozidriv, slotted, square bits and 11 tamper-resistant star bits, case" },
  { sku: "SNDM9DR-S", url: "https://www.mactools.com/products/sndm9dr-s", title: "Mac Tools 9 pc Mac-Grip Metric Hollow Nut Driver Set (SNDM9DR-S)", price: 264.99, what: "9 hollow-shaft metric nut drivers, 4-12 mm, chemical-resistant handle" },
];

/** What each online deal's seller page says (read on CHECKED). */
const DEAL_NOTES: Record<string, string> = {
  "tekton-dhd91201-nut-driver-set-outlet": "5 nut drivers, 6-10 mm, black oxide blade; Tekton's page says made in the USA. Outlet item, marked discontinued.",
  "tekton-dbh93102-security-bit-set-outlet": "Magnetic 1/4\" bit driver plus 36 security bits (clutch, spanner, hex, star) in a case. Outlet item, marked discontinued.",
  "wera-wera-kraftform-kompakt-26-screwdriver-set-with-pouch-7-pieces-05051025001": "Pocket bit-holding screwdriver: Phillips, slotted and Square-Plus bits stored in the handle, telescoping 4\" Rapidaptor holder, pouch.",
  "gedore-671-m-003-bit-ratchet-set": "1/4\" bit ratchet that also works as a 1/4\" square ratchet, T-handle, swivel head and extension; 60-tooth; KC Tool lists 65 Nm max on the ratchet.",
  "milwaukee-milwaukee-packout-organizer-shockwave-100-piece-impact-bit-set-48-32-4082": "100 SHOCKWAVE impact-duty driver bits in a PACKOUT-compatible case. Bits for an impact driver, not a hand screwdriver.",
  "wera-wera-tool-check-plus-imperial-1-39-pieces-05049060001": "60-tooth 1/4\" bit ratchet, 28 bits (Phillips, Torx, tamper-resistant Torx, square, hex, slotted) and 7 SAE sockets 3/16\"-1/2\" in a 7-1/2\" x 4\" case.",
  "tekton-shb92302-bit-socket-set-outlet": "52 bit sockets on 1/2\" drive: hex 1/4-3/4\" and 6-19 mm, Torx T20-T60, tamper Torx TR20-TR60, Phillips P0-P3, slotted. Outlet item, marked discontinued.",
};

const isDriver = (d: Deal) =>
  /screwdriver|nut driver|bit (driver|set|ratchet|socket)|microdriver|tool-check/i.test(d.title) && d.category !== "wrenches";

/**
 * Seller page showed a different price than our DB on CHECKED (Amazon B0D96R49GS read $68.35 vs $49.97 in the DB).
 * Hidden here until the deal is rechecked after that, so this page doesn't show a price we know is off.
 */
const PRICE_MISMATCH: Record<string, string> = { "gearwrench-gwmbs39xps-microdriver-set": "2026-11-30T15:00:00Z" };
const notStale = (d: Deal) => !PRICE_MISMATCH[d.slug] || d.checked_at > PRICE_MISMATCH[d.slug];

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function ScrewdriverSets() {
  const f = await catalogFacts();
  const drivers = f.deals.filter((d) => isDriver(d) && notStale(d)).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(drivers);
  const nut = drivers.find((d) => d.slug === "tekton-dhd91201-nut-driver-set-outlet");
  const macNut = MAC_SETS[5];
  const toolCheck = drivers.find((d) => d.slug === "wera-wera-tool-check-plus-imperial-1-39-pieces-05049060001");
  const macBit = MAC_SETS[3];
  const security = drivers.find((d) => d.slug === "tekton-dbh93102-security-bit-set-outlet");
  const macSec = MAC_SETS[4];

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Screwdriver, bit and nut driver sets for mechanics: online vs the truck</h1>
        <p className="mt-3 max-w-3xl">
          Screwdrivers, bit drivers and nut drivers get lost, loaned out and chewed up faster than almost anything in the box, so it pays to know what they cost. Below are the {drivers.length} screwdriver, bit and nut driver deal{drivers.length === 1 ? "" : "s"} we track right now, prices last checked {checkedOn} on the seller&apos;s own page, next to six Mac Tools sets from Mac&apos;s own website.
        </p>
      </header>

      <TopSignup source="seo-top-screwdriver-sets" />

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Screwdriver and bit set prices, today</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Set</th><th className="py-2 pr-3">What the seller page says</th><th className="py-2">Price</th>
              </tr>
            </thead>
            <tbody>
              {drivers.map((d) => (
                <tr key={d.slug} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="text-safety-400 hover:underline" href={`/go/${d.slug}`} rel="nofollow sponsored noopener" target="_blank">{d.title}</a> at {d.retailer}</td>
                  <td className="py-2 pr-3">{DEAL_NOTES[d.slug] ?? "See the seller page for contents and details"}</td>
                  <td className="py-2 font-mono font-semibold text-safety-400">{usd(d.sale_price)}</td>
                </tr>
              ))}
              {MAC_SETS.map((m) => (
                <tr key={m.sku} className="border-b border-shop-800">
                  <td className="py-2 pr-3"><a className="underline decoration-shop-600 underline-offset-2 hover:text-white" href={m.url} rel="nofollow noopener" target="_blank">{m.title}</a> on mactools.com</td>
                  <td className="py-2 pr-3">{m.what}.</td>
                  <td className="py-2 font-mono font-semibold">{usd(m.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-steel-400">
          Online prices are live from our deals database. Mac Tools prices and set contents were read from mactools.com on {CHECKED}; the price on a truck can differ. No two sets have the same pieces, so compare what&apos;s in the case before you compare the prices.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {nut && (
            <li><strong className="text-white">Nut drivers: the biggest gap.</strong> Tekton&apos;s 5-piece 6-10 mm set is {usd(nut.sale_price)} at {nut.retailer} today. Mac&apos;s 9-piece metric hollow nut driver set (SNDM9DR-S, 4-12 mm) lists at {usd(macNut.price)}. Mac&apos;s has four more sizes and a hollow shaft for long studs, so it isn&apos;t the same set, but the difference is {usd(macNut.price - nut.sale_price)}.</li>
          )}
          {toolCheck && (
            <li><strong className="text-white">Bit ratchet sets: closer than you&apos;d think.</strong> Wera&apos;s 39-piece Tool-Check Plus (bit ratchet, 28 bits, 7 sockets) is {usd(toolCheck.sale_price)} at {toolCheck.retailer}. Mac&apos;s 32-piece ratcheting bit set (SBDR32K) is {usd(macBit.price)} on mactools.com. That&apos;s a {usd(Math.abs(macBit.price - toolCheck.sale_price))} difference, so here the truck brand isn&apos;t a big markup. Pick on the bits you need.</li>
          )}
          {security && (
            <li><strong className="text-white">Security bits.</strong> Tekton&apos;s 37-piece security bit set is {usd(security.sale_price)} at {security.retailer}. Mac&apos;s 49-piece ratcheting bit driver set (SBDR49SA) includes 11 tamper-resistant star bits and lists at {usd(macSec.price)}. If you only need the odd security bit for a body panel or a module, the cheap set covers it.</li>
          )}
        </ul>
      </section>

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live screwdriver, bit and nut driver deals ({drivers.length})</h2>
        {drivers.length ? <DealGrid deals={drivers} /> : <p>No screwdriver or bit deals are live right now. <Link className="text-safety-400 hover:underline" href="/c/specialty">See the specialty category</Link>.</p>}
      </section>

      <section aria-labelledby="warranty">
        <h2 id="warranty" className="mb-2 text-2xl font-black text-white">Warranty, from each brand&apos;s own page</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Brand</th><th className="py-2">What the page says</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">Mac Tools</td>
                <td className="py-2">A limited warranty to the original purchasing owner against defects in material or workmanship; &quot;see your distributor for the limited warranty period of a particular product&quot;. No distributor? Mac says to call customer service at 800-MAC-TOOLS.</td>
              </tr>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">Tekton</td>
                <td className="py-2">No time limits and no receipts; they often ask for a photo, and they pay shipping on the replacement. If a tool is discontinued without a direct replacement (like the outlet sets above), Tekton says it issues a credit greater than the tool&apos;s last MSRP to use on tekton.com.</td>
              </tr>
              <tr className="border-b border-shop-800 align-top">
                <td className="py-2 pr-3 text-white">Wera</td>
                <td className="py-2">Limited lifetime warranty on hand tools for breakage from defects, but &quot;L-Keys, bits, and bitholders are excluded from this warranty as they are classified as &lsquo;consumable&rsquo; items.&quot; That covers most of a Kraftform Kompakt or Tool-Check set.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm">The practical point: bits are wear items. Most brands treat them that way, so paying extra for a truck bit set mostly buys the handle and the case. A truck screwdriver with a broken tip gets swapped in the bay; buying online, you ship it back and wait.</p>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Most of the day is bits now.</strong> A 1/4&quot; bit ratchet and a good bit assortment (Torx, tamper Torx, Phillips, hex) handle interior panels, trim and modules. Fixed screwdrivers still earn their place on slotted screws and anywhere you need long reach.</li>
          <li><strong className="text-white">Buy the sizes you use.</strong> For nut drivers, 7, 8 and 10 mm do most of the work on hose clamps and small fasteners; check a set covers them before you count pieces.</li>
          <li><strong className="text-white">Impact bits are a separate buy.</strong> If you run a cordless impact driver, get impact-rated bits like the SHOCKWAVE set; hand-driver bits can snap in an impact.</li>
          <li><strong className="text-white">Do the payment math.</strong> If a set is going on a truck account, put the price and weekly payment into the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/c/specialty">specialty tool deals</Link>, <Link className="text-safety-400 hover:underline" href="/ratchet-sets-for-mechanics">ratchet sets</Link>, <Link className="text-safety-400 hover:underline" href="/wrench-sets-for-mechanics">wrench sets</Link>, <Link className="text-safety-400 hover:underline" href="/wera-vs-tool-truck-tools">Wera vs tool truck tools</Link>, <Link className="text-safety-400 hover:underline" href="/gearwrench-vs-tekton-for-mechanics">GearWrench vs Tekton</Link>, <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online prices: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Set contents from the seller pages on the cards (Tekton, ToolNut, KC Tool), read {CHECKED}.</li>
          <li>Mac Tools: {MAC_SETS.map((m, i) => (<span key={m.sku}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.sku}</a> ({usd(m.price)})</span>))}. Price and set contents read from each product page on {CHECKED}.</li>
          <li>Warranty: <a className="text-safety-400 hover:underline" href={MAC_WARRANTY} rel="noopener" target="_blank">Mac Tools Warranty and Returns</a>, <a className="text-safety-400 hover:underline" href={TEKTON_WARRANTY} rel="noopener" target="_blank">Tekton, Our Warranty Explained</a> and <a className="text-safety-400 hover:underline" href={WERA_WARRANTY} rel="noopener" target="_blank">Wera Tools Warranty Submission</a>, all read {CHECKED}. Terms can change; read the full text before you rely on it.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-screwdriver-sets" />
    </article>
  );
}
