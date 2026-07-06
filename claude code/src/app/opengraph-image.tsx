import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} — ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "80px",
          background: "radial-gradient(ellipse at 30% 20%, #0a1a1c 0%, #04080a 65%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline" }}>
          <span style={{ fontSize: 96, fontWeight: 900, color: "#ffffff", letterSpacing: -2 }}>
            IRENOVA
          </span>
          <span
            style={{
              width: 26,
              height: 26,
              background: "#2ee8c8",
              marginLeft: 10,
              display: "flex",
            }}
          />
        </div>
        <span
          style={{
            marginTop: 24,
            fontSize: 26,
            letterSpacing: 12,
            color: "#2ee8c8",
            display: "flex",
          }}
        >
          WE GIVE GRAVITY A CHALLENGE
        </span>
        <span
          style={{
            marginTop: 56,
            fontSize: 34,
            color: "#9fb8b3",
            display: "flex",
            maxWidth: 900,
          }}
        >
          The world&apos;s first Generative Aerospace Engine for rocketry.
        </span>
      </div>
    ),
    size
  );
}
