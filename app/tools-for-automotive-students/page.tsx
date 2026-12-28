import type { Metadata } from "next";
import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { SignupBlock } from "@/components/SignupBlock";
import { TopSignup } from "@/components/TopSignup";
import { catalogFacts, fmtDate } from "@/lib/facts";
import type { Deal } from "@/lib/deals";

export const revalidate = 300;

const PATH = "/tools-for-automotive-students";
export const metadata: Metadata = {
  title: "Tools for automotive students: Snap-on, Matco, Mac and Tekton student discounts vs online deals",
  description:
    "Starting auto tech school? What the Snap-on, Matco, Mac Tools and Tekton student programs really offer (discount, spending cap, minimum order, financing), what schools say a required set costs, and live online hand-tool deals checked on the seller's page.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "article" },
};

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const CHECKED = "December 6, 2026";
const SNAPON = "https://www.snapon.com/Industrial-Education/Snapon-Program.htm";
const MATCO = "https://www.matcotools.com/tech-ed";
const MAC = "https://www.mactools.com/pages/student-tech-program";
const TEKTON = "https://www.tekton.com/student-program";
const TEKTON_BUNDLE = "https://www.tekton.com/mechanics-master-tool-bundle-bdl99901";
const LATTC = "https://www.lattc.edu/academics/pathways/atm/student-discounts";
const WMCC = "https://www.wmcc.edu/automotive-uniform-and-tools/";

/** Each program's terms as written on its own page, read on CHECKED. */
const PROGRAMS = [
  {
    name: "Snap-on Student Excellence Program (SEP)",
    url: SNAPON,
    discount: "\"Professional quality Snap-on tools at a discount\" on everything in the SEP catalog. The page doesn't print a percentage.",
    cap: "Up to $12,000 of tools at list price while enrolled full time, plus one roll cart or roll cab and one top chest.",
    rules: "Full-time students in an approved school program who are meeting curriculum requirements.",
    pay: "Cards online; the Education Account Manager also takes checks or a purchase order. \"We offer a student payment plan for qualifying students.\"",
  },
  {
    name: "Matco Student Advantage / Tech Ed",
    url: MATCO,
    discount: "\"Save up to 50%\" in the headline and \"Discounted pricing (UP TO 58%) for full time students once registered\" further down, plus monthly web-only promos.",
    cap: "$10,000 in combined net purchases while eligible, one of each catalog item. No shop equipment.",
    rules: "Full-time students at a technical training school; \"Eligibility for special discounts is discontinued when you graduate.\" Extended breaks like summer don't count.",
    pay: "\"Student Financing is available - please see your MATCO Representative for details.\"",
  },
  {
    name: "Mac Tools Student Tech Program (STP)",
    url: MAC,
    discount: "\"Students receive 50% off retail pricing on most items listed in the current Mac Tools price list.\"",
    cap: "Up to $11,000 in total STP purchases. Each order must be at least $200 before tax.",
    rules: "Enrolled in a vocational program, with school ID, enrollment documents and a receipt as proof. No shipping charge; sales tax applies.",
    pay: "Not described on the program page.",
  },
  {
    name: "Tekton Student and Educator Program",
    url: TEKTON,
    discount: "15% off all orders, plus 10% back in rewards.",
    cap: "\"No minimums, no spending limits.\"",
    rules: "Students and educators in qualified skilled-trade programs. Only applies to purchases from Tekton itself, not other stores.",
    pay: "Free shipping on orders of $25 and up.",
  },
];

/** Mac Tools list prices read from each mactools.com product page on CHECKED, for live deals with a close match. */
const MAC_ITEMS: Record<string, { sku: string; title: string; price: number; url: string }> = {
  "knipex-cobra-es-87-51-180": { sku: "P8TGA", title: "Mac Tools 8\" Tongue and Groove Pliers (P8TGA)", price: 45.99, url: "https://www.mactools.com/products/p8tga" },
  "knipex-85-51-250-c-click-hose-clamp-pliers": { sku: "HCP18001", title: "Mac Tools Clic R Hose Clamp Pliers (HCP18001)", price: 41.99, url: "https://www.mactools.com/products/hcp18001" },
  "tekton-trq99903-split-beam-torque-set-outlet": { sku: "TWV250P", title: "Mac Tools Split Beam Torque Wrench (TWV250P), one wrench", price: 459.99, url: "https://www.mactools.com/products/twv250p" },
  "hazet-2152-600-multimeter": { sku: "EM730", title: "Mac Tools Pro Digital Multimeter (EM730)", price: 299.99, url: "https://www.mactools.com/products/em730" },
};

