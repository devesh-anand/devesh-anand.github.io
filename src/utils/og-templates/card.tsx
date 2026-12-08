import satori from "satori";
import type { ReactNode } from "react";
import { SITE } from "@config";
import loadGoogleFonts, { type FontOptions } from "../loadGoogleFont";

// The light theme's tokens (src/styles/base.css), as hex for satori.
const INK = "#171717";
const MUTED = "#6b6b6b";
const ACCENT = "#2b4acb";
const LINE = "#e5e5e5";

const mono = { fontFamily: "Fragment Mono", textTransform: "uppercase", letterSpacing: 3 } as const;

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
        fontFamily: "Spectral",
        fontWeight: 300,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        {/* Satori doesn't align baselines across fonts, so the mono ".sh" is lifted by hand. */}
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <span style={{ fontSize: 46, fontStyle: "italic", letterSpacing: -1 }}>deve</span>
          <span style={{ fontFamily: "Fragment Mono", fontSize: 22, color: ACCENT, marginLeft: 3, marginBottom: 11 }}>.sh</span>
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
      // Fonts are subset to the text drawn; the mono labels are uppercased by CSS, so include both cases.
      fonts: (await loadGoogleFonts(`deve.sh${text}${(label + SITE.author + host).toUpperCase()}`)) as FontOptions[],
    }
  );
}

export { ACCENT };
