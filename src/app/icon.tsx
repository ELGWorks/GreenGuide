import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Favicon drawn from site.ts: brand-coloured square with the first letter of the name.
 *  To use a real logo instead, delete this file and add src/app/icon.png (or icon.svg). */
export default function Icon() {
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
          fontSize: 22,
          fontWeight: 800,
          borderRadius: 7,
        }}
      >
        {siteConfig.name.trim().charAt(0).toUpperCase()}
      </div>
    ),
    size,
  );
}
