import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const OG_CONTENT_TYPE = "image/png";

const TOKENS = {
  paper: "#F2EFE6",
  mist: "#E2E5DB",
  ink: "#17201B",
  ink2: "#55605A",
  pine: "#1E3A2F",
  rust: "#B5482A",
  rule: "rgba(23, 32, 27, 0.18)",
} as const;

const fontsDir = join(process.cwd(), "assets", "fonts");

const newsreaderRegularPromise = readFile(join(fontsDir, "Newsreader-Regular.ttf"));
const newsreaderMediumPromise = readFile(join(fontsDir, "Newsreader-Medium.ttf"));
const hankenRegularPromise = readFile(join(fontsDir, "HankenGrotesk-Regular.ttf"));
const dmMonoRegularPromise = readFile(join(fontsDir, "DMMono-Regular.ttf"));

async function loadOgFonts() {
  const [newsreaderRegular, newsreaderMedium, hankenRegular, dmMonoRegular] =
    await Promise.all([
      newsreaderRegularPromise,
      newsreaderMediumPromise,
      hankenRegularPromise,
      dmMonoRegularPromise,
    ]);

  return [
    {
      name: "Newsreader",
      data: newsreaderRegular,
      style: "normal" as const,
      weight: 400 as const,
    },
    {
      name: "Newsreader",
      data: newsreaderMedium,
      style: "normal" as const,
      weight: 500 as const,
    },
    {
      name: "Hanken Grotesk",
      data: hankenRegular,
      style: "normal" as const,
      weight: 400 as const,
    },
    {
      name: "DM Mono",
      data: dmMonoRegular,
      style: "normal" as const,
      weight: 400 as const,
    },
  ];
}

export type OgCardInput = {
  eyebrow: string;
  title: string;
  subtitle: string;
  footerLeft?: string;
  footerRight?: string;
};

/**
 * Render a 1200x630 Open Graph PNG using GoShillong's route-sheet design tokens and typographic wordmark.
 */
export async function renderOgImage({
  eyebrow,
  title,
  subtitle,
  footerLeft = `${site.hoursLabel.toUpperCase()} · NO KILOMETRE LIMIT`,
  footerRight = `${site.serviceArea.toUpperCase()} DELIVERY`,
}: OgCardInput): Promise<ImageResponse> {
  const fonts = await loadOgFonts();
  const titleFontSize = title.length > 36 ? 56 : title.length > 24 ? 66 : 76;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: TOKENS.paper,
          color: TOKENS.ink,
          fontFamily: "Hanken Grotesk",
        }}
      >
        {/* Top ruled header with typographic wordmark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "40px 64px 28px 64px",
            borderBottom: `1px solid ${TOKENS.rule}`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
            }}
          >
            <span
              style={{
                fontFamily: "Newsreader",
                fontWeight: 500,
                fontSize: 34,
                letterSpacing: "-0.02em",
                color: TOKENS.ink,
              }}
            >
              {site.shortName}
            </span>
          </div>

          <span
            style={{
              fontFamily: "DM Mono",
              fontWeight: 400,
              fontSize: 16,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: TOKENS.rust,
            }}
          >
            SHILLONG, MEGHALAYA — 1,496 M
          </span>
        </div>

        {/* Center editorial block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "36px 64px",
            flex: 1,
          }}
        >
          <span
            style={{
              fontFamily: "DM Mono",
              fontWeight: 400,
              fontSize: 16,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: TOKENS.rust,
              marginBottom: 18,
            }}
          >
            {eyebrow}
          </span>

          <div
            style={{
              display: "flex",
              fontFamily: "Newsreader",
              fontWeight: 400,
              fontSize: titleFontSize,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: TOKENS.ink,
              maxWidth: 1020,
              marginBottom: 22,
            }}
          >
            {title}
          </div>

          <div
            style={{
              display: "flex",
              fontFamily: "Hanken Grotesk",
              fontWeight: 400,
              fontSize: 25,
              lineHeight: 1.45,
              color: TOKENS.ink2,
              maxWidth: 940,
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* Bottom pine band */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: TOKENS.pine,
            color: TOKENS.paper,
            padding: "24px 64px",
            borderTop: `3px solid ${TOKENS.rust}`,
          }}
        >
          <span
            style={{
              fontFamily: "DM Mono",
              fontWeight: 400,
              fontSize: 16,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: TOKENS.mist,
            }}
          >
            {footerLeft}
          </span>
          <span
            style={{
              fontFamily: "Newsreader",
              fontWeight: 500,
              fontSize: 24,
              letterSpacing: "-0.01em",
              color: TOKENS.paper,
            }}
          >
            {footerRight}
          </span>
        </div>
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
      fonts,
    }
  );
}

/**
 * Render a square brand monogram icon derived from the Newsreader wordmark and design tokens.
 */
export async function renderBrandIcon(dimension: number): Promise<ImageResponse> {
  const newsreaderMedium = await newsreaderMediumPromise;
  const letterSize = Math.round(dimension * 0.64);
  const accentHeight = Math.max(2, Math.round(dimension * 0.08));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: TOKENS.pine,
          position: "relative",
        }}
      >
        <span
          style={{
            fontFamily: "Newsreader",
            fontWeight: 500,
            fontSize: letterSize,
            lineHeight: 1,
            letterSpacing: "-0.02em",
            color: TOKENS.paper,
            marginTop: -Math.round(dimension * 0.04),
          }}
        >
          G
        </span>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: accentHeight,
            backgroundColor: TOKENS.rust,
          }}
        />
      </div>
    ),
    {
      width: dimension,
      height: dimension,
      fonts: [
        {
          name: "Newsreader",
          data: newsreaderMedium,
          style: "normal",
          weight: 500,
        },
      ],
    }
  );
}
