import type { CollectionEntry } from "astro:content";
import card from "./card";

export default (post: CollectionEntry<"blog">) => {
  const { title, pubDatetime } = post.data;
  const date = pubDatetime.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  return card({
    label: `Writing · ${date}`,
    text: title,
    title: (
      <div style={{ display: "flex", fontSize: title.length > 60 ? 56 : 72, lineHeight: 1.1, letterSpacing: -2 }}>
        {title}
      </div>
    ),
  });
};
