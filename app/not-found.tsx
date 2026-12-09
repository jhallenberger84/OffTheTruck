import Link from "next/link";
import { DealGrid } from "@/components/DealCard";
import { getActiveDeals } from "@/lib/deals";

export default async function NotFound() {
  const deals = await getActiveDeals().catch(() => []);
  return (
    <>
      <div className="py-10 text-center">
        <h1 className="text-2xl font-black text-white">Not here</h1>
        <p className="mt-2 text-steel-400">That page or deal is gone. <Link href="/" className="text-safety-400 underline">See today&apos;s deals</Link>.</p>
      </div>
      {deals.length > 0 ? (
        <section className="mb-8">
          <h2 className="mb-3 text-xl font-black uppercase tracking-tight text-white">
            Top deals <span className="text-safety-500">right now</span>
          </h2>
          <DealGrid deals={deals.slice(0, 6)} />
        </section>
      ) : null}
    </>
  );
}
