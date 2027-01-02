import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/torx-and-triple-square-sockets-for-mechanics";
export const metadata: Metadata = {
  title: "Torx and triple square (XZN) sockets for mechanics: how much to spend vs Matco and Mac",
  description:
    "Which Torx and triple square (XZN) tools does a mechanic need, and what do they cost? Compare live Tekton, Wera and Hazet deals with Matco and Mac Tools prices.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const CHECKED = "January 2, 2027";

const TRUCK = [
  {
    key: "SABCPTX12V",
    url: "https://www.matcotools.com/catalog/product/SABCPTX12V/SABCPTX12V--12-PIECE-1-4-3-8-AND-1-2-DRIVE-ADV-TORX-BIT-SOCKET-SET",
    title: "Matco 12 Piece ADV Torx Bit Socket Set (SABCPTX12V)",
    where: "matcotools.com",
    price: 129.95,
    kind: "Torx bit sockets",
    what: "1/4\", 3/8\" and 1/2\" drive; T10 through T60, including T47; supplied on a socket rail",
  },
  {
    key: "STP9PT",
    url: "https://www.mactools.com/products/stp9pt",
    title: "Mac Tools 9-PC. Impact Star Driver Set (STP9PT)",
    where: "mactools.com",
    price: 131.99,
    kind: "Torx impact drivers",
    what: "Listed by Mac Tools as Torx, impact grade, black-oxide finish",
  },
  {
    key: "SXMTS9B",
    url: "https://www.mactools.com/products/sxmts9b",
    title: "Mac Tools 9-PC. Metric Triple Square Driver Set (SXMTS9B)",
    where: "mactools.com",
    price: 131.99,
    kind: "Triple square drivers",
    what: "Listed by Mac Tools as triple square, non-impact",
  },
  {
    key: "SXVMTSL8B",
    url: "https://www.mactools.com/products/sxvmtsl8b",
    title: "Mac Tools 8-PC. Long Metric Triple-Square Driver Set (SXVMTSL8B)",
    where: "mactools.com",
    price: 142.49,
    kind: "Long triple square drivers",
    what: "Listed by Mac Tools as long triple square drivers, non-impact",
  },
  {
    key: "SAUQSM8",
    url: "https://www.matcotools.com/catalog/product/sauqsm8/8-piece-1-4-drive-stubby-universal-triple-square-bit-socket-set",
    title: "Matco 8 Piece 1/4\" Drive Stubby Universal Triple Square Bit Socket Set (SAUQSM8)",
    where: "matcotools.com",
    price: 259.95,
    kind: "Stubby universal triple square",
    what: "1.5\" overall length; sizes 4M-10M and 12M; Matco names dashboards, door panels and trim as uses",
  },
];

const INFO: Record<string, { url: string; model: string; kind: string; what: string }> = {
  "tekton-x283-star-bit-set-with-rail-9pc-outlet": {
    url: "https://www.tekton.com/1-4-inch-star-bit-set-with-rail-9-piece-x283",
    model: "X283",
    kind: "Torx 1/4\" hex bits",
    what: "9 bits, T7-T30; Tekton Outlet, discontinued old version",
  },
  "wera-057770-bit-box-20-tx-torx-t20": {
    url: "https://www.kctool.com/products/wera-057770-bit-box-20-tx-torx-t20",
    model: "057770",
    kind: "Replacement Torx bits",
    what: "20 identical T20 bits, 25 mm long, 1/4\" hex drive",
  },
  "wera-057775-bit-box-15-impaktor-torx-t25": {
    url: "https://www.kctool.com/products/wera-057775-bit-box-15-impaktor-tx-torx-t25",
    model: "057775",
    kind: "Replacement Torx bits",
    what: "15 identical T25 bits, 25 mm long, 1/4\" hex; KC Tool says they are particularly suitable for impact drivers",
  },
  "hazet-811t-6-torx-screwdriver-set-6-pieces": {
    url: "https://www.kctool.com/products/hazet-811t-6-torx-screwdriver-set-6-pieces",
    model: "811T/6",
    kind: "Torx screwdrivers",
    what: "T10, T15, T20, T25, T27 and T30; color code and size on the handle end",
  },
  "hazet-995s6-6-inside-torx-1-2-or-24-mm-impact-socket-set-6-pieces": {
    url: "https://kctool.com/products/hazet-995s6-6-inside-torx-1-2-or-24-mm-impact-socket-set-6-pieces",
    model: "995S6/6",
    kind: "Torx impact sockets",
    what: "T40, T45 and T50, each in short (43 mm) and long (75 mm); 1/2\" square drive or 24 mm outside hex",
  },
  "hazet-990s-11-xzn-impact-socket-set-1-2-drive-11-pieces": {
    url: "https://www.kctool.com/products/hazet-990s-11-xzn-impact-socket-set-1-2-drive-11-pieces",
    model: "990S/11",
    kind: "Triple square (XZN) impact sockets",
    what: "M14, M16 and M18 standard and extra long, plus O-rings, safety pins and a 3/4\" adapter; made in Germany",
  },
  "hazet-990-sr-8-smartrail-1-2-xzn-bit-socket-set-8-pieces": {
    url: "https://www.kctool.com/products/hazet-990-sr-8-smartrail-1-2-xzn-bit-socket-set-8-pieces",
    model: "990-SR/8",
    kind: "Triple square (XZN) bit sockets",
    what: "1/2\" drive; M5, M6, M8, M10, M12, M14, M16 and M18; TiN coated, on a magnetic rail; made in Germany",
  },
};

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));

