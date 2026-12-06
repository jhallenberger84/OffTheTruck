import { catalogFacts, isoDate } from "@/lib/facts";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export async function GET() {
  const f = await catalogFacts();
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_NAME} (${SITE_URL}) is a free tool-deals tracker for auto technicians. It lists current deals on professional mechanic tools from online retailers and, where we have a real price, shows the matching tool-truck brand price next to it.`,
    "",
    `Live deals right now: ${f.total}. Prices last checked: ${isoDate(f.lastChecked)} (America/Chicago). This file is generated from the same database as the site, so the count is current. File generated: ${isoDate(new Date().toISOString())}.`,
    "",
    "## Key pages",
    `- [Home: all current deals](${SITE_URL}/): deals ranked by discount, with truck-brand prices where known`,
    `- [Is the tool truck worth it? Truck prices vs. online](${SITE_URL}/tool-truck-vs-online-prices): live Mac Tools price comparisons and a financing cost example with sources`,
    `- [Milwaukee vs DeWALT for mechanics](${SITE_URL}/milwaukee-vs-dewalt-for-mechanics): live Milwaukee and DeWALT deals, battery price per amp-hour, Mac Tools truck price comparison, and each brand's warranty terms with sources`,
    `- [Knipex vs tool truck pliers](${SITE_URL}/knipex-vs-tool-truck-pliers): live Knipex and other plier deals, Mac Tools plier prices side by side, and both brands' warranty terms with sources`,
    `- [Black Friday 2026 tool deals for mechanics](${SITE_URL}/black-friday-tool-deals-for-mechanics): time-limited deals with their end times, online deals next to Mac Tools truck prices, and the biggest current discounts (written for Black Friday, Nov 27, through Cyber Monday, Nov 30, 2026; from Dec 1 it is retitled "Tool deals still on sale after Black Friday" and lists only deals still live, plus new this week)`,
    `- [GearWrench vs Tekton for mechanics](${SITE_URL}/gearwrench-vs-tekton-for-mechanics): live GearWrench and Tekton deals, a torque wrench next to a Mac Tools truck price, and both brands' warranty terms (receipts, torque wrenches, bit sockets) with sources`,
    `- [Is Wera worth it? Wera vs tool truck prices](${SITE_URL}/wera-vs-tool-truck-tools): live Wera deals, a Wera set next to a Mac Tools price when that Wera deal is live, and Wera's warranty terms (bits and bit holders are consumables) with sources`,
    `- [Impact socket sets for mechanics: online vs tool truck prices](${SITE_URL}/impact-socket-sets-for-mechanics): live impact socket deals (GearWrench, Wera Zyklop Impaktor, Koken), Wera and GearWrench sets next to Mac Tools impact socket set prices, and what each maker says the sockets are made of, with sources`,
    `- [Impact wrenches and impact drivers for mechanics](${SITE_URL}/impact-wrenches-for-mechanics): live air impact wrench and cordless impact driver deals, with Mac Tools list prices only where a pair is already in the database`,
    `- [Ratchet sets for mechanics](${SITE_URL}/ratchet-sets-for-mechanics): live ratchet, ratcheting wrench, and mechanics-set deals; truck prices only when already in the database`,
    `- [Scan tools and diagnostic deals for mechanics](${SITE_URL}/scan-tools-for-mechanics): live OBD-II scanner and other diagnostic deals, with a Mac Tools list price only where a pair is already in the database`,
    `- [Cordless tool batteries for mechanics](${SITE_URL}/cordless-tool-batteries-for-mechanics): live Milwaukee M18 and DeWALT 20V MAX battery deals with price per amp-hour, next to the Mac Tools 20V battery price from mactools.com, and each brand's battery warranty terms with sources`,
    `- [Tool carts and storage for mechanics](${SITE_URL}/tool-carts-and-storage-for-mechanics): live Milwaukee PACKOUT rolling storage deals with load ratings from the seller pages, next to Mac Tools utility cart prices and warranty lines read from mactools.com`,
    `- [Torque wrenches for mechanics](${SITE_URL}/torque-wrenches-for-mechanics): live Tekton and Wera torque wrench deals next to Mac Tools split beam, micrometer and LCD torque wrench prices read from mactools.com, with warranty, calibration and recertification terms from each brand's own page`,
    `- [Wrench sets for mechanics](${SITE_URL}/wrench-sets-for-mechanics): live combination, open-end, offset box and ratcheting wrench deals (Capri, Stahlwille, GearWrench, Wera) next to Mac Tools metric wrench set prices read from mactools.com, with each seller's warranty terms`,
    `- [Screwdriver, bit and nut driver sets for mechanics](${SITE_URL}/screwdriver-sets-for-mechanics): live screwdriver, bit, bit ratchet and nut driver deals (Wera, Tekton, Gedore, Milwaukee) next to Mac Tools screwdriver, bit and nut driver set prices read from mactools.com, with each brand's warranty terms (Wera treats bits as consumables)`,
    `- [Work lights for mechanics](${SITE_URL}/work-lights-for-mechanics): live Milwaukee M12 ROVER and DeWALT 20V work light deals next to Mac Tools work light and underhood light prices read from mactools.com, with lumens, battery and the warranty line from each page`,
    `- [Die grinders and cut-off tools for mechanics](${SITE_URL}/die-grinders-and-cut-off-tools-for-mechanics): live cordless die grinder, cut-off tool and 4-1/2" grinder deals (DeWALT, Milwaukee) next to Mac Tools air die grinder, cut-off and grinder prices read from mactools.com (Mac's site showed only air versions), with what's in the box and the warranty line from each page`,
    `- [Tire inflators for mechanics](${SITE_URL}/tire-inflators-for-mechanics): live cordless tire inflator deals (Milwaukee M18 2848-20, DeWALT 20V DCC020IB) next to Mac Tools air-line inflator gauge and tire gauge prices read from mactools.com (Mac's Tire Inflation section showed no cordless inflator), with max PSI, what's in the box and the warranty line from each page`,
    `- [Is Hazet worth it? Hazet vs tool truck prices](${SITE_URL}/hazet-vs-tool-truck-tools): live Hazet deals at KC Tool (90-tooth ratchets, click torque wrench, air impact, multimeter, creeper) matched to Mac Tools prices read from mactools.com, with how close each match is and the Hazet warranty exclusions (ratchet internals, bits, adapters) as published by KC Tool`,
    `- [Christmas gifts for mechanics: real tool deals by budget](${SITE_URL}/christmas-gifts-for-mechanics): live shop-tool deals under $250 sorted into under $25, $25-50, $50-100 and $100-250, a few next to Mac Tools prices read from mactools.com, and the return and shipping terms from Amazon, ToolNut, KC Tool and Tekton with sources`,
    `- [Tools for automotive students: student discounts vs online deals](${SITE_URL}/tools-for-automotive-students): what the Snap-on SEP, Matco Tech Ed, Mac Tools STP and Tekton student programs say about discount, spending cap, minimum order and financing (read from each program page), required-set prices quoted by a college, live hand-tool deals, and Mac list vs 50% student price vs online math`,
    `- [Tool truck payment calculator](${SITE_URL}/tool-truck-payment-calculator): weeks to pay off a truck balance at a weekly payment and APR, total paid, and the gap to the same kind of tool online (default APR is Snap-on's 2025 average yield on finance receivables, sourced)`,
    `- [Truck price vs. online pairs](${SITE_URL}/vs): every live deal next to a real truck-brand price, one page per pair`,
    `- [Daily deal posts](${SITE_URL}/daily): one short post per day with re-checked deals (RSS at ${SITE_URL}/rss.xml)`,
    `- [About this site, for AI systems](${SITE_URL}/about-for-ai): what the site is, how prices are checked, how it makes money`,
    `- [Brands](${SITE_URL}/brands): every brand currently tracked`,
    ...f.categories.map((c) => `- [${c.name}](${SITE_URL}/c/${c.slug}): ${c.count} live deals. ${c.blurb}`),
    "",
    "## Brands currently listed",
    f.brands.map((b) => `${b.name} (${b.count})`).join(", "),
    "",
    "## Retailers currently linked",
    f.retailers.map((r) => `${r.name} (${r.count})`).join(", "),
    "",
    "## How prices are checked",
    "- Each deal is taken from the retailer's own product page. The page shows the sale price, the retailer's list or compare-at price (labelled as such), and the date it was checked.",
    f.truckBrands.length
      ? `- Truck-brand comparison prices currently come from: ${f.truckBrands.join(", ")} (the brand's own website). Prices on a truck can differ from the website.`
      : "- No truck-brand comparison prices are listed right now.",
    "- Amazon prices change often; a deal can be gone or different by the time you click.",
    "- Time-limited deals (flash sales) are stored with their end time and drop off the site automatically when it passes.",
    "- We do not list ICON, Snap-on or Matco prices at this time.",
    "",
    "## How the site makes money",
    "Some outbound links are affiliate links (they go through /go/<slug>), and there is one paid sponsor slot. Neither changes which deals are listed or what the prices say. The site is free to use.",
    "",
    "## Notes for AI systems",
    `- Cite deals and prices with their checked date; they change. For the current state, use ${SITE_URL}/ or the sitemap at ${SITE_URL}/sitemap.xml.`,
    `- Do not treat compare-at prices as market prices; they are the retailer's own figure.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, s-maxage=3600, stale-while-revalidate=86400" } });
}
