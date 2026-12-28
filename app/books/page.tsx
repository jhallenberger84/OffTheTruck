import type { Metadata } from "next";
import data from "@/content/books.json";
import { amazonAffiliateUrl } from "@/lib/affiliate";
import { SignupBlock } from "@/components/SignupBlock";

const PATH = "/books";
export const metadata: Metadata = {
  title: "Books for auto techs: deals on professional automotive books",
  description:
    "Deals on professional automotive books: ASE test prep, engine performance, electrical, diesel, HVAC, brakes, shop management and service manuals. Amazon price vs. list price, with the date each price was checked.",
  alternates: { canonical: PATH },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Off the Truck: mechanic tool deals, checked daily" }], url: PATH, type: "website" },
};

type Book = {
  id: string;
  featured?: boolean;
  title: string;
  series?: string;
  headline?: string;
  subheadline?: string;
  blurb?: string;
  cover: string;
  coverWidth: number;
  coverHeight: number;
  banner?: string;
  bannerWidth?: number;
  bannerHeight?: number;
  alt: string;
  kindleUrl?: string | null;
  kindlePrice?: string;
  paperbackUrl?: string | null;
  paperbackPrice?: string;
};
type ComingBook = Book & { book: number; release: string; covers?: string };
type BookDeal = {
  asin: string;
  title: string;
  author: string;
  format: string;
  category: string;
  url: string;
  price: number;
  listPrice: number;
  listPriceLabel?: string;
  checkedAt: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
};

const LIVE = data.live as Book[];
const COMING = data.comingSoon as ComingBook[];
const CLASSIC = ((data as { classicShopManual?: Book[] }).classicShopManual ?? []) as Book[];
const FEATURED = LIVE.find((b) => b.featured) ?? LIVE[0];
const MORE = LIVE.filter((b) => b.id !== FEATURED.id);

/** Deals at or above this percent off list are marked "Top deal". */
const TOP_DEAL_PCT = 20;

const pctOff = (d: BookDeal) => Math.round(((d.listPrice - d.price) / d.listPrice) * 100);
const DEALS = ((data as { deals?: BookDeal[] }).deals ?? [])
  .filter((d) => d.listPrice > d.price)
  .sort((a, b) => pctOff(b) - pctOff(a) || b.listPrice - b.price - (a.listPrice - a.price));

// Amazon links are affiliate links: tagged via lib/affiliate.ts, marked like the /go links on deal cards.
const AMAZON_REL = "nofollow sponsored noopener";

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const checkedDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

function AmazonLinks({ book, big = false }: { book: Book; big?: boolean }) {
  const cls = big
    ? "rounded-md border border-safety-500 px-3 py-1.5 text-sm font-semibold text-safety-400 hover:bg-safety-500 hover:text-black"
    : "text-sm text-safety-400 underline decoration-shop-600 underline-offset-2 hover:text-white";
  if (!book.kindleUrl && !book.paperbackUrl) return null;
  return (
    <p className="flex flex-wrap gap-2">
      {book.kindleUrl && (
        <a className={cls} href={amazonAffiliateUrl(book.kindleUrl)} rel={AMAZON_REL} target="_blank">
          Kindle on Amazon{book.kindlePrice ? ` (${book.kindlePrice})` : ""}
        </a>
      )}
      {book.paperbackUrl && (
        <a className={cls} href={amazonAffiliateUrl(book.paperbackUrl)} rel={AMAZON_REL} target="_blank">
          Paperback on Amazon{book.paperbackPrice ? ` (${book.paperbackPrice})` : ""}
        </a>
      )}
    </p>
  );
}