export default async function TorxAndTripleSquareSockets() {
  const f = await catalogFacts();
  const tools = f.deals.filter((d) => Boolean(INFO[d.slug])).sort((a, b) => a.sale_price - b.sale_price);
  const checkedOn = latest(tools);
  const price = (model: string) => {
    const d = tools.find((x) => INFO[x.slug]?.model === model);
    return d ? usd(d.sale_price) : null;
  };
  const at = (model: string) => {
    const p = price(model);
    return p ? <> ({p})</> : null;
  };
  const a = "text-safety-400 hover:underline";

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Price check, updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">How much should a mechanic spend on Torx and triple square sockets?</h1>
        <p className="mt-3 max-w-3xl">
          Start with a small set of Torx bits for interior work, then buy impact-rated Torx and triple square sockets when the brake, chassis and engine jobs need them. Here {tools.length === 1 ? "is the 1 matching deal" : <>are the {tools.length} matching deals</>} we track right now{tools.length ? <>, prices last checked {checkedOn}</> : null}.
        </p>
      </header>

      <section aria-labelledby="live">
        <h2 id="live" className="mb-2 text-2xl font-black text-white">Live Torx and triple square deals ({tools.length})</h2>
        {tools.length ? <DealGrid deals={tools} /> : <p>No matching Torx or triple square deals are live right now. <Link className={a} href="/c/sockets-ratchets">See socket and ratchet deals</Link>.</p>}
      </section>

      <TopSignup source="seo-top-torx-triple-square" />

      <section aria-labelledby="compare">
        <h2 id="compare" className="mb-2 text-2xl font-black text-white">What you get, and what Matco and Mac Tools charge</h2>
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
                  <td className="py-2 pr-3"><a className={a} href={"/go/" + d.slug} rel="nofollow sponsored noopener" target="_blank">{d.title}</a> at {d.retailer} (live deal)</td>
                  <td className="py-2 pr-3">{INFO[d.slug].kind}</td>
                  <td className="py-2 pr-3">{INFO[d.slug].what}.</td>
                  <td className="py-2 font-mono font-semibold text-safety-400">{usd(d.sale_price)}{d.list_price > d.sale_price ? <span className="ml-1 text-xs font-normal text-steel-400 line-through">{usd(d.list_price)}</span> : null}</td>
                </tr>
              ))}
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
          Deal prices and details come from KC Tool and Tekton product pages, read {CHECKED}. Matco and Mac Tools prices were read from each maker&apos;s own site the same day. Crossed-out prices are the retailer&apos;s own list or compare-at prices. Prices can change, and the price on a truck can differ from the website. These sets differ in sizes, drive size and impact rating; they are not identical products.
        </p>
      </section>

      <section aria-labelledby="pick">
        <h2 id="pick" className="mb-2 text-2xl font-black text-white">How to decide, tech to tech</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Buy small Torx bits first.</strong> The Tekton X283{at("X283")} covers T7 through T30 with 1/4&quot; hex bits. Tekton marks it as a discontinued old version, so buy it only if you are fine with an outlet item. The Hazet 811T/6 screwdrivers{at("811T/6")} cover T10 through T30 for when you want a driver in your hand. See also <Link className={a} href="/screwdriver-sets-for-mechanics">screwdriver and bit sets</Link>.</li>
          <li><strong className="text-white">Get a wider range for a general set.</strong> On {CHECKED}, the Matco SABCPTX12V was {usd(TRUCK[0].price)} for 12 Torx bit sockets from T10 to T60 across 1/4&quot;, 3/8&quot; and 1/2&quot; drive. It costs less than the Hazet 995S6/6 and covers far more sizes, but it is a different kind of set.</li>
          <li><strong className="text-white">Buy heavy impact sets only for the jobs that need them.</strong> The Hazet 995S6/6{at("995S6/6")} has only T40, T45 and T50, in two lengths. KC Tool lists it for chassis and brake fasteners and says each socket takes a 1/2&quot; ratchet or impact wrench, or a 24 mm wrench. The Mac Tools STP9PT, a 9-piece impact Torx driver set, was {usd(TRUCK[1].price)} on {CHECKED}.</li>
          <li><strong className="text-white">Keep triple square separate from Torx.</strong> Triple square, also labeled XZN, is a different profile. Don&apos;t force a Torx bit into a triple square fastener or the reverse; match the profile and seat the tool fully before applying force. Matco says its SAUQSM8 triple square set is most commonly used on Mercedes, Jaguar, Land Rover, VW and Audi.</li>
          <li><strong className="text-white">Choose between a wide triple square set and a hand-only set.</strong> The Hazet 990-SR/8{at("990-SR/8")} runs from M5 to M18 on 1/2&quot; drive. The Mac Tools SXMTS9B (9 pieces) was {usd(TRUCK[2].price)} and the long SXVMTSL8B (8 pieces) was {usd(TRUCK[3].price)} on {CHECKED}; Mac Tools lists both as non-impact, and both cost less than either Hazet triple square set here.</li>
          <li><strong className="text-white">The Hazet 990S/11 is a special-purpose impact set.</strong> The 990S/11{at("990S/11")} has only M14, M16 and M18, standard and extra long. KC Tool lists it for jobs such as VW and Audi wheel bearing and hub units, and brake and shock absorber fasteners. Despite &quot;11 pieces&quot; in the name, only six are sockets; the rest are two O-rings, two safety pins and a 3/4&quot; adapter.</li>
          <li><strong className="text-white">Refill the size you wear out.</strong> The Wera 057770{at("057770")} is 20 bits of T20 only, and the Wera 057775{at("057775")} is 15 impact-driver bits of T25 only. These make sense as refills, not as your first Torx set. For tightening to spec, follow the vehicle maker&apos;s torque values and use tools rated for the job; see <Link className={a} href="/torque-wrenches-for-mechanics">torque wrenches for mechanics</Link>.</li>
        </ul>
      </section>

      <section aria-labelledby="faq">
        <h2 id="faq" className="mb-2 text-2xl font-black text-white">Common questions</h2>
        <ul className="space-y-3">
          <li><strong className="text-white">Are tool truck Torx and triple square sets always more expensive?</strong> No. On {CHECKED}, the Matco 12-piece Torx bit socket set and both Mac Tools triple square hand sets listed here cost less than the Hazet 1/2&quot; drive socket sets we track. Compare the sizes and whether the set is rated for impact use before deciding.</li>
          <li><strong className="text-white">What is XZN?</strong> It is another name for triple square. KC Tool describes the Hazet 990-SR/8 as XZN (Triple Square), and Matco describes the SAUQSM8 as an XZN triple square driver set.</li>
          <li><strong className="text-white">Can I put any of these on an impact wrench?</strong> No. Use only tools the seller lists for impact use. Mac Tools lists its SXMTS9B and SXVMTSL8B triple square sets as non-impact.</li>
        </ul>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Deal prices and details read {CHECKED} from the retailer: {Object.values(INFO).map((m, i) => (<span key={m.model}>{i ? ", " : ""}<a className={a} href={m.url} rel="nofollow noopener" target="_blank">{m.model}</a></span>))}.</li>
          <li>Truck brands (read {CHECKED} from each maker&apos;s own site): {TRUCK.map((m, i) => (<span key={m.key}>{i ? ", " : ""}<a className={a} href={m.url} rel="nofollow noopener" target="_blank">{m.key}</a> ({usd(m.price)})</span>))}.</li>
          <li>Prices can change; the price on a truck can differ from the website.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-torx-triple-square" />
    </article>
  );
}
