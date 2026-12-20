import { ImageResponse } from "next/og";

/* The share picture for every page: shown when a link to the site is posted
   on LinkedIn, X, WhatsApp or Slack. Plain type on the site's pale water. */
export const alt = "Arcaven Solutions: Shopify customer support, AI and human";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #e8f1f8 0%, #dae7f1 60%, #dcebf5 100%)",
          color: "#0f1b33",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, letterSpacing: "-0.01em" }}>
          Arcaven Solutions<span style={{ color: "#0a7ab9" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, lineHeight: 1.08, letterSpacing: "-0.02em", maxWidth: 980 }}>
            Shopify customer support that never clocks out.
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 30, color: "#4d5a6e", fontFamily: "sans-serif" }}>
            AI agents and a real team, for e-commerce brands in the US, UK, Canada and Australia.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
