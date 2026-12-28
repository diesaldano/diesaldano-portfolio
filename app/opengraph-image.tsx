import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Diego Saldaño — Forward Deployed Engineering, AI y Software Engineering";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f3f2ee",
          color: "#171715",
          padding: "72px",
          fontFamily: "Arial, sans-serif"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 3 }}>
          <span>DS®</span>
          <span>ARGENTINA · 2026</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 24, letterSpacing: 4, color: "#55554f" }}>
            FORWARD DEPLOYED ENGINEERING · AI · SOFTWARE
          </div>
          <div style={{ fontSize: 76, lineHeight: 1.05, fontWeight: 700, letterSpacing: -3 }}>
            Diego Saldaño
          </div>
          <div style={{ fontSize: 32, color: "#45453f" }}>
            Diseño e implemento soluciones para problemas reales.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, letterSpacing: 2 }}>
          <span>SOFTWARE ENGINEERING · AI · PRODUCT</span>
          <span>diesaldano-portfolio.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
