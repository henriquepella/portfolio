import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { MONOGRAM_LETTERS, MONOGRAM_VIEWBOX } from "@/components/brand/monogram";
import { siteConfig } from "@/content/site";
import { getDictionary, isLocale, defaultLocale } from "@/content/translations";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${siteConfig.name}, ${siteConfig.role.en}`;

const fontDir = join(process.cwd(), "src/assets/fonts");
const fonts = Promise.all([
  readFile(join(fontDir, "Geist-Regular.ttf")),
  readFile(join(fontDir, "Geist-SemiBold.ttf")),
]);

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : defaultLocale;
  const dict = getDictionary(locale);
  const [regular, semibold] = await fonts;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#09090B",
          color: "#FAFAFA",
          fontFamily: "Geist",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <svg viewBox={MONOGRAM_VIEWBOX} width={102} height={58}>
            <path fill="#FAFAFA" fillRule="evenodd" d={MONOGRAM_LETTERS} />
            <rect x="98" y="66" width="12" height="12" fill="#818CF8" />
          </svg>
          <div style={{ fontSize: 26, color: "#A1A1AA" }}>
            {siteConfig.url.replace(/^https?:\/\//, "")}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 148,
              fontWeight: 600,
              letterSpacing: "-0.055em",
              lineHeight: 0.9,
            }}
          >
            {siteConfig.name}
            <span style={{ color: "#818CF8" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 40,
              paddingTop: 28,
              borderTop: "1px solid #27272A",
              fontSize: 34,
              lineHeight: 1.35,
              color: "#A1A1AA",
            }}
          >
            <span style={{ color: "#FAFAFA" }}>{siteConfig.role[locale]}</span>
            <span>{dict.meta.ogTagline}</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: regular, weight: 400, style: "normal" },
        { name: "Geist", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}
