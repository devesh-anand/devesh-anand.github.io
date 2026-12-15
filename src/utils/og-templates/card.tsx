import satori from "satori";
import type { ReactNode } from "react";
import { SITE } from "@config";
import loadGoogleFonts, { type FontOptions } from "../loadGoogleFont";

// The light theme's tokens (src/styles/base.css), as hex for satori.
const INK = "#171717";
const MUTED = "#6b6b6b";
const ACCENT = "#2b4acb";
const LINE = "#e5e5e5";

const mono = { fontFamily: "Martian Mono", fontWeight: 400 } as const;

/** A 1200×630 share card in the site's style: wordmark and label on top, the title, then a byline. */
export default async function card({ label, title, text }: { label: string; title: ReactNode; text: string }) {
  const host = new URL(SITE.website).hostname;
  return satori(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#ffffff",
        color: INK,
        padding: "64px 80px",
        fontFamily: "Anybody",
        fontWeight: 600,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div style={{ display: "flex", fontSize: 38, fontWeight: 700, letterSpacing: -1 }}>
          <span>deve</span>
          <span style={{ color: ACCENT }}>.</span>
          <span>sh</span>
        </div>
        <span style={{ ...mono, fontSize: 18, color: MUTED }}>{label}</span>
      </div>

      {title}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: `1px solid ${LINE}`,
          paddingTop: 28,
          ...mono,
          fontSize: 18,
          color: MUTED,
        }}
      >
        <span>{SITE.author}</span>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 10, height: 10, borderRadius: 5, background: ACCENT, marginRight: 14 }} />
          <span style={{ color: INK }}>{host}</span>
        </div>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      embedFont: true,
      // Fonts are subset to the text drawn.
      fonts: (await loadGoogleFonts(`deve.sh${text}${label}${SITE.author}${host}`)) as FontOptions[],
    }
  );
}

export { ACCENT, MUTED };
