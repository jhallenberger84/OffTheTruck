import { revalidateTag } from "next/cache";

export const DEALS_CACHE_TAG = "ott-deals";
export const SPONSOR_CACHE_TAG = "ott-sponsor";

declare global {
  // eslint-disable-next-line no-var
  var __ottCatalog: { pending?: Promise<unknown>; failedUntil?: number } | undefined;
}

export function invalidateDeals() {
  // Don't let a later request join a catalog read that started before this edit.
  if (globalThis.__ottCatalog) globalThis.__ottCatalog.pending = undefined;
  revalidateTag(DEALS_CACHE_TAG);
}
