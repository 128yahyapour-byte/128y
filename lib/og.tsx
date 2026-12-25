import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

/** 1200×630 share card (Open Graph / Twitter large card). */
export const OG_SIZE = { width: 1200, height: 630 } as const;

const FONT_DIR = path.join(process.cwd(), "assets", "fonts");

let fonts: Promise<{ regular: Buffer; bold: Buffer }> | null = null;

function loadFonts() {
  if (!fonts) {
    fonts = Promise.all([
      readFile(path.join(FONT_DIR, "Vazirmatn-Regular.ttf")),
      readFile(path.join(FONT_DIR, "Vazirmatn-ExtraBold.ttf")),
    ]).then(([regular, bold]) => ({ regular, bold }));
  }
  return fonts;
}

/**
 * Builds one page's share image from its title, drawn at build time.
 * `rtl` lays the text out right-to-left for Persian pages.
 */
export async function renderOgImage({
  title,
  subtitle,
  rtl,
}: {
  title: string;
  subtitle: string;
  rtl: boolean;
}) {
  const { regular, bold } = await loadFonts();

  return new ImageResponse(
    (
      <div
        dir={rtl ? "rtl" : "ltr"}
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 64,
          backgroundColor: "#0b1024",
          color: "#e9edff",
          fontFamily: "Vazirmatn",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 22,
              height: 22,
              borderRadius: 9999,
              border: "4px solid #e8b94e",
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 800,
              color: "#e8b94e",
              direction: "ltr",
            }}
          >
            128y.ir
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1.35,
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              fontSize: 26,
              lineHeight: 1.6,
              color: "#9aa3d4",
            }}
          >
            {subtitle}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Vazirmatn", data: regular, weight: 400, style: "normal" },
        { name: "Vazirmatn", data: bold, weight: 800, style: "normal" },
      ],
    }
  );
}
