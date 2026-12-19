import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/site.config";

export const dynamic = "force-static";
export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Facebook / Messenger link preview in the brand colors.
export default async function OG() {
  const logo = await readFile(join(process.cwd(), "src/app/og-logo.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 80px", background: "#FBF6EF", color: "#1C1714", fontFamily: "sans-serif" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={440} height={84} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 700, lineHeight: 1, letterSpacing: -3, maxWidth: 960 }}>We build websites for Davao businesses.</div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 32, color: "#E2592B", fontWeight: 600 }}>Cafes · Dental clinics · Clothing brands</div>
        </div>
      </div>
    ),
    size
  );
}
