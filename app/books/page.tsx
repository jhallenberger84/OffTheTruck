import type { Metadata } from "next";
import data from "@/content/books.json";
import { amazonAffiliateUrl } from "@/lib/affiliate";

const PATH = "/books";
export const metadata: Metadata = {
  title: "Shop Manuals by Jacob",
  description:
    "Annotated shop manuals from Jacob Hallenberger, who runs Off the Truck: The US Government's Guide to Vehicle Maintenance and more, published on Amazon.",
  alternates: { canonical: PATH },
  openGraph: { url: PATH, type: "website" },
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

const LIVE = data.live as Book[];
const COMING = data.comingSoon as ComingBook[];
const FEATURED = LIVE.find((b) => b.featured) ?? LIVE[0];
const MORE = LIVE.filter((b) => b.id !== FEATURED.id);

// Amazon links are affiliate links: tagged via lib/affiliate.ts, marked like the /go links on deal cards.
const AMAZON_REL = "nofollow sponsored noopener";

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

export default function BooksPage() {
  return (
    <article className="mx-auto max-w-4xl space-y-10 text-steel-300">
      <header className="space-y-3">
        <h1 className="text-3xl font-black text-white sm:text-4xl">Shop Manuals by Jacob</h1>
        <p className="max-w-2xl">
          These are books that Jacob Hallenberger, who runs Off the Truck and works in automotive repair and management, annotated and published on Amazon KDP. Each one is built from old public-domain manuals, with an original Editor&apos;s Note by Jacob at the start of every chapter.
        </p>
        <p className="text-xs text-steel-400">Amazon links are affiliate links. As an Amazon Associate I earn from qualifying purchases.</p>
      </header>

      <section aria-labelledby="featured" className="rounded-lg border border-shop-700 bg-shop-900 p-4 sm:p-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-safety-400">Best fit for techs</p>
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
            <h2 id="featured" className="text-2xl font-black leading-tight text-white">{FEATURED.title}</h2>
            {FEATURED.subheadline && <p className="font-semibold text-steel-300">{FEATURED.subheadline}</p>}
            {FEATURED.blurb && <p className="text-sm leading-relaxed">{FEATURED.blurb}</p>}
            <AmazonLinks book={FEATURED} big />
          </div>
        </div>
      </section>

      <section aria-labelledby="more">
        <h2 id="more" className="mb-4 text-2xl font-black text-white">More from Jacob</h2>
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
        <p className="mt-4 text-xs text-steel-400">
          These are independent compilations of public-domain U.S. Government works. They are not published, endorsed, or authorized by any government agency.
        </p>
      </section>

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
