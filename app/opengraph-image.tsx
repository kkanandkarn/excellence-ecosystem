import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: Become the Rarest of the Rare`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#0d2242", color: "#fff" }}>
        <div style={{ display: "flex", gap: 20 }}>
          {[0, 1, 2, 3].map((i) => <div key={i} style={{ width: 24, height: 130, borderRadius: 4, background: "#cfa84f" }} />)}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76 }}>Become the Rarest of the Rare</div>
          <div style={{ fontSize: 34, marginTop: 24, color: "#e6cb8b" }}>{site.name}</div>
        </div>
      </div>
    ),
    size,
  );
}
