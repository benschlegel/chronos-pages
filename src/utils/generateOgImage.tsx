import { readFile } from "node:fs/promises";
import path from "node:path";
import satori from "satori";
import sharp from "sharp";
import { SITE } from "@config";

const FONT_FOLDER = "node_modules/@fontsource/ibm-plex-mono/files";
const loadFont = (weight: 400 | 700) =>
  readFile(
    path.resolve(FONT_FOLDER, `ibm-plex-mono-latin-${weight}-normal.woff2`)
  );

const [regular, bold, icon] = await Promise.all([
  loadFont(400),
  loadFont(700),
  readFile("public/chronos-icon.png", "base64"),
]);

const ogImage = (title: string, description: string) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      boxSizing: "border-box",
      width: "100%",
      height: "100%",
      padding: "72px 80px",
      borderBottom: "16px solid #ff6b01",
      background: "#212737",
      color: "#eaedf3",
      fontFamily: "IBM Plex Mono",
    }}
  >
    <div style={{ display: "flex", flexDirection: "column" }}>
      <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.15 }}>
        {title}
      </div>
      <div
        style={{
          marginTop: 32,
          color: "#aab2c4",
          fontSize: 34,
          lineHeight: 1.45,
        }}
      >
        {description}
      </div>
    </div>
    <div style={{ display: "flex", alignItems: "center", fontSize: 36 }}>
      <img
        src={`data:image/png;base64,${icon}`}
        width={72}
        height={72}
        style={{ marginRight: 24 }}
      />
      <span style={{ color: "#ff6b01", fontWeight: 700 }}>{SITE.title}</span>
    </div>
  </div>
);

export default async function generateOgImage(
  title: string,
  description: string
) {
  const svg = await satori(ogImage(title, description), {
    width: 1200,
    height: 630,
    fonts: [
      { name: "IBM Plex Mono", data: regular, weight: 400, style: "normal" },
      { name: "IBM Plex Mono", data: bold, weight: 700, style: "normal" },
    ],
  });
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Uint8Array(png);
}
