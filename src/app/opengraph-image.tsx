import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { site } from "@/lib/brand";

export const alt =
  "19xxco — We automate the busywork. You scale the business.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated at build time, so there is no binary to keep in the repo. */
export default async function OpengraphImage() {
  const mark = await readFile(
    join(process.cwd(), "public/assets/brand/19xxco-mark.png"),
  );
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#0a0b09",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(118deg, rgba(10,11,9,0) 42%, rgba(217,164,65,0.18) 78%, rgba(164,71,31,0.16) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 3,
            backgroundImage:
              "linear-gradient(90deg, rgba(217,164,65,0) 0%, rgba(217,164,65,0.9) 35%, rgba(164,71,31,0.9) 70%, rgba(164,71,31,0) 100%)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <img src={markSrc} width={54} height={44} alt="" />
            <span
              style={{
                marginLeft: 18,
                fontSize: 20,
                letterSpacing: "0.34em",
                color: "#f0ebdf",
              }}
            >
              19XXCO
            </span>
          </div>
          <span
            style={{
              fontSize: 16,
              letterSpacing: "0.24em",
              color: "#a6a195",
            }}
          >
            LAGOS, NIGERIA
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: 16,
              letterSpacing: "0.26em",
              color: "#a6a195",
            }}
          >
            AI AUTOMATION · SOFTWARE · WEB &amp; MOBILE
          </span>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 28,
              fontSize: 76,
              lineHeight: 1,
              letterSpacing: "-0.045em",
              color: "#f0ebdf",
            }}
          >
            <span>We automate the busywork.</span>
            <span style={{ color: "#f1c878" }}>You scale the business.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: 3,
              padding: "14px 28px",
              backgroundColor: "#d9a441",
              color: "#171307",
              fontSize: 20,
            }}
          >
            Book a free automation audit
          </div>
          <span style={{ fontSize: 20, color: "#a6a195" }}>
            {site.url.replace("https://", "")}
          </span>
        </div>
      </div>
    ),
    size,
  );
}
