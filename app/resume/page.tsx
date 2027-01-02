import type { Metadata } from "next";
import BannerArt from "@/components/ui/BannerArt";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Image from "next/image";
import Link from "next/link";
import MotionProvider from "@/components/providers/MotionProvider";
import Navigation from "@/components/layout/Navigation";
import Contact from "@/components/sections/Contact";
import RelatedPages from "@/components/ui/RelatedPages";
import CareerModeButton from "@/components/ui/CareerModeButton";
import {
  ResumeSectionNav,
  SoloAiPillarsGrid,
} from "@/components/resume/ResumeInteractive";
import { achievements } from "@/app/achievements/achievements";
import { SITE_URL } from "@/lib/projects";
import {
  personRef,
  qaAnswerAuthorship,
  qaAuthorship,
  schemaDateTime,
} from "@/lib/schema";
import "./resume.css";
import {
  additionalProjects,
  beyondTheResume,
  certifications,
  coreSkills,
  earlierExperience,
  education,
  experience,
  flagshipProjects,
  identity,
  projectsPreamble,
  researchRecord,
  RESUME_PDF,
  RESUME_UPDATED,
  RESUME_UPDATED_LABEL,
  soloAiPillars,
  summary,
  targetRoles,
  type ResumeProject,
} from "@/lib/resume";

/* ── The question this page owns ──────────────────────────────────────────────
   "What is Suman Debnath's experience?" — AEO_PLAYBOOK §3.1b.
   • "Résumé" stays in TITLE because this URL ranks for "Suman Debnath resume".
   • The h1 stays "Suman Debnath" (entity signal + proper résumé document head).
   • ANSWER sits visibly in the masthead and verbatim in QAPage JSON-LD.      */

const TITLE = "What is Suman Debnath's experience? — Résumé & career history";

const ANSWER =
  "Suman Debnath has nine years of experience in brand and digital marketing — institutional brand strategy, paid acquisition, SEO and campaign systems, leading a 21-person team — followed by three years building AI-native products, 60–70 agents and internal enterprise AI tools. He is Senior Brand Marketing Manager at Pune Institute of Business Management.";

const TOTAL_PRODUCTS = flagshipProjects.length + additionalProjects.length;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description:
    "Suman Debnath's experience: 9+ years in brand and product marketing, 3+ years shipping AI-native products — 60–70 autonomous agents & workflows, a 47M-parameter SLM with a Zenodo DOI, internal enterprise AI systems at PIBM, and 30+ live builds.",
  alternates: { canonical: "/resume" },
  keywords: [
    "what is Suman Debnath's experience",
    "Suman Debnath experience",
    "Suman Debnath resume",
    "Suman Debnath CV",
    "Suman Debnath career history",
    "Senior Brand Marketing Manager resume",
    "AI Product Manager resume",
    "AI Product Marketing Manager",
    "product marketing manager Pune",
    "marketer who builds AI products",
  ],
  openGraph: {
    type: "profile",
    url: `${SITE_URL}/resume`,
    title: TITLE,
    description: ANSWER,
    images: ["/og-image.png"],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: ANSWER },
};

/* ── Structured data (plain <script type="application/ld+json">, never next/script) ── */

const experienceJsonLd = {
  "@context": "https://schema.org",
  "@type": "QAPage",
  "@id": `${SITE_URL}/resume#experience`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  mainEntity: {
    "@type": "Question",
    name: "What is Suman Debnath's experience?",
    text: "What is Suman Debnath's experience?",
    answerCount: 1,
    ...qaAuthorship,
    acceptedAnswer: {
      "@type": "Answer",
      text: ANSWER,
      url: `${SITE_URL}/resume`,
      ...qaAnswerAuthorship,
    },
  },
};

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/resume#profilepage`,
  url: `${SITE_URL}/resume`,
  name: `${identity.name} — Résumé`,
  dateModified: schemaDateTime(RESUME_UPDATED),
  isPartOf: { "@id": `${SITE_URL}/#website` },
  mainEntity: personRef,
  about: { "@id": `${SITE_URL}/#person` },
  significantLink: [`${SITE_URL}/projects`, `${SITE_URL}/contact`, `${SITE_URL}/achievements`],
};

const personSupplementJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  jobTitle: identity.headline,
  description: summary,
  subjectOf: { "@id": `${SITE_URL}/resume#profilepage` },
  seeks: targetRoles.map((role) => ({ "@type": "Demand", name: role })),
  hasOccupation: experience.map((role) => ({
    "@type": "Occupation",
    name: role.title,
    occupationLocation: { "@type": "City", name: role.location },
    description: [
      ...role.bullets.map((b) => b.text),
      ...(role.enterpriseBuilds?.map(
        (eb) => `${eb.name}: ${eb.solution} ${eb.timeSaved}`,
      ) ?? []),
    ].join(" "),
  })),
  worksFor: experience
    .filter((r) => r.current)
    .map((r) => ({ "@type": "Organization", name: r.org })),
};

const creativeWorkJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "AI products built by Suman Debnath",
  itemListOrder: "https://schema.org/ItemListOrderDescending",
  numberOfItems: TOTAL_PRODUCTS,
  itemListElement: [...flagshipProjects, ...additionalProjects].map(
    (project, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "SoftwareApplication",
        name: project.name,
        description: project.built,
        applicationCategory: "BusinessApplication",
        author: { "@id": `${SITE_URL}/#person` },
        ...(project.external ? { url: project.external } : {}),
        ...(project.href ? { sameAs: `${SITE_URL}${project.href}` } : {}),
      },
    }),
  ),
};

const KPIS = [
  { n: "9+ yrs", l: "Brand & Digital Marketing" },
  { n: "3+ yrs", l: "AI Product Building" },
  { n: "60–70", l: "Agents & Workflows" },
  { n: `${TOTAL_PRODUCTS}+`, l: "AI Products Built" },
  { n: "21", l: "Team Led at PIBM" },
  { n: "100/100", l: "Agentic Readiness" },
];

function ProjectName({ project }: { project: ResumeProject }) {
  if (project.href) return <Link href={project.href}>{project.name}</Link>;
  if (project.external) {
    return (
      <a href={project.external} target="_blank" rel="noopener noreferrer">
        {project.name} <span aria-hidden>↗</span>
      </a>
    );
  }
  return <>{project.name}</>;
}

