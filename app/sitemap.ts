import type { MetadataRoute } from "next";
import { brandsOf, getActiveDeals } from "@/lib/deals";
import { getDailyPosts } from "@/lib/daily";
import { getTruckPairs } from "@/lib/pairs";
import { CATEGORIES, SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const deals = await getActiveDeals();
  const now = new Date();
  const pairs = await getTruckPairs();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    ...CATEGORIES.map((c) => ({ url: `${SITE_URL}/c/${c.slug}`, lastModified: now, changeFrequency: "daily" as const, priority: 0.8 })),
    { url: `${SITE_URL}/brands`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...brandsOf(deals).map((b) => ({ url: `${SITE_URL}/b/${b.slug}`, lastModified: now, changeFrequency: "daily" as const, priority: 0.6 })),
    { url: `${SITE_URL}/daily`, changeFrequency: "daily", priority: 0.7 },
    ...getDailyPosts().map((p) => ({ url: `${SITE_URL}/daily/${p.date}`, lastModified: new Date(`${p.date}T12:00:00Z`), changeFrequency: "never" as const, priority: 0.5 })),
    { url: `${SITE_URL}/tool-truck-vs-online-prices`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/milwaukee-vs-dewalt-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/knipex-vs-tool-truck-pliers`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/black-friday-tool-deals-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/gearwrench-vs-tekton-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/wera-vs-tool-truck-tools`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/impact-socket-sets-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/impact-wrenches-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/ratchet-sets-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/scan-tools-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/cordless-tool-batteries-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/tool-carts-and-storage-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/torque-wrenches-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/wrench-sets-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/screwdriver-sets-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/work-lights-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/die-grinders-and-cut-off-tools-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/tire-inflators-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/hazet-vs-tool-truck-tools`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/christmas-gifts-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/tools-for-automotive-students`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/tool-warranties-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/matco-vs-mac-tools-prices`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/gedore-stahlwille-koken-vs-tool-truck`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/jump-starters-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/cordless-grease-guns-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/multimeters-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/cordless-ratchets-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/reciprocating-saws-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/brake-job-tools-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/heat-guns-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/ball-joint-separators-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/oxygen-sensor-sockets-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/wheel-hub-cleaners-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/mechanic-creepers-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/snap-ring-pliers-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/air-ratchets-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/lug-nut-sockets-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/hazet-torque-wrenches-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/insulated-wrenches-for-ev-hybrid-work`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/hex-keys-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/drill-bits-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/universal-joint-impact-sockets-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/milwaukee-packout-socket-sets-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/adjustable-wrenches-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/cooling-system-tools-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/torx-and-triple-square-sockets-for-mechanics`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/tool-truck-payment-calculator`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/vs`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
    ...pairs.map((p) => ({ url: `${SITE_URL}/vs/${p.slug}`, lastModified: now, changeFrequency: "daily" as const, priority: 0.6 })),
    { url: `${SITE_URL}/about-for-ai`, lastModified: now, changeFrequency: "weekly", priority: 0.4 },
    { url: `${SITE_URL}/books`, changeFrequency: "weekly", priority: 0.3 },
    { url: `${SITE_URL}/submit`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/sponsor`, changeFrequency: "monthly", priority: 0.4 },
  ];
}
