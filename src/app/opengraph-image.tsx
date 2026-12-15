import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const DARK = "#06180d";

/** Social share image (1200x630): dark green, headline with the brand-coloured word, and a drawn terrarium jar.
 *  Built from site.ts (name, tagline, brand). Replace with a static opengraph-image.png in this folder for a designed one. */
export default function OpengraphImage() {
  const { brand, name, tagline } = siteConfig;
  const accent = brand.dark;
  const parts = tagline.split(/(green)/i);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: DARK,
        color: "#ffffff",
        fontFamily: "sans-serif",
        overflow: "hidden",
      }}
    >
      {/* soft light blobs, like out-of-focus foliage */}
      <div
        style={{
          position: "absolute",
          left: -140,
          top: -160,
          width: 560,
          height: 560,
          borderRadius: 560,
          background:
            "radial-gradient(circle, rgba(46,125,60,0.55), rgba(6,24,13,0))",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -120,
          top: -80,
          width: 640,
          height: 640,
          borderRadius: 640,
          background:
            "radial-gradient(circle, rgba(120,170,60,0.4), rgba(6,24,13,0))",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 300,
          bottom: -260,
          width: 640,
          height: 520,
          borderRadius: 640,
          background:
            "radial-gradient(circle, rgba(20,82,42,0.7), rgba(6,24,13,0))",
        }}
      />

      {/* left: brand + headline */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 0 0 84px",
          width: 740,
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 8,
              background: accent,
              color: brand.onColor,
              fontSize: 46,
              fontWeight: 800,
            }}
          >
            {name.trim().charAt(0).toUpperCase()}
          </div>
          <div style={{ fontSize: 40, fontWeight: 700, marginLeft: 20 }}>
            {name}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: 108,
            fontWeight: 800,
            lineHeight: 1.02,
            marginTop: 44,
            letterSpacing: -3,
          }}
        >
          {parts.map((p, i) => (
            <span
              key={i}
              style={{
                color: p.toLowerCase() === "green" ? accent : "#ffffff",
                marginRight: 24,
              }}
            >
              {p.trim()}
            </span>
          ))}
        </div>
        <div
          style={{
            fontSize: 30,
            color: "rgba(255,255,255,0.75)",
            marginTop: 30,
            maxWidth: 600,
          }}
        >
          Plants, terrariums and seeds
        </div>
      </div>

      {/* right: terrarium jar */}
      <div
        style={{
          position: "absolute",
          right: 120,
          top: 92,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: 300,
        }}
      >
        {/* cork lid */}
        <div
          style={{
            width: 230,
            height: 44,
            borderRadius: 10,
            background: "linear-gradient(#d9b883, #b98a58)",
            display: "flex",
          }}
        />
        {/* glass jar */}
        <div
          style={{
            marginTop: 6,
            width: 280,
            height: 400,
            borderRadius: "36px 36px 60px 60px",
            border: "5px solid rgba(220,250,240,0.7)",
            background:
              "linear-gradient(160deg, rgba(190,230,220,0.25), rgba(190,230,220,0.08))",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* ferns / leaves */}
          <div
            style={{
              position: "absolute",
              left: 60,
              bottom: 170,
              width: 34,
              height: 130,
              borderRadius: 34,
              background: "#3f9a58",
              transform: "rotate(-24deg)",
              display: "flex",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 110,
              bottom: 170,
              width: 38,
              height: 170,
              borderRadius: 38,
              background: "#2f7e49",
              transform: "rotate(-4deg)",
              display: "flex",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 160,
              bottom: 170,
              width: 34,
              height: 140,
              borderRadius: 34,
              background: "#4cae66",
              transform: "rotate(18deg)",
              display: "flex",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 200,
              bottom: 170,
              width: 28,
              height: 100,
              borderRadius: 28,
              background: "#3f9a58",
              transform: "rotate(34deg)",
              display: "flex",
            }}
          />
          {/* moss */}
          <div
            style={{
              height: 52,
              background: "#6bb04a",
              borderRadius: "40px 40px 0 0",
              display: "flex",
            }}
          />
          {/* soil */}
          <div style={{ height: 84, background: "#3b2a1e", display: "flex" }} />
          {/* pebbles */}
          <div
            style={{
              height: 64,
              background: "#e9e4d6",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                style={{
                  width: 52,
                  height: 34,
                  borderRadius: 26,
                  background: i % 2 ? "#cfc9b9" : "#f4f0e4",
                  marginTop: i % 2 ? 22 : 4,
                  marginLeft: 2,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>,
    size,
  );
}