export default function ResumePage() {
  const oxford = education[0];
  const otherDegrees = education.slice(1);
  const buildathon = achievements[0];

  return (
    <MotionProvider>
      {[
        profilePageJsonLd,
        personSupplementJsonLd,
        creativeWorkJsonLd,
        experienceJsonLd,
      ].map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <Navigation />

      <main className="rz">
        {/* ── Masthead (Full-Width Centered Editorial — Zero Dead Gutter) ── */}
        <header id="tour-resume-top" className="rz-mast sd-banner-host">
          <BannerArt seed="/resume" accent="#b4472a" variant="paper" />
          <div className="rz-shell">
            <Breadcrumbs
              trail={[{ label: "Résumé", href: "/resume" }]}
              variant="paper"
              className="mb-6"
            />

            <div className="rz-mast-grid">
              <div className="rz-mast-identity">
                <p className="rz-eyebrow rz-eyebrow--clay">
                  Résumé · Updated {RESUME_UPDATED_LABEL} · {identity.targeting}
                </p>

                <h1 className="rz-name">Suman Debnath</h1>

                <p className="rz-role">
                  Senior Brand Marketing <em>&amp;</em> AI Product Marketing Leader
                </p>

                <div className="rz-contact">
                  <a href={`mailto:${identity.email}`}>{identity.email}</a>
                  <span className="sep" aria-hidden>·</span>
                  <span>{identity.location}</span>
                  <span className="sep" aria-hidden>·</span>
                  <span>{identity.availability}</span>
                  <span className="sep" aria-hidden>·</span>
                  <span>{identity.noticePeriod} notice</span>
                </div>

                <div className="rz-actions">
                  <a href={RESUME_PDF} download className="rz-btn rz-btn-solid">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Download PDF
                  </a>
                  <CareerModeButton variant="paper" />
                  <Link href="/ar/video-resume" className="rz-btn rz-btn-ghost">
                    AR Video Résumé ↗
                  </Link>
                  <Link href="/contact" className="rz-btn rz-btn-ghost">
                    Get in touch
                  </Link>
                </div>
              </div>

              {/* Extractable AEO answer card (identical to QAPage acceptedAnswer.text) */}
              <div className="rz-snapshot-card">
                <p className="rz-eyebrow rz-eyebrow--clay">Executive Snapshot</p>
                <p className="rz-answer">{ANSWER}</p>
                <div className="rz-snapshot-foot">
                  <Link href="/experience" className="rz-inline-link">
                    Marketing scale in numbers →
                  </Link>
                  <Link href="/projects" className="rz-inline-link">
                    Explore {TOTAL_PRODUCTS}+ systems →
                  </Link>
                </div>
              </div>
            </div>

            {/* 6-KPI Executive Strip */}
            <div className="rz-kpis" aria-label="Career scale highlights">
              {KPIS.map((k) => (
                <div key={k.l} className="rz-kpi">
                  <p className="rz-kpi-n">{k.n}</p>
                  <p className="rz-kpi-l">{k.l}</p>
                </div>
              ))}
            </div>
          </div>
        </header>

        {/* ── Sticky Editorial Underline Navigation (Zero Scrollbar) ────── */}
        <ResumeSectionNav orcid={identity.orcid} orcidHref={identity.orcidHref} />

        {/* ── Positioning, Thesis & Core Capability Matrix ──────────────── */}
        <section className="rz-band rz-band--soft">
          <div className="rz-shell">
            <div className="rz-pos-grid">
              <div>
                <p className="rz-eyebrow rz-eyebrow--clay">Positioning</p>
                <h2 className="rz-h2">Who I am &amp; the value I bring</h2>
                <p className="rz-lede">{summary}</p>
              </div>
              <div className="rz-target-box">
                <p className="rz-eyebrow rz-eyebrow--clay">Targeting Roles</p>
                <ul className="rz-pill-list">
                  {targetRoles.map((role) => (
                    <li key={role} className="rz-pill">
                      {role}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rz-skills-grid">
              {coreSkills.map((group) => (
                <div key={group.group} className="rz-skill-card">
                  <h3>{group.group}</h3>
                  <ul className="rz-skill-tags">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 01 · Built Solo: Agentic AI, Digital Marketing & Search ───── */}
        <section id="solo-ai" className="rz-band">
          <div className="rz-shell">
            <div className="rz-sec-head">
              <div>
                <p className="rz-eyebrow rz-eyebrow--forest">01 / Built Solo (2024–2027)</p>
                <h2 className="rz-h2">Agentic AI, Digital Marketing &amp; Search Systems</h2>
              </div>
              <p className="rz-sec-note">{projectsPreamble}</p>
            </div>

            <SoloAiPillarsGrid pillars={soloAiPillars} />
          </div>
        </section>

        {/* ── 02 · Professional Experience & PIBM Enterprise AI Builds ──── */}
        <section id="experience" className="rz-band rz-band--soft">
          <div className="rz-shell">
            <div className="rz-sec-head">
              <div>
                <p className="rz-eyebrow rz-eyebrow--clay">02 / Track Record</p>
                <h2 className="rz-h2">Professional Experience &amp; Institutional AI Impact</h2>
              </div>
              <Link href="/experience" className="rz-btn rz-btn-ghost">
                Full operational scale →
              </Link>
            </div>

            <div className="rz-roles">
              {experience.map((role) => (
                <article key={`${role.title}-${role.org}`} className="rz-role-card">
                  <div className="rz-role-top">
                    <div>
                      <div className="rz-role-badges">
                        {role.current && <span className="rz-badge rz-badge--live">Current Role</span>}
                        <span className="rz-role-when">{role.period}</span>
                      </div>
                      <h3 className="rz-role-title">{role.title}</h3>
                      <p className="rz-role-org">
                        {role.org} · {role.location}
                      </p>
                    </div>
                  </div>

                  {/* Highlighted Internal Enterprise AI Systems Built at PIBM */}
                  {role.enterpriseBuilds && role.enterpriseBuilds.length > 0 && (
                    <div className="rz-enterprise-block">
                      <div className="rz-enterprise-head">
                        <div>
                          <p className="rz-eyebrow rz-eyebrow--clay">
                            Highlighted AI Works Built &amp; Shipped at PIBM
                          </p>
                          <h4 className="rz-enterprise-h">
                            Two internal AI systems built from scratch — used every day by PIBM teams
                          </h4>
                        </div>
                        <span className="rz-badge rz-badge--forest">Daily Production Use</span>
                      </div>

                      <div className="rz-enterprise-grid">
                        {role.enterpriseBuilds.map((eb) => (
                          <div key={eb.name} className="rz-enterprise-card">
                            <div className="rz-enterprise-card-top">
                              <span className="rz-enterprise-tag">{eb.tag}</span>
                              <span className="rz-enterprise-use">{eb.usageBadge}</span>
                            </div>

                            <h5 className="rz-enterprise-name">{eb.name}</h5>

                            <dl className="rz-enterprise-dl">
                              <div>
                                <dt>Problem Solved</dt>
                                <dd>{eb.problem}</dd>
                              </div>
                              <div>
                                <dt>What It Delivers</dt>
                                <dd>{eb.solution}</dd>
                              </div>
                              <div className="rz-enterprise-time">
                                <dt>Time Saved</dt>
                                <dd>{eb.timeSaved}</dd>
                              </div>
                            </dl>

                            <ul className="rz-enterprise-metrics">
                              {eb.impactMetrics.map((m) => (
                                <li key={m}>{m}</li>
                              ))}
                            </ul>

                            <div className="rz-enterprise-foot">
                              <a
                                href={eb.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rz-enterprise-link"
                              >
                                {eb.urlLabel} <span aria-hidden>↗</span>
                              </a>
                              {eb.accessNote && (
                                <span className="rz-enterprise-note">{eb.accessNote}</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* All Core Leadership & Marketing KRAs */}
                  <ul className="rz-bullets">
                    {role.bullets.map((b) => (
                      <li key={b.text} className="rz-bullet">
                        {b.label && <b>{b.label}</b>}
                        <p>{b.text}</p>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="rz-earlier">
              <b>Earlier experience</b>
              <span>{earlierExperience}</span>
            </div>
          </div>
        </section>

        {/* ── 03 · Verified Recognition (links to /achievements for full proofs) ─ */}
        {buildathon && (
          <section id="achievements" className="rz-band">
            <div className="rz-shell">
              <div className="rz-sec-head">
                <div>
                  <p className="rz-eyebrow rz-eyebrow--ochre">03 / Verified Recognition</p>
                  <h2 className="rz-h2">Recognition &amp; Prototype Shipper Milestones</h2>
                </div>
                <div className="rz-head-actions">
                  {buildathon.profile && (
                    <a
                      href={buildathon.profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rz-btn rz-btn-ghost"
                    >
                      {buildathon.profile.label} ↗
                    </a>
                  )}
                  <Link href="/achievements" className="rz-btn rz-btn-ghost">
                    Inspect certificate proofs →
                  </Link>
                </div>
              </div>

              <p className="rz-ach-sub">
                <strong>
                  {buildathon.title} ({buildathon.edition})
                </strong>{" "}
                · {buildathon.issuer}
                {buildathon.presentation && (
                  <>
                    {" "}
                    · Presented{" "}
                    <a
                      href={buildathon.presentation.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rz-inline-link"
                    >
                      {buildathon.presentation.project} ↗
                    </a>{" "}
                    live at {buildathon.presentation.event}.
                  </>
                )}
              </p>

              {buildathon.milestones && (
                <div className="rz-milestones">
                  {buildathon.milestones.map((m) => (
                    <a
                      key={m.id}
                      href={m.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`rz-milestone${m.featured ? " is-featured" : ""}`}
                    >
                      <div className="rz-milestone-badge">
                        <Image
                          src={m.image.src}
                          alt={`${m.label} badge`}
                          width={m.image.width}
                          height={m.image.height}
                          sizes="64px"
                        />
                      </div>
                      <div className="rz-milestone-body">
                        <div className="rz-milestone-top">
                          <span className="rz-milestone-label">{m.label}</span>
                          <span className="rz-milestone-date">{m.dateLabel}</span>
                        </div>
                        {m.credentialName && (
                          <p className="rz-milestone-cred">{m.credentialName}</p>
                        )}
                        <span className="rz-milestone-verify">Verify badge ↗</span>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ── 04 · Research, ORCID, Open Weights & Technical Writing ────── */}
        <section id="research" className="rz-band rz-band--soft">
          <div className="rz-shell">
            <div className="rz-sec-head">
              <div>
                <p className="rz-eyebrow rz-eyebrow--indigo">04 / Research, Open Weights &amp; Writing</p>
                <h2 className="rz-h2">Published Dataset, Models &amp; First-Person Engineering Notes</h2>
              </div>
            </div>

            <div className="rz-research-grid">
              {/* Card 1: Dark-emerald Zenodo DOI + ORCID author identifier */}
              <article className="rz-res-card rz-res-card--emerald">
                <p className="rz-res-kicker">Zenodo Dataset · Persistent DOI</p>
                <h3 className="rz-res-title">{researchRecord.zenodoTitle}</h3>
                <p className="rz-res-copy">{researchRecord.zenodoDesc}</p>
                <div className="rz-res-doi-box">
                  <span>DOI</span>
                  <a
                    href={researchRecord.zenodoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {researchRecord.zenodoDoi} ↗
                  </a>
                </div>
                <p className="rz-res-orcid">
                  Research author ID:{" "}
                  <a
                    href={identity.orcidHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ORCID {identity.orcid} ↗
                  </a>
                </p>
              </article>

              {/* Card 2: Hugging Face Open-Weight Models with Benchmark Bars */}
              <article className="rz-res-card rz-res-card--paper">
                <div className="rz-res-head-row">
                  <p className="rz-res-kicker rz-res-kicker--clay">Open-Weight Models</p>
                  <a
                    href={researchRecord.huggingFaceHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rz-inline-link"
                  >
                    Hugging Face ↗
                  </a>
                </div>
                <h3 className="rz-res-title">Trained &amp; Fine-Tuned Solo</h3>
                <div className="rz-benchmarks">
                  {researchRecord.models.map((mod) => (
                    <div key={mod.name} className="rz-bench">
                      <div className="rz-bench-top">
                        <Link href={mod.href} className="rz-bench-name">
                          {mod.name} →
                        </Link>
                        <span className="rz-bench-val">{mod.metric}</span>
                      </div>
                      <div className="rz-bench-track" aria-hidden>
                        <div
                          className="rz-bench-fill"
                          style={{ width: `${mod.barPct}%` }}
                        />
                      </div>
                      <p className="rz-bench-meta">
                        {mod.metricLabel} · {mod.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </article>

              {/* Card 3: Dark-ink Technical Notebook */}
              <article className="rz-res-card rz-res-card--ink">
                <p className="rz-res-kicker rz-res-kicker--amber">Field Notebook</p>
                <p className="rz-res-big">{researchRecord.notebookCount}</p>
                <h3 className="rz-res-title">Published Technical &amp; AI-Builder Essays</h3>
                <p className="rz-res-copy">{researchRecord.notebookSummary}</p>
                <Link href={researchRecord.notebookHref} className="rz-res-cta">
                  Read the Notebook →
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* ── 05 · Complete Shipped Systems & Flagship Dossiers ─────────── */}
        <section id="products" className="rz-band">
          <div className="rz-shell">
            <div className="rz-sec-head">
              <div>
                <p className="rz-eyebrow rz-eyebrow--forest">05 / Complete Portfolio Record</p>
                <h2 className="rz-h2">Flagship &amp; Shipped AI Systems ({TOTAL_PRODUCTS})</h2>
              </div>
              <Link href="/projects" className="rz-btn rz-btn-ghost">
                Open full archive →
              </Link>
            </div>

            <div className="rz-flagships">
              {flagshipProjects.map((project) => (
                <article key={project.name} className="rz-flag">
                  <div className="rz-flag-head">
                    <h3 className="rz-flag-name">
                      <ProjectName project={project} />
                    </h3>
                    {project.status && (
                      <span
                        className={`rz-badge ${
                          project.status.toLowerCase() === "live"
                            ? "rz-badge--live"
                            : "rz-badge--testing"
                        }`}
                      >
                        {project.status}
                      </span>
                    )}
                  </div>
                  <dl className="rz-kv">
                    {project.problem && (
                      <div className="rz-kv-row">
                        <dt>Problem</dt>
                        <dd>{project.problem}</dd>
                      </div>
                    )}
                    <div className="rz-kv-row">
                      <dt>Built</dt>
                      <dd>{project.built}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>

            <p className="rz-eyebrow rz-eyebrow--clay" style={{ marginTop: "2.5rem" }}>
              Additional Shipped Products, Agents &amp; Tools ({additionalProjects.length})
            </p>

            <ol className="rz-index">
              {additionalProjects.map((project, i) => (
                <li key={project.name} className="rz-idx">
                  <span className="rz-idx-n">{String(i + 1).padStart(2, "0")}</span>
                  <div className="rz-idx-body">
                    <h3 className="rz-idx-name">
                      <ProjectName project={project} />
                    </h3>
                    <p className="rz-idx-d">{project.built}</p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Beyond the two-page PDF */}
            <div className="rz-beyond-box">
              <p className="rz-eyebrow rz-eyebrow--clay">Not on the Two-Page PDF</p>
              <div className="rz-cards">
                {beyondTheResume.map((item) => (
                  <Link key={item.name} href={item.href!} className="rz-card">
                    <span className="rz-card-t">
                      {item.name}
                      <span aria-hidden>→</span>
                    </span>
                    <span className="rz-card-d">{item.built}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 06 · Education & 25+ Verified Certifications ──────────────── */}
        <section id="credentials" className="rz-band rz-band--soft">
          <div className="rz-shell">
            <div className="rz-sec-head">
              <div>
                <p className="rz-eyebrow rz-eyebrow--clay">06 / Foundations &amp; Continuous Learning</p>
                <h2 className="rz-h2">Education &amp; Verified Credentials</h2>
              </div>
              <Link href="/learnings" className="rz-btn rz-btn-ghost">
                All 25+ certificate PDFs →
              </Link>
            </div>

            {/* Full-width dark-ink Oxford Saïd Business School featured banner */}
            {oxford && (
              <div className="rz-oxford-banner">
                <div>
                  <p className="rz-eyebrow rz-eyebrow--amber">Executive AI Programme</p>
                  <h3 className="rz-oxford-q">{oxford.qualification}</h3>
                  <p className="rz-oxford-i">{oxford.institution}</p>
                </div>
                <span className="rz-oxford-y">{oxford.period}</span>
              </div>
            )}

            {/* Degrees row */}
            <ul className="rz-edu-grid">
              {otherDegrees.map((entry) => (
                <li key={entry.qualification} className="rz-edu-card">
                  <span className="rz-edu-y">{entry.period}</span>
                  <p className="rz-edu-q">{entry.qualification}</p>
                  <p className="rz-edu-i">{entry.institution}</p>
                </li>
              ))}
            </ul>

            {/* Balanced 2×2 Issuer Credential Cards */}
            <div className="rz-certs-grid">
              {certifications.map((group) => (
                <div key={group.issuer} className="rz-cert-card">
                  <div className="rz-cert-head">
                    <h3>{group.issuer}</h3>
                    {group.period && <span>{group.period}</span>}
                  </div>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Flat author-block ORCID line at the foot of the résumé record */}
            <p className="rz-orcid">
              Research Author Identifier · ORCID{" "}
              <a href={identity.orcidHref} target="_blank" rel="noopener noreferrer">
                {identity.orcid}
              </a>{" "}
              · Last updated {RESUME_UPDATED_LABEL}
            </p>
          </div>
        </section>

        {/* ── The Story Underneath the Résumé ───────────────────────────── */}
        <section className="rz-band rz-journey-band">
          <div className="rz-shell">
            <Link href="/journey" className="rz-journey-card">
              <span className="rz-journey-copy">
                <span className="rz-eyebrow rz-eyebrow--clay">The long version</span>
                <span className="rz-journey-h">
                  Something you won&apos;t find in my resume.
                </span>
                <span className="rz-journey-d">
                  Seventeen years, from a boy who could not put one correct English
                  sentence together to someone who ships AI products alone. A tutor
                  who arrived by accident. A Lamborghini fan page that reached
                  677,503 people. Four months that are a gap between two dates up
                  there, and were not a gap to live through.
                </span>
                <span className="rz-journey-go">
                  <span>Walk it with me</span>
                  <span aria-hidden>→</span>
                </span>
                <span className="rz-journey-meta">
                  16 chapters · interactive · zero gates · plain-text version included
                </span>
              </span>

              <span className="rz-journey-art" aria-hidden="true">
                <Image
                  src="/journey-art/prologue.png"
                  alt=""
                  width={1536}
                  height={1024}
                  sizes="(max-width: 820px) 90vw, 24rem"
                />
              </span>
            </Link>
          </div>
        </section>

        {/* ── Closing Dark Band (bridges cleanly into dark RelatedPages & Contact) */}
        <section className="rz-cta">
          <div className="rz-shell">
            <h2>Read it, or talk to it.</h2>
            <p>
              Everything above is also loaded into the assistant on this site — ask
              it anything and it answers from this exact record. Or skip straight to
              a conversation.
            </p>
            <div className="rz-actions">
              <Link href="/contact" className="rz-btn rz-btn-light">
                Start a conversation
              </Link>
              <a href={RESUME_PDF} download className="rz-btn rz-btn-dark-ghost">
                Download the PDF
              </a>
              <Link href="/learnings" className="rz-btn rz-btn-dark-ghost">
                See the certificates
              </Link>
            </div>
          </div>
        </section>
      </main>

      <RelatedPages href="/resume" />
      <Contact />
    </MotionProvider>
  );
}
