import { unstable_cache } from "next/cache";
import { db, hasDb, logError } from "./db";
import { SPONSOR_CACHE_TAG } from "./dealCache";

export type ActiveSponsor = { id: number; sponsor_name: string; headline: string | null; url: string } | null;

async function loadSponsor(): Promise<ActiveSponsor> {
  const sql = await db();
  if (!sql) return null;
  const [r] = await sql`
    select id, sponsor_name, headline, url from sponsor_weeks
    where status in ('booked','live')
      and week_start <= (now() at time zone 'America/Chicago')::date
      and week_start + 7 > (now() at time zone 'America/Chicago')::date
    order by week_start desc limit 1`;
  return r ? { id: r.id as number, sponsor_name: r.sponsor_name as string, headline: r.headline as string | null, url: r.url as string } : null;
}

declare global {
  // eslint-disable-next-line no-var
  var __ottSponsorFailedUntil: number | undefined;
  // eslint-disable-next-line no-var
  var __ottSponsorPending: Promise<ActiveSponsor> | undefined;
}

const cachedSponsor = unstable_cache(async (_day: string): Promise<ActiveSponsor> => {
  if ((globalThis.__ottSponsorFailedUntil ?? 0) > Date.now()) throw new Error("Sponsor data temporarily unavailable");
  try {
    if (!globalThis.__ottSponsorPending) {
      globalThis.__ottSponsorPending = loadSponsor().finally(() => {
        globalThis.__ottSponsorPending = undefined;
      });
    }
    return await globalThis.__ottSponsorPending;
  } catch (e) {
    globalThis.__ottSponsorFailedUntil = Date.now() + 60_000;
    await logError("activeSponsor", e);
    throw e;
  }
}, ["ott-active-sponsor-v1"], { revalidate: 3600, tags: [SPONSOR_CACHE_TAG] });

/** The sponsor booked for the current week (Monday start, America/Chicago), if any. */
export async function activeSponsor(): Promise<ActiveSponsor> {
  if (!hasDb) return null;
  try {
    const day = new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
    return await cachedSponsor(day);
  } catch {
    return null;
  }
}
