import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const SOCIAL_IMAGE_SIZE = { width: 1200, height: 630 };

/**
 * Shared renderer behind opengraph-image.tsx and twitter-image.tsx — Next
 * treats those as separate conventions, so both call this rather than one
 * depending on the other.
 */
export function renderSocialImage() {
  const bottle = readFileSync(
    join(process.cwd(), "public/images/raksi-bottle.png"),
  );
  const bottleSrc = `data:image/png;base64,${bottle.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#100e0b",
          color: "#ece4d4",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            flex: 1.15,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 0 0 72px",
          }}
        >
          <div
            style={{
              fontSize: 20,
              letterSpacing: 4,
              color: "#c8372d",
              textTransform: "uppercase",
              marginBottom: 28,
              display: "flex",
            }}
          >
            Myagdi District, Nepal
          </div>
          <div
            style={{
              fontSize: 128,
              fontWeight: 700,
              letterSpacing: -4,
              lineHeight: 0.85,
              textTransform: "uppercase",
              display: "flex",
            }}
          >
            RAKSI
          </div>
          <div
            style={{
              fontSize: 34,
              color: "#c8372d",
              marginTop: 22,
              display: "flex",
            }}
          >
            a spirit from the Himalayan valleys
          </div>
        </div>
        <div
          style={{
            flex: 0.85,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ width: 400, height: 500, display: "flex" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={bottleSrc}
              width={400}
              height={500}
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>
      </div>
    ),
    { ...SOCIAL_IMAGE_SIZE },
  );
}