const GROUPS: { id: string; label: string; blurb: string; pick: (d: Deal) => boolean }[] = [
  { id: "sockets", label: "Sockets and ratchets", blurb: "Most school lists start here: 1/4\", 3/8\" and 1/2\" drive, metric and SAE.", pick: (d) => d.category === "sockets-ratchets" },
  { id: "wrenches", label: "Wrenches, pliers and hex keys", blurb: "Combination and ratcheting wrenches, adjustables, cutters and L-keys.", pick: (d) => d.category === "wrenches" },
  { id: "hand", label: "Pliers, bits, picks and shop basics", blurb: "Hose clamp and water pump pliers, bit sets, picks, a magnet cup and a light.", pick: (d) => d.category === "specialty" },
  { id: "meters", label: "Meters and code readers", blurb: "A multimeter and a code reader show up on many lists. (Big-ticket scan tools and cameras are left out here.)", pick: (d) => d.category === "diagnostic" && d.sale_price < 300 },
];

const latest = (ds: Deal[]) => fmtDate(ds.reduce<string | null>((m, d) => (!m || d.checked_at > m ? d.checked_at : m), null));
const a = "text-safety-400 hover:underline";

export default async function ToolsForAutomotiveStudents() {
  const f = await catalogFacts();
  const groups = GROUPS.map((g) => ({ ...g, deals: f.deals.filter(g.pick).sort((x, y) => x.sale_price - y.sale_price) }));
  const shown = groups.flatMap((g) => g.deals);
  const checkedOn = latest(shown);
  const vsMac = f.deals.filter((d) => MAC_ITEMS[d.slug]);

  return (
    <article className="mx-auto max-w-5xl space-y-8 text-steel-300">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Tech school tool guide, prices updated live</p>
        <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Tools for automotive students: student discounts vs online deals</h1>
        <p className="mt-3 max-w-3xl">
          The tool trucks all run student programs, and they can be a good deal. They also come with spending caps, minimum orders and financing that follows you out of school. Below: what the Snap-on, Matco, Mac Tools and Tekton student programs say on their own pages (read {CHECKED}), what one college says its required sets cost, and the {shown.length} hand-tool deal{shown.length === 1 ? "" : "s"} we track right now, prices last checked {checkedOn} on the seller&apos;s page.
        </p>
        <nav aria-label="Jump to a section" className="mt-3 flex flex-wrap gap-2 text-sm">
          <a href="#programs" className="rounded border border-shop-700 px-2 py-1 text-safety-400 hover:border-safety-400">Student programs</a>
          <a href="#cost" className="rounded border border-shop-700 px-2 py-1 text-safety-400 hover:border-safety-400">What a set costs</a>
          {groups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="rounded border border-shop-700 px-2 py-1 text-safety-400 hover:border-safety-400">{g.label} ({g.deals.length})</a>
          ))}
          <a href="#tips" className="rounded border border-shop-700 px-2 py-1 text-safety-400 hover:border-safety-400">Before you sign</a>
        </nav>
      </header>

      <TopSignup source="seo-top-automotive-students" />

      <section aria-labelledby="programs">
        <h2 id="programs" className="mb-2 text-2xl font-black text-white">The student programs, in their own words</h2>
        <p className="mb-3">Read on each program&apos;s page on {CHECKED}. Terms change and your school&apos;s rep may have a different deal, so check before you order.</p>
        <div className="grid gap-4 md:grid-cols-2">
          {PROGRAMS.map((p) => (
            <div key={p.name} className="rounded border border-shop-700 p-4">
              <h3 className="font-black text-white"><a className={a} href={p.url} rel="nofollow noopener" target="_blank">{p.name}</a></h3>
              <ul className="mt-2 space-y-1 text-sm">
                <li><strong className="text-white">Discount:</strong> {p.discount}</li>
                <li><strong className="text-white">Limits:</strong> {p.cap}</li>
                <li><strong className="text-white">Who:</strong> {p.rules}</li>
                <li><strong className="text-white">Paying:</strong> {p.pay}</li>
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm">Tekton also sells an <a className={a} href={TEKTON_BUNDLE} rel="nofollow noopener" target="_blank">Auto Mechanic Core Bundle (BDL99901)</a> at {usd(2485)} on its site today, described as &quot;a starting place for auto mechanics looking to build out a complete tool collection&quot;.</p>
      </section>

      <section aria-labelledby="cost">
        <h2 id="cost" className="mb-2 text-2xl font-black text-white">What a required set costs, from a school&apos;s own page</h2>
        <p className="mb-2"><a className={a} href={WMCC} rel="nofollow noopener" target="_blank">White Mountains Community College</a> (New Hampshire) lists last year&apos;s student package prices for its auto program:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Snap-on: the college&apos;s required tool set with a KRSC46HPC top chest &quot;sold for approximately $3900&quot;.</li>
          <li>Sonic Tools: &quot;approx. $3800 but includes many extras that are not required for our auto program&quot;.</li>
          <li>GearWrench (through Rexel USA): &quot;$2300-$3000, depending on options&quot;.</li>
        </ul>
        <p className="mt-3"><a className={a} href={LATTC} rel="nofollow noopener" target="_blank">LA Trade-Tech College</a> tells its students the vendors on its list give &quot;discounts ranging from 10%–50%&quot;, that students can also buy from &quot;auto parts stores, hardware stores, tool manufacturers, private sales, etc.&quot;, and that &quot;The tools do not need to be purchased all at once.&quot;</p>
      </section>

      {groups.map((g) => (
        <section key={g.id} aria-labelledby={g.id}>
          <h2 id={g.id} className="mb-1 text-2xl font-black text-white">{g.label} ({g.deals.length})</h2>
          <p className="mb-2 text-sm">{g.blurb}</p>
          {g.deals.length ? <DealGrid deals={g.deals} /> : <p>Nothing live in this group right now. <Link className={a} href="/">See all {f.total} current deals</Link>.</p>}
        </section>
      ))}

      {vsMac.length > 0 && (
        <section aria-labelledby="math">
          <h2 id="math" className="mb-2 text-2xl font-black text-white">Do the math: Mac list, Mac at 50% student pricing, and online</h2>
          <p className="mb-2">Mac list prices read on mactools.com {CHECKED}. The &quot;at 50%&quot; figure is just list divided by two. Mac says the 50% applies to &quot;most items&quot;, and every STP order has to total at least $200, so a single pair of pliers can&apos;t go through on its own.</p>
          <ul className="list-disc space-y-2 pl-5">
            {vsMac.map((d) => {
              const m = MAC_ITEMS[d.slug];
              const half = Math.round(m.price * 50) / 100;
              return (
                <li key={d.slug}>
                  <a className={a} href={m.url} rel="nofollow noopener" target="_blank">{m.title}</a>: list <span className="font-mono">{usd(m.price)}</span>, at 50% <span className="font-mono">{usd(half)}</span>. Online: <a className={a} href={`/go/${d.slug}`} rel="nofollow sponsored noopener" target="_blank">{d.title}</a> at {d.retailer}, <span className="font-mono font-semibold text-safety-400">{usd(d.sale_price)}</span>. {half < d.sale_price ? <>If the student price applies, Mac comes out {usd(d.sale_price - half)} lower.</> : <>Even at half price, online is {usd(half - d.sale_price)} lower.</>}
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-sm">So a real student discount can beat a sale price. The catch is everything around it: caps, minimums, and whether you&apos;re paying cash or financing.</p>
        </section>
      )}

      <section aria-labelledby="tips">
        <h2 id="tips" className="mb-2 text-2xl font-black text-white">Before you sign up for a student kit</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Get the required list first.</strong> Buy what the list says, not the biggest kit. The Sonic set quoted above includes &quot;many extras that are not required&quot;.</li>
          <li><strong className="text-white">Buy as the classes need it.</strong> LATTC says each class has its own required tools and instructors tell you when you&apos;ll need them.</li>
          <li><strong className="text-white">Use the discount while you have it.</strong> Matco says eligibility ends when you graduate, and summer break doesn&apos;t count. Snap-on, Mac and Matco all tie the program to being enrolled.</li>
          <li><strong className="text-white">Financing is still debt.</strong> Snap-on and Matco both mention student payment plans or financing through their rep. Before you sign, run the numbers in the <Link className={a} href="/tool-truck-payment-calculator">tool truck payment calculator</Link>.</li>
          <li><strong className="text-white">Mix and match.</strong> One way to split it: student pricing on the big items you want to keep for life, online deals on pliers, bits, lights and sockets. Compare prices on <Link className={a} href="/tool-truck-vs-online-prices">tool truck vs online prices</Link>.</li>
        </ul>
      </section>

      <section aria-labelledby="more">
        <h2 id="more" className="mb-2 text-2xl font-black text-white">More ways to pick</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>By tool: <Link className={a} href="/ratchet-sets-for-mechanics">ratchets</Link>, <Link className={a} href="/wrench-sets-for-mechanics">wrenches</Link>, <Link className={a} href="/screwdriver-sets-for-mechanics">screwdrivers and bits</Link>, <Link className={a} href="/torque-wrenches-for-mechanics">torque wrenches</Link>, <Link className={a} href="/tool-carts-and-storage-for-mechanics">carts and storage</Link>, <Link className={a} href="/scan-tools-for-mechanics">scan tools</Link>.</li>
          <li>By brand: <Link className={a} href="/gearwrench-vs-tekton-for-mechanics">GearWrench vs Tekton</Link>, <Link className={a} href="/knipex-vs-tool-truck-pliers">Knipex vs truck pliers</Link>, <Link className={a} href="/brands">all brands</Link>.</li>
          <li>Buying for a student this Christmas? <Link className={a} href="/christmas-gifts-for-mechanics">Gift deals by budget</Link>.</li>
        </ul>
      </section>

      <section aria-labelledby="sources" className="text-sm">
        <h2 id="sources" className="mb-2 text-xl font-black text-white">Sources</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Deal prices: live from our deals database; each card links to the seller page it was read from, with the check date on the card.</li>
          <li>Student programs, read {CHECKED}: <a className={a} href={SNAPON} rel="nofollow noopener" target="_blank">Snap-on SEP</a>, <a className={a} href={MATCO} rel="nofollow noopener" target="_blank">Matco Tech Ed</a>, <a className={a} href={MAC} rel="nofollow noopener" target="_blank">Mac Tools STP</a>, <a className={a} href={TEKTON} rel="nofollow noopener" target="_blank">Tekton Student and Educator Program</a>, <a className={a} href={TEKTON_BUNDLE} rel="nofollow noopener" target="_blank">Tekton BDL99901</a>.</li>
          <li>School pages, read {CHECKED}: <a className={a} href={WMCC} rel="nofollow noopener" target="_blank">White Mountains CC automotive tools</a>, <a className={a} href={LATTC} rel="nofollow noopener" target="_blank">LATTC tool lists and student discounts</a>.</li>
          <li>Mac Tools: {Object.values(MAC_ITEMS).map((m, i) => (<span key={m.sku}>{i ? ", " : ""}<a className={a} href={m.url} rel="nofollow noopener" target="_blank">{m.sku}</a> ({usd(m.price)})</span>))}, read on mactools.com {CHECKED}.</li>
        </ul>
        <p className="mt-3 text-xs text-steel-400">Off the Truck earns a commission on some of the links above. It doesn&apos;t change the prices we show. We aren&apos;t affiliated with any of the student programs. See <Link className="underline" href="/about-for-ai">how the site works</Link>.</p>
      </section>

      <SignupBlock source="seo-automotive-students" />
    </article>
  );
}
