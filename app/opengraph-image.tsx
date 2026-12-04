import { ImageResponse } from "next/og";

// Preview card shown when a Homigo link is shared on WhatsApp, X, LinkedIn...
export const alt = "Homigo — homes direct from owners";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0e3b33", padding: 72, color: "white" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 64, height: 64, borderRadius: 18, background: "#f2b544", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#0e3b33" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 10.5 12 3l9 7.5" />
                <path d="M5 9.5V21h14V9.5" />
              </svg>
            </div>
            <span style={{ fontSize: 44, fontWeight: 800 }}>homigo</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <span style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>Find the home</span>
            <span style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2, color: "#f2b544" }}>
              you’ll love coming back to.
            </span>
          </div>

          <div style={{ display: "flex", gap: 14 }}>
            {["Zero brokerage", "Verified owners", "List free"].map((t) => (
              <span key={t} style={{ display: "flex", padding: "12px 22px", borderRadius: 999, border: "2px solid rgba(255,255,255,0.25)", fontSize: 26, color: "#c9dad4" }}>
                {t}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", gap: 18, marginLeft: 40 }}>
          <div style={{ width: 170, height: 300, borderRadius: 28, background: "#f2b544" }} />
          <div style={{ width: 170, height: 210, borderRadius: 28, background: "#e58e6a" }} />
        </div>
      </div>
    ),
    size,
  );
}
