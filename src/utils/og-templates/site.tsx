import card, { ACCENT, MUTED } from "./card";

export default () =>
  card({
    label: "Backend & distributed systems",
    text: "Devesh Anand. Engineer by profession, artist by heart.",
    title: (
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 112, lineHeight: 1, letterSpacing: -4 }}>
          <span>Devesh Anand</span>
          <span style={{ color: ACCENT }}>.</span>
        </div>
        <span style={{ fontSize: 40, fontWeight: 400, color: MUTED, marginTop: 28 }}>Engineer by profession, artist by heart.</span>
      </div>
    ),
  });
