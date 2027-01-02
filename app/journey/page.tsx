import type { Metadata } from "next";
import BannerArt from "@/components/ui/BannerArt";
import Link from "next/link";
import MotionProvider from "@/components/providers/MotionProvider";
import Navigation from "@/components/layout/Navigation";
import Contact from "@/components/sections/Contact";
import RelatedPages from "@/components/ui/RelatedPages";
import JourneyStage from "@/components/journey/JourneyStage";
import { SITE_URL } from "@/lib/projects";
import { identity } from "@/lib/resume";
import {
  chapters,
  CLOSING_LINE,
  JOURNEY_DECK,
  JOURNEY_TITLE,
} from "@/lib/journey";
import "./journey.css";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: { absolute: `${JOURNEY_TITLE} — ${identity.name}` },
  description:
    "The part underneath the résumé: a mediocre student with no plan, an English tutor who arrived by accident, a Lamborghini fan page that reached 677,503 people, four months nobody asks about, and twenty AI products built by someone who cannot code.",
  alternates: { canonical: "/journey" },
  keywords: [
    "Suman Debnath story",
    "Suman Debnath career journey",
    "self-taught marketer",
    "self-taught digital marketing",
    "career change marketing to AI",
    "AI product builder without coding",
  ],
  openGraph: {
    type: "article",
    url: `${SITE_URL}/journey`,
    title: `${JOURNEY_TITLE} — ${identity.name}`,
    description:
      "Seventeen years, told properly. An interactive walk from a boy who could not speak one correct English sentence to someone who ships AI products alone.",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${JOURNEY_TITLE} — ${identity.name}`,
    description: "Seventeen years, told properly. You have to walk it with him.",
  },
};

/* ── Structured data ──────────────────────────────────────────────────────
   The root layout owns the Person node at ${SITE_URL}/#person. This page adds
   only the article, pointed back at that same entity rather than describing a
   second Suman Debnath. */
const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${SITE_URL}/journey#article`,
  headline: JOURNEY_TITLE,
  description: JOURNEY_DECK,
  about: { "@id": `${SITE_URL}/#person` },
  author: { "@id": `${SITE_URL}/#person` },
  publisher: { "@id": `${SITE_URL}/#person` },
  mainEntityOfPage: `${SITE_URL}/journey`,
  inLanguage: "en-US",
  articleSection: chapters.map((c) => c.title),
};

export default function JourneyPage() {
  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Navigation />
      <main className="jr">
        {/* Compact horizontal editorial masthead: preserves 100% of visible
            Breadcrumbs, h1, and JOURNEY_DECK for AEO/SEO/GEO while keeping the
            full living architectural stage + story + controls above the fold. */}
        <header className="jr-mast sd-banner-host">
          <BannerArt seed="/journey" accent="#b4472a" variant="paper" />
          <div className="jr-mast-inner">
            <div className="jr-mast-left">
              <Breadcrumbs
                trail={[{ label: "The Journey", href: "/journey" }]}
                variant="paper"
                className="mb-1.5"
              />
              <h1>{JOURNEY_TITLE}</h1>
            </div>
            <p className="jr-deck">{JOURNEY_DECK}</p>
          </div>
        </header>

        <JourneyStage />

        {/*
          The whole story again, as plain prose, rendered on the server.
          Search engines, AI crawlers and screen readers get every word without
          operating a single control, and a recruiter who wants to skim can
          read the full story in two minutes.
        */}
        <details className="jr-transcript">
          <summary>
            Prefer to just read it? The whole story as plain text — no
            interaction, nothing held back.
          </summary>

          {chapters.map((c) => (
            <section key={c.id}>
              <h3>{c.when}</h3>
              <h2>{c.title}</h2>
              {c.lines.map((l) => (
                <p key={l.slice(0, 32)}>{l}</p>
              ))}
              {c.depth && (
                <ul>
                  {c.depth.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <p className="jr-t-close">{CLOSING_LINE}</p>
          <p>
            <Link href="/contact">Get in touch</Link> ·{" "}
            <Link href="/resume">the résumé this sits underneath</Link>
          </p>
        </details>
      </main>

      <RelatedPages href="/journey" variant="paper" surface="#ece4d6" />
      <Contact variant="light" />
    </MotionProvider>
  );
}
