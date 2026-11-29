import { slugifyStr } from "@utils/slugify";
import { LOCALE } from "@config";
import type { CollectionEntry } from "astro:content";

export interface Props {
  href?: string;
  frontmatter: CollectionEntry<"blog">["data"] | CollectionEntry<"cars">["data"];
  secHeading?: boolean;
}

export default function Card({ href, frontmatter, secHeading = true }: Props) {
  const { title, pubDatetime, modDatetime, description, featured } = frontmatter;

  const headerProps = {
    style: { viewTransitionName: slugifyStr(title) },
    className: "card-title",
  };

  // check if diecasts object, if yes, append /diecasts
  const link = frontmatter.scale ? `/diecasts${href}` : `${href}`;

  const date = pubDatetime
    ? new Date(modDatetime && modDatetime > pubDatetime ? modDatetime : pubDatetime)
    : null;

  return (
    <li className="card">
      <a href={link} className="card-link group">
        {date && (
          <time className="card-date" dateTime={date.toISOString()}>
            {date.toLocaleDateString(LOCALE.langTag, { month: "short", year: "numeric" })}
          </time>
        )}
        <span className="card-body">
          {secHeading ? <h2 {...headerProps}>{title}</h2> : <h3 {...headerProps}>{title}</h3>}
          {description && <p className="card-desc">{description}</p>}
          {featured && <span className="card-flag">featured</span>}
        </span>
        <span className="card-arrow" aria-hidden="true">
          →
        </span>
      </a>
    </li>
  );
}
