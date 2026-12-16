import Link from "next/link";
import PostCover, { HERO_SIZES } from "./PostCover";
import CompactCard from "./CompactCard";
import { CATEGORY_ACCENT, categorySlug, type Category } from "@/lib/notebook/types";
import type { CardPost } from "@/lib/notebook/card";

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** A zone heading, optionally linking to the archive behind it. */
function ZoneHead({
  title,
  standfirst,
  href,
  accent,
  id,
}: {
  title: string;
  standfirst?: string;
  href?: string;
  accent?: string;
  id: string;
}) {
  return (
    <div className="nb-zone-head">
      <div>
        <h2 id={id} className="nb-zone-title" style={accent ? { color: accent } : undefined}>
          {title}
        </h2>
        {standfirst && <p className="nb-zone-standfirst">{standfirst}</p>}
      </div>
      {href && (
        <Link href={href} className="nb-zone-more">
          All articles <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}

/** One priority cover and one link for the entire feature. */
export function LeadStory({ post }: { post: CardPost }) {
  return (
    <article className="nb-lead">
      <Link href={`/notebook/${post.slug}`} className="nb-lead-link">
        <PostCover
          slug={post.slug}
          category={post.category}
          cover={post.cover}
          coverAlt={post.coverAlt}
          priority
          sizes={HERO_SIZES}
          className="nb-lead-cover"
        />
        <div className="nb-lead-copy">
          <p className="nb-card-meta">
            <span className="nb-card-cat" style={{ ["--tint" as string]: CATEGORY_ACCENT[post.category] }}>
              {post.category}
            </span>
            <span className="nb-card-sep">·</span>
            <span>{formatDate(post.published)}</span>
            <span className="nb-card-sep">·</span>
            <span>{post.readingMinutes} min</span>
          </p>
          <h2 className="nb-lead-title">{post.title}</h2>
          <p className="nb-lead-excerpt">{post.answer}</p>
          <span className="nb-lead-cta">
            Read the article <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </article>
  );
}

export function HeadlineList({
  label,
  href,
  posts,
  accent,
  showCategory = false,
  numbered = false,
  thumbs = false,
  layout = "list",
}: {
  label: string;
  href?: string;
  posts: CardPost[];
  accent?: string;
  /** Print each headline's category above it. Off inside a category column,
   *  where every entry would carry the same word. */
  showCategory?: boolean;
  numbered?: boolean;
  thumbs?: boolean;
  layout?: "list" | "picks" | "latest";
}) {
  if (posts.length === 0) return null;
  const id = `hl-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <section
      className={`nb-hl nb-hl--${layout}`}
      aria-labelledby={id}
      style={accent ? ({ ["--tint" as string]: accent }) : undefined}
    >
      <div className="nb-hl-head">
        <h2 id={id} className="nb-hl-label">
          {label}
        </h2>
        {href && (
          <Link href={href} className="nb-hl-more" aria-label={`All ${label} articles`}>
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
      <ol
        className={`nb-hl-list${numbered ? " nb-hl-list--num" : ""}${
          thumbs ? " nb-hl-list--thumb" : ""
        }`}
      >
        {posts.map((p, index) => (
          <li key={p.slug} style={{ ["--tint" as string]: CATEGORY_ACCENT[p.category] }}>
            <Link href={`/notebook/${p.slug}`} className="nb-hl-link">
              {/* The text is wrapped whether or not there is a thumbnail, so
                  the numeral and the picture each get one grid cell to sit
                  beside rather than having to place three loose children. */}
              <span className="nb-hl-text">
                {showCategory && (
                  <span className="nb-hl-cat">
                    {p.category}
                  </span>
                )}
                <span className="nb-hl-title">{p.title}</span>
                <span className="nb-hl-meta">{p.readingMinutes} min</span>
              </span>
              {(thumbs || layout === "picks") && (
                <PostCover
                  slug={p.slug}
                  category={p.category}
                  cover={p.cover}
                  coverAlt={p.coverAlt}
                  sizes={
                    layout === "picks"
                      ? "(max-width: 720px) 35vw, (max-width: 1200px) 31vw, 368px"
                      : layout === "latest" && index === 0
                        ? "(max-width: 720px) calc(100vw - 64px), (max-width: 1200px) 46vw, 547px"
                        : layout === "latest" ? "108px" : "76px"
                  }
                  className="nb-hl-cover"
                />
              )}
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function CardRow({
  label,
  standfirst,
  href,
  posts,
}: {
  label: string;
  standfirst?: string;
  href?: string;
  posts: CardPost[];
}) {
  if (posts.length === 0) return null;
  const id = `row-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <section className="nb-zone" aria-labelledby={id}>
      <ZoneHead id={id} title={label} standfirst={standfirst} href={href} />
      <ul className="nb-cardrow">
        {posts.map((p) => (
          <li key={p.slug}>
            <CompactCard
              post={p}
              sizes="(max-width: 560px) calc(100vw - 64px), (max-width: 928px) 47vw, (max-width: 1200px) 23vw, 270px"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function FeatureTile({
  post,
  kicker,
  tone = "tint",
}: {
  post: CardPost;
  kicker: string;
  tone?: "tint" | "ink";
}) {
  return (
    <article
      className={`nb-tile nb-tile--${tone}`}
      style={{ ["--tint" as string]: CATEGORY_ACCENT[post.category] }}
    >
      <Link href={`/notebook/${post.slug}`} className="nb-tile-link">
        <p className="nb-tile-kicker">{kicker}</p>
        <PostCover
          slug={post.slug}
          category={post.category}
          cover={post.cover}
          coverAlt={post.coverAlt}
          sizes="(max-width: 560px) calc(100vw - 64px), (max-width: 928px) 46vw, (max-width: 1200px) 30vw, 363px"
          className="nb-tile-cover"
        />
        <h2 className="nb-tile-title">{post.title}</h2>
        <p className="nb-tile-excerpt">{post.answer}</p>
        <span className="nb-tile-meta">
          {post.category} · {post.readingMinutes} min
        </span>
      </Link>
    </article>
  );
}

/**
 * Every section that has enough articles, as columns of headlines.
 *
 * This is the zone that carries the density. Four columns of three headlines is
 * twelve links in the height a single card row was spending on three, and it is
 * the only view on the page that shows the notebook's shape rather than its
 * chronology.
 */
export function SectionsZone({
  sections,
}: {
  sections: { category: Category; posts: CardPost[] }[];
}) {
  if (sections.length === 0) return null;
  return (
    <section className="nb-zone" aria-labelledby="nb-sections-title">
      <ZoneHead
        id="nb-sections-title"
        title="By section"
        standfirst="The notebook's shape, rather than its order."
        href="/notebook/all"
      />
      <div className="nb-sections">
        {sections.map(({ category, posts }) => (
          <HeadlineList
            key={category}
            label={category}
            href={`/notebook/category/${categorySlug(category)}`}
            accent={CATEGORY_ACCENT[category]}
            posts={posts}
            thumbs
          />
        ))}
      </div>
    </section>
  );
}

/**
 * Every category, at a glance, colour-coded.
 *
 * Sits directly under the lead zone and names all eight with their counts, so
 * the shape of the notebook is visible before any scrolling — the sections zone
 * further down only holds the four that are big enough for a column.
 */
export function CategoryStrip({
  categories,
}: {
  categories: { category: Category; count: number }[];
}) {
  return (
    <nav className="nb-strip" aria-labelledby="nb-strip-title">
      <h2 id="nb-strip-title" className="nb-strip-title">
        Browse by category
      </h2>
      <ul className="nb-strip-list">
        {categories.map(({ category, count }) => (
          <li key={category}>
            <Link
              href={`/notebook/category/${categorySlug(category)}`}
              className="nb-strip-item"
              style={{ ["--tint" as string]: CATEGORY_ACCENT[category] }}
            >
              <span className="nb-strip-name">{category}</span>
              <span className="nb-strip-count">{count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * The archive, as rows rather than cards.
 *
 * A different shape from everything above it on purpose: by the time a reader
 * reaches the bottom they have seen tiles, cards and headline lists, and a
 * fourth grid would read as more of the same. Rows are also considerably more
 * compact, which matters on a page this long.
 */
export function ArticleRow({ post }: { post: CardPost }) {
  return (
    <li className="nb-row">
      <Link href={`/notebook/${post.slug}`} className="nb-row-link">
        <PostCover
          slug={post.slug}
          category={post.category}
          cover={post.cover}
          coverAlt={post.coverAlt}
          sizes="(max-width: 45rem) 29vw, (max-width: 62rem) 25vw, 220px"
          className="nb-row-cover"
        />
        <div className="nb-row-body">
          <p className="nb-card-meta">
            <span className="nb-card-cat" style={{ ["--tint" as string]: CATEGORY_ACCENT[post.category] }}>
              {post.category}
            </span>
            <span className="nb-card-sep">·</span>
            <span>{formatDate(post.published)}</span>
            <span className="nb-card-sep">·</span>
            <span>{post.readingMinutes} min</span>
          </p>
          <h3 className="nb-row-title">{post.title}</h3>
          <p className="nb-row-excerpt">{post.answer}</p>
        </div>
      </Link>
    </li>
  );
}

/**
 * Categories too small for a column in the sections zone.
 *
 * They are not hidden — every one has a real archive route and appears here as
 * a link. A column holding a single headline reads as a rendering fault; a chip
 * reads as a topic.
 */
export function BrowseChips({ chips }: { chips: { category: Category; count: number }[] }) {
  if (chips.length === 0) return null;
  return (
    <section className="nb-chips" aria-labelledby="nb-chips-title">
      <h2 id="nb-chips-title" className="nb-zone-title">
        Also in the notebook
      </h2>
      <ul className="nb-chip-list">
        {chips.map(({ category, count }) => (
          <li key={category}>
            <Link
              href={`/notebook/category/${categorySlug(category)}`}
              className="nb-chip"
              style={{ ["--chip" as string]: CATEGORY_ACCENT[category] }}
            >
              {category}
              <span className="nb-chip-count">{count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * The archive pager.
 *
 * Page one is `/notebook`, not `/notebook/page/1` — one canonical URL for the
 * front page, no duplicate of it at a numbered address. `rel="prev"`/`"next"`
 * are set so a crawler can walk the sequence.
 */
export function Pagination({ page, totalPages }: { page: number; totalPages: number }) {
  if (totalPages <= 1) return null;
  const href = (n: number) => (n === 1 ? "/notebook" : `/notebook/page/${n}`);

  return (
    <nav className="nb-pager" aria-label="Archive pages">
      {page > 1 ? (
        <Link href={href(page - 1)} rel="prev" className="nb-pager-step">
          <span aria-hidden="true">←</span> Newer
        </Link>
      ) : (
        <span className="nb-pager-step is-off">
          <span aria-hidden="true">←</span> Newer
        </span>
      )}

      <ol className="nb-pager-list">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
          <li key={n}>
            {n === page ? (
              <span className="nb-pager-num is-current" aria-current="page">
                {n}
              </span>
            ) : (
              <Link href={href(n)} className="nb-pager-num">
                {n}
              </Link>
            )}
          </li>
        ))}
      </ol>

      {page < totalPages ? (
        <Link href={href(page + 1)} rel="next" className="nb-pager-step">
          Older <span aria-hidden="true">→</span>
        </Link>
      ) : (
        <span className="nb-pager-step is-off">
          Older <span aria-hidden="true">→</span>
        </span>
      )}
    </nav>
  );
}
