import Link from "next/link";
import type { Metadata } from "next";
import { Rss } from "lucide-react";
import MotionProvider from "@/components/providers/MotionProvider";
import Navigation from "@/components/layout/Navigation";
import Contact from "@/components/sections/Contact";
import RelatedPages from "@/components/ui/RelatedPages";
import PageFaq from "@/components/ui/PageFaq";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import {
  LeadStory,
  HeadlineList,
  CardRow,
  FeatureTile,
  SectionsZone,
  BrowseChips,
  CategoryStrip,
  ArticleRow,
  Pagination,
} from "@/components/notebook/magazine";
import { toCardPost } from "@/lib/notebook/card";
import { SITE_URL } from "@/lib/projects";
import {
  activeCategories,
  allPosts,
  formatPostDate,
  magazine,
  notebookModified,
  postUrl,
} from "@/lib/notebook";
import { type Category } from "@/lib/notebook/types";
import "./notebook.css";
import "./blog.css";

const TITLE = "Notebook — articles by Suman Debnath";
const DESCRIPTION =
  "First-hand writing from building AI-native products as a marketer: the bugs that produced no error message, what a non-developer has to learn to ship software, and how to be found by answer engines.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "/notebook",
    types: {
      "application/rss+xml": [{ url: "/notebook/rss.xml", title: "Notebook — Suman Debnath" }],
    },
  },
  keywords: [
    "engineering blog",
    "Next.js articles",
    "React debugging",
    "position sticky overflow hidden",
    "three.js colour management",
    "AI-native product engineering",
    "Suman Debnath blog",
  ],
  openGraph: {
    type: "website",
    url: `${SITE_URL}/notebook`,
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

/** Kept in step with the same list in app/notebook/[slug]/page.tsx. */
const TECHNICAL_CATEGORIES: Category[] = ["CSS & Layout", "React", "Next.js", "Graphics"];

export default function NotebookIndexPage() {
  const posts = allPosts();
  const categories = activeCategories();
  const { hero, picks, brief, row, features, ranked, sections, chips, latest, totalPages } =
    magazine();

  // ── Structured data ───────────────────────────────────────────────────────
  // Blog + the full post list. `dateModified` from the newest entry is the
  // freshness signal the rest of the site cannot produce: every other page
  // changes only when its product does, whereas this one moves whenever
  // anything is written.
  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/notebook#blog`,
    url: `${SITE_URL}/notebook`,
    name: "Notebook",
    description: DESCRIPTION,
    inLanguage: "en-US",
    dateModified: notebookModified(),
    isPartOf: { "@id": `${SITE_URL}/#website` },
    author: { "@id": `${SITE_URL}/#person` },
    publisher: { "@id": `${SITE_URL}/#person` },
    // The categories, declared as the sections of the blog. This is what lets a
    // consumer say "his Next.js writing" rather than treating every post as an
    // unrelated page.
    about: categories.map((c) => ({ "@type": "Thing", name: c.category })),
    // The type follows the category, exactly as the article pages do. A
    // first-person career essay is a BlogPosting; TechArticle is specifically
    // technical how-to and diagnostic writing. Asserting one for the other in
    // the blog's own listing would contradict what each article says about
    // itself.
    blogPost: posts.map((p) => ({
      "@type": TECHNICAL_CATEGORIES.includes(p.category) ? "TechArticle" : "BlogPosting",
      "@id": `${SITE_URL}${postUrl(p.slug)}#article`,
      headline: p.title,
      description: p.answer,
      url: `${SITE_URL}${postUrl(p.slug)}`,
      datePublished: p.published,
      dateModified: p.updated ?? p.published,
      articleSection: p.category,
      keywords: p.tags.join(", "),
      timeRequired: `PT${p.readingMinutes}M`,
      author: { "@id": `${SITE_URL}/#person` },
    })),
  };

  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />

      <Navigation />

      <main className="nb">
        <header className="nb-mast nb-mast--blog nb-home sd-banner-host nb-dark">
          <div className="nb-wide nb-mast-grid">
            <Breadcrumbs
              trail={[{ label: "Notebook", href: "/notebook" }]}
              variant="dark"
              className="nb-trail"
            />

            <div className="nb-mast-copy">
              <p className="nb-eyebrow">The notebook</p>
              <h1 className="nb-title">Building AI products <em>as a marketer, written down</em></h1>
            </div>
            <p className="nb-standfirst">
              Two kinds of writing. Bugs that produced no error message and cost me real time in a
              real codebase — and first-person accounts of learning to ship software without ever
              having been a developer. All of it first-hand.
            </p>

            <div className="nb-dateline">
              <span>
                {posts.length} {posts.length === 1 ? "article" : "articles"}
              </span>
              <span className="sep">·</span>
              <span>{categories.length} categories</span>
              <span className="sep">·</span>
              <span>Updated {formatPostDate(notebookModified())}</span>
              <span className="sep">·</span>
              <a href="/notebook/rss.xml" className="nb-link">
                <Rss size={14} aria-hidden="true" /> RSS
              </a>
            </div>
          </div>
        </header>

        {/* Keep the magazine's order and single pool of posts. The lead is a
            single link, independent of the notebook masthead. */}
        <div className="nb-wide nb-band">
          <section aria-labelledby="nb-lead-title">
            <h2 id="nb-lead-title" className="nb-vh">Latest from the notebook</h2>
            <LeadStory post={toCardPost(hero)} />
          </section>
          <HeadlineList
            label="Start here"
            posts={picks.map(toCardPost)}
            showCategory
            numbered
            layout="picks"
          />
          <CategoryStrip categories={categories} />
        </div>

        <div className="nb-dark">
          <div className="nb-wide nb-band">
            <HeadlineList
              label="Latest"
              href="/notebook/all"
              posts={brief.map(toCardPost)}
              showCategory
              thumbs
              layout="latest"
            />

            <CardRow
              label="More recent"
              standfirst="Working notes, newest first."
              href="/notebook/all"
              posts={row.map(toCardPost)}
            />

            {features.length === 2 && (
              <section className="nb-tilezone" aria-labelledby="nb-tiles-title">
                <h2 id="nb-tiles-title" className="nb-vh">
                  Editor&rsquo;s selection
                </h2>
                <FeatureTile post={toCardPost(features[0])} kicker="Worth your time" tone="tint" />
                {/* "Editor's ranking", never "Most read". `popularityScore` is a
                    forecast and nothing here counts readers — types.ts. */}
                <HeadlineList
                  label="Editor's ranking"
                  href="/notebook/all"
                  posts={ranked.map(toCardPost)}
                  showCategory
                  numbered
                />
                <FeatureTile post={toCardPost(features[1])} kicker="Also worth it" tone="ink" />
              </section>
            )}

          </div>
        </div>

        <div className="nb-wide nb-band">
          <SectionsZone
            sections={sections.map((s) => ({
              category: s.category,
              posts: s.posts.map(toCardPost),
            }))}
          />

          <BrowseChips chips={chips} />

        </div>

        <div className="nb-dark">
          <div className="nb-wide nb-band">
            {latest.length > 0 && (
              <section className="nb-zone" aria-labelledby="nb-latest-title">
                <div className="nb-zone-head">
                  <div>
                    <h2 id="nb-latest-title" className="nb-zone-title">
                      Everything else
                    </h2>
                    <p className="nb-zone-standfirst">
                      The rest of the notebook, newest first.
                    </p>
                  </div>
                  {/* The interactive surface. This section only holds what the
                      zones above did not use, so a filter here would search a
                      fraction of the archive — /notebook/all is where the pool is
                      genuinely everything. */}
                  <Link href="/notebook/all" className="nb-zone-more">
                    Browse all {posts.length} <span aria-hidden="true">→</span>
                  </Link>
                </div>
                <ul className="nb-rows">
                  {latest.map((p) => (
                    <ArticleRow key={p.slug} post={toCardPost(p)} />
                  ))}
                </ul>
                <Pagination page={1} totalPages={totalPages} />
              </section>
            )}
          </div>
        </div>
      </main>

      <PageFaq href="/notebook" variant="dark" surface="#101012" />
      <RelatedPages href="/notebook" variant="dark" surface="#101012" />
      <Contact variant="dark" />
    </MotionProvider>
  );
}
