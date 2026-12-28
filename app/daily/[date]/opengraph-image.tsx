import { ImageResponse } from "next/og";
import { dailyLabel, getDailyPost } from "@/lib/daily";

// Test 39: daily posts get their own share card (the post's headline) instead of the generic site image.
// Revert: delete this file and ./twitter-image.tsx; the page falls back to /opengraph-image.
export const alt = "Today's tool deal from Off the Truck";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 86400;

const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

export default async function OG({ params }: { params: Promise<{ date: string }> }) {
  const { date } = await params;
  const p = getDailyPost(date);
  const headline = p ? clip(p.subject, 110) : "Know the price before the truck pulls up.";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", backgroundColor: "#1a1d20", color: "#fff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", height: 16, backgroundColor: "#ff6a13" }} />
        <div style={{ display: "flex", flexDirection: "column", padding: "44px 64px", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 900, color: "#ff8538", letterSpacing: 3 }}>
            {p ? `TOOL DEAL · ${dailyLabel(p.date).toUpperCase()}` : "TOOL DEALS FOR AUTO TECHS"}
          </div>
          <div style={{ display: "flex", fontSize: headline.length > 70 ? 56 : 68, fontWeight: 900, lineHeight: 1.15, marginTop: 30 }}>{headline}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 64px 30px", fontSize: 30 }}>
          <span style={{ fontWeight: 900 }}>OFF THE <span style={{ color: "#ff6a13", marginLeft: 10 }}>TRUCK</span></span>
          <span style={{ color: "#b9c0c6" }}>offthetruckhq.com · prices checked daily</span>
        </div>
      </div>
    ),
    size
  );
}
