import { ImageResponse } from "next/og";

export const alt = "King's Park Nursery and Primary School in Ennore, Chennai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 86, background: "#f7f1e6", color: "#541c2b", border: "24px solid #c9a45c" }}>
      <div style={{ fontSize: 30, letterSpacing: 8, color: "#8a6b32" }}>NURSERY &amp; PRIMARY SCHOOL</div>
      <div style={{ fontSize: 88, fontWeight: 700, marginTop: 28 }}>King&apos;s Park</div>
      <div style={{ fontSize: 38, marginTop: 22 }}>Ennore · Chennai</div>
      <div style={{ width: 180, height: 8, background: "#c9a45c", marginTop: 36 }} />
    </div>,
    size,
  );
}