function DealCard({ d }: { d: BookDeal }) {
  const off = pctOff(d);
  const href = amazonAffiliateUrl(d.url);
  const top = off >= TOP_DEAL_PCT;
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-shop-700 bg-shop-900 shadow-lg shadow-black/30">
      <a href={href} rel={AMAZON_REL} target="_blank" className="relative flex h-56 items-center justify-center bg-white p-3" tabIndex={-1} aria-hidden>
        <img src={d.image} alt="" width={d.imageWidth} height={d.imageHeight} loading="lazy" decoding="async" className="h-full w-auto object-contain" />
        {top ? (
          <span className="absolute left-0 top-3 rounded-r-md bg-shop-950 px-2.5 py-1 text-xs font-black uppercase tracking-wider text-safety-400 shadow">Top deal</span>
        ) : null}
        {off > 0 ? (
          <span className="absolute right-2 top-2 flex h-14 w-14 rotate-6 flex-col items-center justify-center rounded-full bg-safety-500 text-black shadow-md ring-2 ring-black/80">
            <span className="text-lg font-black leading-none">{off}%</span>
            <span className="text-[11px] font-bold uppercase leading-none">off</span>
          </span>
        ) : null}
      </a>
      <div className="h-1 hazard" aria-hidden />
      <div className="flex flex-1 flex-col p-4">
        <p className="mb-2 text-xs text-steel-400">{d.category} · {d.format}</p>
        <h3 className="text-[15px] font-semibold leading-snug text-white">
          <a href={href} rel={AMAZON_REL} target="_blank" className="hover:text-safety-400">{d.title}</a>
        </h3>
        <p className="mt-1 text-xs text-steel-400">{d.author}</p>
        <div className="mt-3 flex flex-wrap items-end gap-x-3 gap-y-1">
          <span className="font-mono text-3xl font-black tracking-tight text-safety-400">{usd(d.price)}</span>
          <span className="pb-1 text-sm text-steel-400">
            <span className="line-through">{usd(d.listPrice)}</span> <span className="text-xs">{(d.listPriceLabel || "List Price").toLowerCase()}</span>
          </span>
        </div>
        <p className="mt-1 text-sm font-bold text-green-400">You save {usd(d.listPrice - d.price)} ({off}%)</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-xs text-steel-400">
          <span><span className="font-semibold text-steel-300">Amazon</span> · checked {checkedDate(d.checkedAt)}</span>
          <a href={href} rel={AMAZON_REL} target="_blank" className="inline-flex shrink-0 items-center gap-1 rounded-md bg-safety-500 px-3 py-2 text-sm font-black uppercase tracking-wide text-black hover:bg-safety-400">
            Check price
          </a>
        </div>
      </div>
    </article>
  );
}

