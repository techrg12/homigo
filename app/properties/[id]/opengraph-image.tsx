import { ImageResponse } from "next/og";
import { listings } from "@/lib/dummy-data";

// Per-listing share card: title, price and location. Swap the dummy lookup for a DB query.
export const alt = "Property on Homigo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const tileColors: Record<string, string> = {
  "bg-amber": "#f2b544",
  "bg-sage": "#9fc7b9",
  "bg-clay": "#e58e6a",
  "bg-lilac": "#d8cff0",
  "bg-mist": "#bfd9ef",
  "bg-peach": "#f5d9c8",
};

export default async function PropertyOpengraphImage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = listings.find((l) => l.id === Number(id));
  const tile = (listing && tileColors[listing.bg]) ?? "#f2b544";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f6f4ee", color: "#15201b" }}>
        <div style={{ width: 460, height: "100%", background: tile, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <svg width="340" height="300" viewBox="0 0 200 160" fill="none" stroke="#0e3b33" strokeWidth="3" strokeLinejoin="round">
            <path d="M30 160V30h80v130M110 160V70h70v90M50 50h15M80 50h15M50 75h15M80 75h15M50 100h15M80 100h15M50 125h15M80 125h15M128 90h12M152 90h12M128 115h12M152 115h12" />
          </svg>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64 }}>
          <div style={{ display: "flex", gap: 12 }}>
            <span style={{ display: "flex", padding: "10px 20px", borderRadius: 999, background: "white", fontSize: 24, fontWeight: 700 }}>
              {listing?.tag ?? "For sale"}
            </span>
            {listing?.verified && (
              <span style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", borderRadius: 999, background: "#0e3b33", color: "white", fontSize: 24, fontWeight: 700 }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f2b544" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 12 5 5 9-10" />
                </svg>
                Owner verified
              </span>
            )}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1 }}>{listing?.title ?? "Home on Homigo"}</span>
            <span style={{ fontSize: 30, color: "#4b5751" }}>{listing?.location ?? ""}</span>
            <span style={{ fontSize: 64, fontWeight: 800, color: "#0e6b5c" }}>{listing?.price ?? ""}</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: "#0e3b33", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f2b544" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 10.5 12 3l9 7.5" />
                <path d="M5 9.5V21h14V9.5" />
              </svg>
            </div>
            <span style={{ fontSize: 32, fontWeight: 800 }}>homigo</span>
            <span style={{ fontSize: 26, color: "#4b5751" }}>· No brokerage</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
