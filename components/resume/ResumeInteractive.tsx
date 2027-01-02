"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { SoloAiCategory, SoloAiPillar } from "@/lib/resume";

const NAV_SECTIONS = [
  { id: "solo-ai", num: "01", label: "Solo AI Systems" },
  { id: "experience", num: "02", label: "Career & PIBM" },
  { id: "achievements", num: "03", label: "Achievements" },
  { id: "research", num: "04", label: "Research & ORCID" },
  { id: "products", num: "05", label: "All Systems" },
  { id: "credentials", num: "06", label: "Credentials" },
] as const;

export function ResumeSectionNav({ orcid, orcidHref }: { orcid: string; orcidHref: string }) {
  const [active, setActive] = useState<string>("solo-ai");

  useEffect(() => {
    const els = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="Résumé sections" className="rz-subnav">
      <div className="rz-shell rz-subnav-inner">
        <div className="rz-subnav-links">
          {NAV_SECTIONS.map((s) => {
            const isActive = active === s.id;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setActive(s.id)}
                className={`rz-subnav-link${isActive ? " is-active" : ""}`}
                aria-current={isActive ? "location" : undefined}
              >
                <span className="rz-subnav-num">{s.num}</span>
                <span>{s.label}</span>
              </a>
            );
          })}
        </div>
        <a
          href={orcidHref}
          target="_blank"
          rel="noopener noreferrer"
          className="rz-subnav-orcid"
          title="Research author identifier bound to Zenodo dataset DOI"
        >
          ORCID {orcid} ↗
        </a>
      </div>
    </nav>
  );
}

const FILTER_TABS: { id: "all" | SoloAiCategory; label: string }[] = [
  { id: "all", label: "All (8)" },
  { id: "agents", label: "Agents" },
  { id: "voice", label: "Voice & Desktop" },
  { id: "marketing", label: "Marketing OS" },
  { id: "search", label: "AEO / SEO" },
  { id: "rag", label: "RAG & Security" },
  { id: "models", label: "SLM / LLM" },
  { id: "apps", label: "Apps & 3D" },
];

export function SoloAiPillarsGrid({ pillars }: { pillars: SoloAiPillar[] }) {
  const [filter, setFilter] = useState<"all" | SoloAiCategory>("all");

  return (
    <div>
      <div className="rz-filter-bar" role="tablist" aria-label="Filter solo AI work by category">
        {FILTER_TABS.map((tab) => {
          const on = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setFilter(tab.id)}
              className={`rz-filter-pill${on ? " is-active" : ""}`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* All 8 cards stay present in server-rendered HTML for crawlers; client filter only toggles CSS visibility. */}
      <div className="rz-pillars">
        {pillars.map((p) => {
          const hidden = filter !== "all" && p.category !== filter;
          return (
            <article
              key={p.id}
              className={`rz-pillar${hidden ? " is-filtered-out" : ""}`}
              aria-hidden={hidden || undefined}
            >
              <div className="rz-pillar-top">
                <span className="rz-pillar-tag">{p.tag}</span>
                <span className="rz-pillar-metric">{p.metric}</span>
              </div>
              <h3 className="rz-pillar-title">{p.title}</h3>
              <p className="rz-pillar-copy">{p.summary}</p>
              <div className="rz-pillar-links">
                {p.links.map((lk) =>
                  lk.external ? (
                    <a
                      key={lk.label}
                      href={lk.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rz-chip-link"
                    >
                      {lk.label} <span aria-hidden>↗</span>
                    </a>
                  ) : (
                    <Link key={lk.label} href={lk.href} className="rz-chip-link">
                      {lk.label} <span aria-hidden>→</span>
                    </Link>
                  ),
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
