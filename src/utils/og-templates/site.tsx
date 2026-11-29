import card, { ACCENT } from "./card";

export default () =>
  card({
    label: "Backend & distributed systems",
    text: "Engineer by profession, artist by heart.",
    title: (
      <div style={{ display: "flex", flexDirection: "column", fontSize: 100, lineHeight: 1.04, letterSpacing: -3 }}>
        <span>Engineer by profession,</span>
        <div style={{ display: "flex" }}>
          <span style={{ fontStyle: "italic", color: ACCENT, marginRight: 24 }}>artist</span>
          <span>by heart.</span>
        </div>
      </div>
    ),
  });
