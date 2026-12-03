import { ImageResponse } from "next/og";
import data from "@/data/portfolio.json";

export const alt = `${data.brand.name} — Generative AI Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          position: "relative",
          overflow: "hidden",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#08090a",
          padding: "68px 74px",
          color: "#f4f4f5"
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 620,
            height: 620,
            right: -120,
            top: -180,
            borderRadius: 999,
            background:
              "radial-gradient(circle, rgba(34,211,238,.22), rgba(139,92,246,.1) 42%, transparent 70%)"
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 18,
            color: "#a1a1aa"
          }}
        >
          <div
            style={{
              display: "flex",
              width: 42,
              height: 42,
              border: "1px solid rgba(255,255,255,.2)",
              borderRadius: 11,
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: 14
            }}
          >
            {data.brand.mark}
          </div>
          {data.brand.eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              maxWidth: 980,
              fontSize: 76,
              lineHeight: 0.98,
              letterSpacing: "-4px",
              fontWeight: 600
            }}
          >
            Building intelligent applications powered by LLMs.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 34,
              fontSize: 23,
              color: "#a1a1aa"
            }}
          >
            {data.brand.name} · {data.brand.location}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: 10,
            alignItems: "center",
            fontSize: 16,
            color: "#67e8f9"
          }}
        >
          <div
            style={{
              width: 7,
              height: 7,
              borderRadius: 99,
              background: "#34d399"
            }}
          />
          {data.brand.availability}
        </div>
      </div>
    ),
    size
  );
}
