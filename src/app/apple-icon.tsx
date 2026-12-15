import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon for iPhones, drawn from site.ts. Delete and add apple-icon.png to use a real logo. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: siteConfig.brand.light,
          color: siteConfig.brand.onColor,
          fontSize: 120,
          fontWeight: 800,
        }}
      >
        {siteConfig.name.trim().charAt(0).toUpperCase()}
      </div>
    ),
    size,
  );
}