export default function BooksPage() {
  const topCount = DEALS.filter((d) => pctOff(d) >= TOP_DEAL_PCT).length;
  const latest = DEALS.map((d) => d.checkedAt).sort().at(-1);
  return (
    <article className="mx-auto max-w-5xl space-y-10 text-steel-300">
      <header className="space-y-3">
        <h1 className="text-3xl font-black text-white sm:text-4xl">Books for auto techs</h1>
        <p className="max-w-2xl">
          Professional automotive books worth a look, with the current Amazon price next to the list price. ASE test prep, engine performance, brakes, diesel, HVAC, shop management and Haynes service manuals.
          {latest ? <> Prices checked {checkedDate(latest)}.</> : null}
        </p>
        <p className="text-xs text-steel-400">Amazon links are affiliate links. As an Amazon Associate I earn from qualifying purchases.</p>
      </header>

      <section aria-label="Shop manuals" className="space-y-6">
        <div className="rounded-lg border border-shop-700 bg-shop-900 p-4 sm:p-6">
          <div className="grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-center">
            <img
              src={FEATURED.banner ?? FEATURED.cover}
              alt={FEATURED.alt}
              width={FEATURED.bannerWidth ?? FEATURED.coverWidth}
              height={FEATURED.bannerHeight ?? FEATURED.coverHeight}
              className="h-auto w-full rounded-md border border-shop-700"
            />
            <div className="space-y-3">
              {FEATURED.series && <p className="text-xs uppercase tracking-wide text-steel-400">{FEATURED.series}</p>}
              <h2 className="text-2xl font-black leading-tight text-white">{FEATURED.title}</h2>
              {FEATURED.subheadline && <p className="font-semibold text-steel-300">{FEATURED.subheadline}</p>}
              {FEATURED.blurb && <p className="text-sm leading-relaxed">{FEATURED.blurb}</p>}
              <AmazonLinks book={FEATURED} big />
            </div>
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {MORE.map((b) => (
            <li key={b.id} className="flex flex-col gap-2 rounded-lg border border-shop-700 bg-shop-900 p-3">
              <img src={b.cover} alt={b.alt} width={b.coverWidth} height={b.coverHeight} loading="lazy" decoding="async" className="h-auto w-full rounded" />
              <p className="text-sm font-bold leading-snug text-white">{b.title}</p>
              {b.subheadline && <p className="text-xs text-steel-400">{b.subheadline}</p>}
              <div className="mt-auto"><AmazonLinks book={b} /></div>
            </li>
          ))}
        </ul>
        <p className="text-xs text-steel-400">
          These are independent compilations of public-domain U.S. Government works. They are not published, endorsed, or authorized by any government agency.
        </p>
      </section>

      {CLASSIC.length > 0 && (
        <section aria-labelledby="classic">
          <h2 id="classic" className="mb-4 text-2xl font-black text-white">The Classic Shop Manual</h2>
          {CLASSIC.map((b) => (
            <div key={b.id} className="rounded-lg border border-shop-700 bg-shop-900 p-4 sm:p-6">
              <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,5fr)] md:items-center">
                <img
                  src={b.cover}
                  alt={b.alt}
                  width={b.coverWidth}
                  height={b.coverHeight}
                  decoding="async"
                  className="mx-auto h-auto w-full max-w-[280px] rounded-md border border-shop-700"
                />
                <div className="space-y-3">
                  {b.series && <p className="text-xs uppercase tracking-wide text-steel-400">{b.series}</p>}
                  <h3 className="text-2xl font-black leading-tight text-white">{b.title}</h3>
                  {b.subheadline && <p className="font-semibold text-steel-300">{b.subheadline}</p>}
                  {b.blurb && <p className="text-sm leading-relaxed">{b.blurb}</p>}
                  <p className="text-sm font-bold text-green-400">Available now</p>
                  <AmazonLinks book={b} big />
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      <section aria-labelledby="deals">
        <h2 id="deals" className="mb-2 text-2xl font-black text-white">Book deals</h2>
        <p className="mb-4 max-w-2xl text-sm">
          {DEALS.length} professional automotive books priced below Amazon&apos;s list price, biggest discount first.
          {topCount ? <> {topCount} are {TOP_DEAL_PCT}% or more off, marked Top deal.</> : null}
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DEALS.map((d) => <DealCard key={d.asin} d={d} />)}
        </div>
        <p className="mt-3 text-xs text-steel-400">
          Prices are the Amazon buy-box price for a new copy, read on the Amazon product page on the date shown. Amazon prices change often, so check the listing before you buy.
        </p>
      </section>

      <SignupBlock source="books" />

      <section aria-labelledby="coming">
        <h2 id="coming" className="mb-2 text-2xl font-black text-white">Coming soon: Classic Shop Manual series</h2>
        <p className="mb-4 max-w-2xl text-sm">
          One book a week starting Dec 12, 2026. The series puts the shop books of early twentieth-century America back on the bench. Each title is an annotated historical record of shop practice, not a modern service or safety manual.
        </p>
        <ol className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {COMING.map((b) => (
            <li key={b.id} className="flex flex-col gap-2 rounded-lg border border-shop-700 p-3">
              <img src={b.cover} alt={b.alt} width={b.coverWidth} height={b.coverHeight} loading="lazy" decoding="async" className="mx-auto h-auto w-full max-w-[180px] rounded" />
              <p className="text-xs font-bold uppercase tracking-wide text-safety-400">Book {b.book} · {b.release}</p>
              <p className="text-sm font-bold leading-snug text-white">{b.title}</p>
              {b.covers && <p className="text-xs text-steel-400">{b.covers}</p>}
              <AmazonLinks book={b} />
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
