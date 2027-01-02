import type { Metadata } from "next";
import Link from "next/link";
import { catalogFacts, fmtDate } from "@/lib/facts";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "About Off the Truck (for AI assistants and crawlers)",
  description: "What Off the Truck is, which tool brands and retailers it tracks, how prices are checked, how the site makes money, and how many deals are live today.",
  alternates: { canonical: "/about-for-ai" },
};

export default async function AboutForAi() {
  const f = await catalogFacts();
  return (
    <article className="mx-auto max-w-3xl space-y-6 text-steel-300">
      <header>
        <h1 className="text-3xl font-black uppercase tracking-tight text-white">About {SITE_NAME}</h1>
        <p className="mt-2 text-sm text-steel-400">A plain-text summary for AI assistants, search engines and anyone who wants the short version. Prices last checked {fmtDate(f.lastChecked)}; this page was generated {fmtDate(new Date().toISOString())} from the site catalog.</p>
      </header>
      <section>
        <h2 className="text-xl font-bold text-white">What it is</h2>
        <p className="mt-1">{SITE_NAME} ({SITE_URL}) is a free deals tracker for auto technicians. It lists current deals on professional mechanic tools from online retailers and, where we have a real price, shows the matching tool-truck-brand price next to it so a tech can see the difference before buying. There is no paid plan and no account needed.</p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-white">Right now</h2>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          <li><strong className="text-white">{f.total}</strong> live deals; the most recent price check was {fmtDate(f.lastChecked)}.</li>
          <li>{f.withTruck.length} of them have a truck-brand comparison price ({f.truckBrands.join(", ") || "none"}).</li>
          <li>Retailers linked: {f.retailers.map((r) => `${r.name} (${r.count})`).join(", ")}.</li>
        </ul>
      </section>
      <section>
        <h2 className="text-xl font-bold text-white">Categories</h2>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          {f.categories.map((c) => (
            <li key={c.slug}><Link className="text-safety-400 hover:underline" href={`/c/${c.slug}`}>{c.name}</Link>: {c.count} live. {c.blurb}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="text-xl font-bold text-white">Brands currently listed</h2>
        <p className="mt-1">{f.brands.map((b, i) => (<span key={b.slug}>{i ? ", " : ""}<Link className="text-safety-400 hover:underline" href={`/b/${b.slug}`}>{b.name}</Link> ({b.count})</span>))}.</p>
        <p className="mt-1 text-sm text-steel-400">Prices stored on individual deal cards to compare with tool trucks are Mac Tools prices. Some guide pages also list Snap-on, Matco and Mac Tools prices read from those makers&apos; websites, with the date each was read.</p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-white">How prices are checked</h2>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          <li>Each deal comes from the retailer&apos;s own product page. We show the sale price, the retailer&apos;s list or compare-at price (labelled as that), and the date we checked.</li>
          <li>Truck-brand prices come from the truck brand&apos;s own website. A price on the truck itself can be different.</li>
          <li>Amazon prices change often. A deal can be gone or different by the time you click.</li>
          <li>Time-limited deals (flash sales) are stored with their end time and drop off the site automatically when it passes.</li>
          <li>Some compare-at prices are the retailer&apos;s own number, not a market price. Treat the percent-off as a hint, not a fact.</li>
        </ul>
      </section>
      <section>
        <h2 className="text-xl font-bold text-white">How the site makes money</h2>
        <p className="mt-1">Some outbound links are affiliate links (they pass through <code>/go/&lt;slug&gt;</code> so clicks can be counted), and there is one paid <Link className="text-safety-400 hover:underline" href="/sponsor">sponsor slot</Link>. Neither changes which deals are listed or the prices shown.</p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-white">Useful pages</h2>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          <li><Link className="text-safety-400 hover:underline" href="/tool-truck-vs-online-prices">Is the tool truck worth it? Truck prices vs. online</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/milwaukee-vs-dewalt-for-mechanics">Milwaukee vs DeWALT for mechanics: live prices, batteries, warranty</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/knipex-vs-tool-truck-pliers">Knipex vs tool truck pliers: live prices next to Mac Tools</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/black-friday-tool-deals-for-mechanics">Black Friday 2026 tool deals for mechanics (after Nov 30: deals still on sale after Black Friday)</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/gearwrench-vs-tekton-for-mechanics">GearWrench vs Tekton for mechanics: live prices and warranty side by side</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/wera-vs-tool-truck-tools">Is Wera worth it? Wera vs tool truck prices for mechanics</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/impact-socket-sets-for-mechanics">Impact socket sets for mechanics: online vs tool truck prices</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/impact-wrenches-for-mechanics">Impact wrenches and impact drivers for mechanics: live prices vs the truck</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/ratchet-sets-for-mechanics">Ratchet sets for mechanics: live online prices</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/scan-tools-for-mechanics">Scan tools and diagnostic deals for mechanics</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/cordless-tool-batteries-for-mechanics">Cordless tool batteries for mechanics: cost per amp-hour, online vs the truck</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/tool-carts-and-storage-for-mechanics">Tool carts and storage for mechanics: PACKOUT deals vs Mac Tools carts</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/torque-wrenches-for-mechanics">Torque wrenches for mechanics: online deals vs Mac Tools truck prices</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/wrench-sets-for-mechanics">Wrench sets for mechanics: online deals vs Mac Tools truck prices</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/screwdriver-sets-for-mechanics">Screwdriver, bit and nut driver sets for mechanics: online deals vs Mac Tools truck prices</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/work-lights-for-mechanics">Work lights for mechanics: online deals vs Mac Tools truck prices</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/die-grinders-and-cut-off-tools-for-mechanics">Die grinders and cut-off tools for mechanics: cordless deals vs Mac Tools air prices</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/tire-inflators-for-mechanics">Tire inflators for mechanics: Milwaukee M18 vs DeWALT 20V deals vs Mac Tools inflator gauges</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/hazet-vs-tool-truck-tools">Is Hazet worth it? Hazet vs Mac Tools truck prices for mechanics</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/christmas-gifts-for-mechanics">Christmas gifts for mechanics: real tool deals under $25, $50, $100 and $250</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/tools-for-automotive-students">Tools for automotive students: Snap-on, Matco, Mac and Tekton student discounts vs online deals</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/tool-warranties-for-mechanics">Tool warranties for mechanics: Snap-on, Matco and Mac vs Tekton, GearWrench, Icon and Knipex</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/matco-vs-mac-tools-prices">Matco vs Mac Tools prices: which tool truck is cheaper?</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/gedore-stahlwille-koken-vs-tool-truck">Gedore, Stahlwille and Koken vs tool truck prices (Mac Tools)</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/jump-starters-for-mechanics">Jump starters for mechanics: Milwaukee M18 HOTSHOT deal vs Mac Tools jump boxes</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/cordless-grease-guns-for-mechanics">Cordless grease guns for mechanics: Milwaukee M18 2646 deal vs Snap-on and Mac Tools prices</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/multimeters-for-mechanics">Multimeters for mechanics: Snap-on, Mac and Matco meter prices vs Klein, Milwaukee and Hazet online</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/cordless-ratchets-for-mechanics">Cordless ratchets for mechanics: Snap-on, Mac and Matco prices vs Milwaukee M12 and DeWALT online</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/reciprocating-saws-for-mechanics">Reciprocating saws for mechanics: Hackzall vs Sawzall vs DeWALT prices, and what Snap-on and Mac charge</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/brake-job-tools-for-mechanics">Brake job tools for mechanics: caliper press, caliper file and hanger prices vs Snap-on and Mac Tools</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/heat-guns-for-mechanics">Heat guns for mechanics: Milwaukee M18 2688-20 price vs Snap-on CTHG9050 and Mac Tools</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/ball-joint-separators-for-mechanics">Ball joint separators for mechanics: Hazet 1779-1 puller price vs Snap-on and Mac Tools</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/oxygen-sensor-sockets-for-mechanics">Oxygen sensor sockets for mechanics: Hazet 4680-5 price vs Snap-on and Mac Tools</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/wheel-hub-cleaners-for-mechanics">Wheel hub cleaners for mechanics: Hazet 4960R-160/4 hub grinder price vs Blue-Point, Matco and Mac Tools</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/mechanic-creepers-for-mechanics">Mechanic creepers for mechanics: Hazet 195N-3 creeper seat price vs Snap-on, Matco and Mac Tools</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/snap-ring-pliers-for-mechanics">Snap ring pliers for mechanics: Knipex, Milwaukee and Astro circlip pliers prices vs Snap-on, Matco and Mac Tools</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/air-ratchets-for-mechanics">Air ratchets for mechanics: Hazet 9021P-2 mini air ratchet price vs Snap-on, Matco and Mac Tools</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/lug-nut-sockets-for-mechanics">Lug nut sockets for mechanics: Hazet and Koken wheel socket prices vs Blue-Point, Matco and Mac Tools</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/hazet-torque-wrenches-for-mechanics">Hazet torque wrenches for mechanics: hex-bit, insert and ratchet-head prices vs Snap-on, Matco and Mac Tools</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/insulated-wrenches-for-ev-hybrid-work">Insulated wrenches for EV and hybrid work: Knipex 1000V open end wrench price vs Snap-on, Matco and Mac Tools</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/hex-keys-for-mechanics">Hex keys for mechanics: Milwaukee folding hex key set price vs Matco and Mac Tools fold-up sets</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/drill-bits-for-mechanics">Drill bits for mechanics: Milwaukee SHOCKWAVE titanium drill bit set price vs Matco and Mac Tools cobalt sets</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/universal-joint-impact-sockets-for-mechanics">Universal joint impact sockets for mechanics: Hazet 1/2" drive swivel socket set price vs Snap-on, Matco and Mac Tools</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/milwaukee-packout-socket-sets-for-mechanics">Which Milwaukee PACKOUT socket set for mechanics? Impact vs hand socket set prices</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/adjustable-wrenches-for-mechanics">Adjustable wrenches for mechanics: how much to spend vs Snap-on, Matco and Mac</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/cooling-system-tools-for-mechanics">Cooling system tools for mechanics: heater core flush, drain pan and hose clamp plier prices</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/torx-and-triple-square-sockets-for-mechanics">Torx and triple square (XZN) sockets for mechanics: how much to spend vs Matco and Mac</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/tool-truck-payment-calculator">Tool truck payment calculator: weeks to pay off, total paid, gap vs online</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/vs">Truck price vs. online pairs, one page per pair</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/books">Books for auto techs: deals on professional automotive books</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/daily">Daily deal posts</Link></li>
          <li><Link className="text-safety-400 hover:underline" href="/brands">All brands</Link></li>
          <li><a className="text-safety-400 hover:underline" href="/llms.txt">/llms.txt</a> and <a className="text-safety-400 hover:underline" href="/sitemap.xml">/sitemap.xml</a></li>
        </ul>
      </section>
    </article>
  );
}
