import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// The card shown when mexigoapp.com is shared (iMessage, Slack, social).
export const alt =
  "MexiGo, your guide to Mexico: restaurants, beaches, festivals and Pueblos Mágicos on iPhone";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function dataUri(relativePath: string, mime: string) {
  const bytes = await readFile(join(process.cwd(), "public", relativePath));
  return `data:${mime};base64,${bytes.toString("base64")}`;
}

export default async function Image() {
  const [icon, home, events] = await Promise.all([
    dataUri("app-icon.png", "image/png"),
    dataUri("screenshots/home.jpg", "image/jpeg"),
    dataUri("screenshots/events.jpg", "image/jpeg"),
  ]);

  const phone = (src: string, rotate: number, top: number) => (
    <div
      style={{
        display: "flex",
        position: "absolute",
        top,
        padding: 10,
        borderRadius: 44,
        background: "#18181b",
        transform: `rotate(${rotate}deg)`,
        boxShadow: "0 30px 60px rgba(0,0,0,0.35)",
      }}
    >
      <img src={src} width={276} height={600} style={{ borderRadius: 36 }} alt="" />
    </div>
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(135deg, #B0302F 0%, #CF6A00 100%)",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 0 0 80px",
            width: 640,
            color: "white",
          }}
        >
          <img src={icon} width={110} height={110} style={{ borderRadius: 26 }} alt="" />
          <div style={{ fontSize: 76, fontWeight: 700, marginTop: 36, lineHeight: 1.05 }}>
            MexiGo
          </div>
          <div style={{ fontSize: 40, marginTop: 16, lineHeight: 1.2 }}>
            Your guide to the best of Mexico
          </div>
          <div style={{ fontSize: 26, marginTop: 28, opacity: 0.85 }}>
            Free on the App Store for iPhone
          </div>
        </div>
        <div style={{ display: "flex", position: "relative", width: 560 }}>
          <div style={{ display: "flex", position: "absolute", left: 230 }}>
            {phone(events, 8, 70)}
          </div>
          <div style={{ display: "flex", position: "absolute", left: 40 }}>
            {phone(home, -5, 50)}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
