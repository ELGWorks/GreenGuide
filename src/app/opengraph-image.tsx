import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Auto-generated social share image (1200x630) in the brand colour. Replace with a static
 *  opengraph-image.png in this folder if the client has a designed one. */
export default function OpengraphImage() {
  const { brand, name, tagline } = siteConfig;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: brand.light,
          color: brand.onColor,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 104,
            height: 104,
            borderRadius: 24,
            background: brand.onColor,
            color: brand.light,
            fontSize: 68,
            fontWeight: 800,
          }}
        >
          {name.trim().charAt(0).toUpperCase()}
        </div>
        <div style={{ fontSize: 88, fontWeight: 800, marginTop: 40, lineHeight: 1.05 }}>{name}</div>
        <div style={{ fontSize: 38, opacity: 0.85, marginTop: 20, maxWidth: 900 }}>{tagline}</div>
      </div>
    ),
    size,
  );
}
