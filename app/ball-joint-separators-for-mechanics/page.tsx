import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/ball-joint-separators-for-mechanics";
export const metadata: Metadata = {
  title: "Ball joint separators for mechanics: Hazet 1779-1 puller price vs Snap-on and Mac Tools",
  description:
    "What does a ball joint / tie rod separator cost online vs on the truck? The live Hazet 1779-1 screw-type ball joint puller deal next to Snap-on's A200, A201, A203, A204 pickle forks and PHG94B air hammer fork, Mac Tools' AH122P wedge bit and FE6295A front end set, plus Snap-on CJ82B vs Mac PA301 pitman arm pullers. Prices read from each seller's own page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 17, 2026";

type Row = { key: string; url: string; title: string; where: string; price: number; kind: string; what: string };

/** Truck-brand front end tools, read on CHECKED. Snap-on from the Snap-on Industrial site (b2b.snapon.com, public list price); Mac via product .js + page. */
const TRUCK: Row[] = [
  { key: "A200", url: "https://b2b.snapon.com/productDetails/A200/2", title: "Snap-on 18\" ball joint/tie rod separator (A200)", where: "b2b.snapon.com (Snap-on Industrial list price)", price: 111.0, kind: "Hand fork (pickle fork)", what: "13/16\" jaw opening, 18\" long. Page said in stock" },
  { key: "A201", url: "https://b2b.snapon.com/productDetails/A201/2", title: "Snap-on 12\" ball joint/tie rod separator (A201)", where: "b2b.snapon.com (Snap-on Industrial list price)", price: 130.0, kind: "Hand fork (pickle fork)", what: "1\" jaw opening, 12\" long. Page said in stock" },
  { key: "A203", url: "https://b2b.snapon.com/productDetails/A203/2", title: "Snap-on 12\" ball joint/tie rod separator (A203)", where: "b2b.snapon.com (Snap-on Industrial list price)", price: 130.0, kind: "Hand fork (pickle fork)", what: "1-1/4\" jaw opening, 12\" long. Page said in stock" },
  { key: "A204", url: "https://b2b.snapon.com/productDetails/A204/2", title: "Snap-on 12\" ball joint/tie rod separator (A204)", where: "b2b.snapon.com (Snap-on Industrial list price)", price: 142.5, kind: "Hand fork (pickle fork)", what: "5/8\" jaw opening, 12\" long. Page said in stock" },
  { key: "PHG94B", url: "https://b2b.snapon.com/productDetails/PHG94B/2", title: "Snap-on 5/8\" opening ball joint/tie rod separator (PHG94B)", where: "b2b.snapon.com (Snap-on Industrial list price)", price: 153.0, kind: "Air hammer fork bit", what: "For separating ball joints and tie rods; 5/8\" opening, 7-3/8\" long. Page said backordered, estimated in stock 01/19/2027" },
  { key: "AH122P", url: "https://www.mactools.com/products/ah122p", title: "Mac Tools .401 shank ball joint wedge air hammer bit, 8\" (AH122P)", where: "mactools.com", price: 109.99, kind: "Air hammer wedge bit", what: "Opening 1-3/4\" (44 mm), 15/16\" blade, 8\" long; page says \"Limited Lifetime Warranty\"" },
  { key: "FE6295A", url: "https://www.mactools.com/products/fe6295a", title: "Mac Tools Front End Service Tool Set (FE6295A)", where: "mactools.com", price: 279.49, kind: "5-piece set", what: "Universal tie rod remover, ball joint separator, outer tie rod remover, pitman arm puller, pitman arm/tie rod end puller; for ball joints, pitman arms and tie rods on most vehicles" },
];

/** Pitman arm pullers, read on CHECKED. */
const PITMAN: Row[] = [
  { key: "CJ82B", url: "https://b2b.snapon.com/category/885025", title: "Snap-on Pitman Arm Puller (CJ82B)", where: "b2b.snapon.com (Snap-on Industrial list price, Bar Type Interchangeable Pullers)", price: 349.0, kind: "Bar-type puller", what: "Part of Snap-on's interchangeable bar-type puller line" },
  { key: "PA301", url: "https://www.mactools.com/products/pa301", title: "Mac Tools Pitman Arm Puller (PA301)", where: "mactools.com", price: 360.49, kind: "Two conical pullers", what: "Page says two conical style pullers for most compact, mid-size and full-size cars and many light-duty trucks; application list includes 1997-2004 F-150/Expedition and 1988-2006 GM 1/2-, 3/4- and 1-ton pickups" },
];

/** What the seller page says for the live DB deals, read on CHECKED. */
const LIVE_SPECS: { re: RegExp; kind: string; what: string }[] = [
  { re: /1779-1/i, kind: "Screw-type puller", what: "For ball joint pivots of steering arms, tie rods, stabilizers etc. on the most common vehicles; 23 mm jaw opening; continuous vertical adjustment and turn-over lower part for a big clamping range; made in Germany; 0.73 kg (KC Tool page)" },
];

const isSeparator = (d: Deal) => /ball joint|tie rod|pickle fork|pitman/i.test(d.title);

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function BallJointSeparators() {
  const f = await catalogFacts();
  const tools = f.deals.filter(isSeparator).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const spec = (d: Deal) => LIVE_SPECS.find((s) => s.re.test(d.slug) || s.re.test(d.title));
  const hazet = tools.find((d) => /1779-1/i.test(d.slug + d.title));
  const t = (k: string) => [...TRUCK, ...PITMAN].find((r) => r.key === k)!;
  const a200 = t("A200");
  const a201 = t("A201");
  const phg = t("PHG94B");
  const ah = t("AH122P");
  const fe = t("FE6295A");
  const cj = t("CJ82B");
  const pa = t("PA301");
  const forks = TRUCK.filter((r) => /^A20/.test(r.key));
  const forkLow = Math.min(...forks.map((r) => r.price));
  const forkHigh = Math.max(...forks.map((r) => r.price));

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Ball joint separators for mechanics: what a puller or pickle fork costs online vs on the truck</h1>
        <p className="mt-3 max-w-3xl">
          Tie rod ends, sway bar links, ball joints, pitman arms: every front end job starts with breaking a taper loose. Below {tools.length === 1 ? "is the 1 ball joint tool deal" : `are the ${tools.length} ball joint tool deals`} we track right now{tools.length ? <>, prices last checked {checkedOn} on the seller&apos;s own page</> : null}, next to Snap-on and Mac Tools separators and pitman arm pullers read from their own sites on {CHECKED}.
        </p>
      </header>

      <TopSignup source="seo-top-ball-joint-separators" />

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live ball joint separator deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No ball joint separator deals are live right now. <Link className="text-safety-400 hover:underline" href="/c/specialty">See specialty tool deals</Link>.</p>}
      </section>

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">Ball joint and tie rod separator prices, today</h2>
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
              {TRUCK.map((m) => (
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
          Live deals come from our deals database. Snap-on prices are the public list prices on the Snap-on Industrial site (b2b.snapon.com) and Mac Tools prices are from mactools.com, both read {CHECKED}; they can change, and the price on a truck can differ from the website. We searched mactools.com for &quot;ball joint&quot;, &quot;ball joint separator&quot;, &quot;ball joint puller&quot; and &quot;tie rod puller&quot; on {CHECKED} and found no screw-type puller like the Hazet, so the Mac rows are the closest tools it sells for the job. For Snap-on we priced its separator forks; we didn&apos;t search its whole catalog for a screw-type puller. We didn&apos;t check Matco for this page.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {hazet && (
            <li><strong className="text-white">A German screw-type puller for about the price of a truck pickle fork.</strong> The Hazet 1779-1 is {usd(hazet.sale_price)} at {hazet.retailer} today{hazet.list_price ? <> (their compare-at is {usd(hazet.list_price)})</> : null}. Snap-on&apos;s plain hand forks list from {usd(forkLow)} to {usd(forkHigh)}; the 12&quot; A201 is {usd(a201.price)}, {a201.price > hazet.sale_price ? <>{usd(a201.price - hazet.sale_price)} more than the Hazet</> : a201.price < hazet.sale_price ? <>{usd(hazet.sale_price - a201.price)} less than the Hazet</> : <>the same as the Hazet</>}.</li>
          )}
          <li><strong className="text-white">Fork or puller is a different tool, not just a different price.</strong> A fork (Snap-on A200-A204, or the PHG94B and Mac AH122P air hammer bits) gets driven between the parts. A screw-type puller like the Hazet presses the stud out with a wrench. A fork can tear the boot, so if you&apos;re reusing the part, the puller is the safer pick; if the part is getting replaced anyway, the fork is fast.</li>
          <li><strong className="text-white">Air hammer bits are the cheap truck option.</strong> Mac&apos;s AH122P wedge bit is {usd(ah.price)} and its page says Limited Lifetime Warranty. Snap-on&apos;s PHG94B fork bit is {usd(phg.price)} and was backordered when we checked. Mac&apos;s is a .401 shank bit, so check it fits your air hammer.</li>
          <li><strong className="text-white">The Mac set is the whole front end in one box.</strong> FE6295A is {usd(fe.price)} for five pieces, including a ball joint separator and two pitman arm pullers. If you only need to break tie rod tapers, that&apos;s a lot of tool; Snap-on&apos;s 18&quot; A200 fork is {usd(a200.price)} by itself.</li>
          <li><strong className="text-white">Pitman arm pullers: Snap-on and Mac are close.</strong> Snap-on&apos;s CJ82B lists at {usd(cj.price)}, Mac&apos;s PA301 is {usd(pa.price)} ({usd(Math.abs(pa.price - cj.price))} {pa.price > cj.price ? "more" : "less"} than Snap-on).</li>
        </ul>
      </section>

      <section aria-labelledby="pitman">
        <h2 id="pitman" className="mb-2 text-2xl font-black text-white">Pitman arm pullers</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-shop-700 text-steel-400">
                <th className="py-2 pr-3">Tool</th><th className="py-2 pr-3">Type</th><th className="py-2 pr-3">What the seller page says</th><th className="py-2">Price</th>
              </tr>
            </thead>
            <tbody>
              {PITMAN.map((m) => (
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
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Match the jaw to the stud.</strong> The Hazet opens 23 mm; Snap-on&apos;s forks run from 5/8&quot; to 1-1/4&quot;. Check the stud size on the jobs you do most before you buy.</li>
          <li><strong className="text-white">Leave the nut on a few threads.</strong> When the taper lets go, the nut keeps the joint from dropping or flying apart.</li>
          <li><strong className="text-white">Torque it back right.</strong> Tie rod and ball joint nuts have a spec. See <Link className="text-safety-400 hover:underline" href="/torque-wrenches-for-mechanics">torque wrench prices</Link>.</li>
          <li><strong className="text-white">Heat helps on rusted tapers.</strong> See <Link className="text-safety-400 hover:underline" href="/heat-guns-for-mechanics">heat guns and the Mini-Ductor</Link>.</li>
          <li><strong className="text-white">Do the payment math.</strong> If it&apos;s going on a truck account, run it through the <Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">tool truck payment calculator</Link> first.</li>
        </ul>
        <p className="mt-3">More: <Link className="text-safety-400 hover:underline" href="/b/hazet">Hazet deals</Link>, <Link className="text-safety-400 hover:underline" href="/hazet-vs-tool-truck-tools">Hazet vs tool truck prices</Link>, <Link className="text-safety-400 hover:underline" href="/brake-job-tools-for-mechanics">brake job tools</Link>, <Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>, or <Link className="text-safety-400 hover:underline" href="/">all {f.total} current deals</Link>.</p>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Online deals: each card links to the seller page it was read from, with the check date on the card. Live data from our deals database. Hazet 1779-1 details from KC Tool&apos;s product page, read {CHECKED}.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {[...TRUCK, ...PITMAN].map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className="text-safety-400 hover:underline" href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Prices can change; the price on a truck can differ from the website.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-ball-joint-separators" />
    </article>
  );
}
