import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDownRight, ArrowRight, Check, ChevronDown, Clapperboard, FileJson } from "lucide-react";
import Navigation from "@/components/layout/Navigation";
import MotionProvider from "@/components/providers/MotionProvider";
import Contact from "@/components/sections/Contact";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import HeroLock from "@/components/ui/HeroLock";
import PageAnswer from "@/components/ui/PageAnswer";
import PageFaq from "@/components/ui/PageFaq";
import RelatedPages from "@/components/ui/RelatedPages";
import { answerForPage } from "@/lib/page-answers";
import { SITE_URL } from "@/lib/projects";
import { routeDate } from "@/lib/route-dates";
import { contractSamples, engineering, facts, flowStages, guardrails, lifecycle, modules, sectionLinks, stack, workflow } from "./pocket-planet-data";
import styles from "./pocket-planet.module.css";

const PATH = "/creative-automation/pocket-planet";
const URL = `${SITE_URL}${PATH}`;
const TITLE = "Pocket Planet Autopilot · AI Video Workflow";
const DESCRIPTION = "How Suman Debnath built a private YouTube Shorts studio that uses Google Flow to turn approved briefs into films, with human control over spend and release.";
const SURFACE = "#101a20";
const IMAGE = {
  url: "/pocket-planet/og.jpg",
  width: 1200,
  height: 630,
  alt: "Illustrative miniature tram on a stone bridge inside a glass bell jar",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { type: "website", url: URL, title: TITLE, description: DESCRIPTION, images: [IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE] },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      dateModified: routeDate(PATH).toISOString().slice(0, 10),
      isPartOf: { "@id": `${SITE_URL}/#website` },
      author: { "@id": `${SITE_URL}/#person` },
      mainEntity: { "@id": `${URL}#software` },
      primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}${IMAGE.url}`, width: IMAGE.width, height: IMAGE.height },
    },
    {
      "@type": "WebApplication",
      "@id": `${URL}#software`,
      name: "Pocket Planet Autopilot",
      description: answerForPage(PATH)?.text,
      creator: { "@id": `${SITE_URL}/#person` },
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      applicationCategory: "MultimediaApplication",
      applicationSubCategory: "AI video production workflow",
      operatingSystem: "Web browser",
      featureList: [
        "YouTube Shorts trend research and original story ideation",
        "Resumable creative review and approval-gated brief export",
        "Versioned Production Brief and Production Report exchange with a custom Google Flow tool",
        "Private MP4 storage and media reconciliation",
        "Owner sign-off and resumable YouTube upload",
        "Deterministic analytics and owner-approved creative learning",
      ],
    },
  ],
};

export default function PocketPlanetPage() {
  return (
    <MotionProvider>
      <Navigation />
      <main className={styles.root}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

        <section className={styles.hero} aria-labelledby="pocket-planet-title">
          <HeroLock />
          <div className={`${styles.wrap} ${styles.heroGrid}`}>
            <div>
              <p className={styles.kicker}><span /> Private AI production studio</p>
              <h1 id="pocket-planet-title">Pocket Planet <em>Autopilot.</em></h1>
              <PageAnswer href={PATH} className={styles.answer} />
              <nav className={styles.sectionLinks} aria-label="Case study sections">
                {sectionLinks.map(({ href, label, icon: Icon }) => (
                  <a key={href} href={href}><Icon size={15} aria-hidden="true" />{label}<ArrowDownRight size={14} aria-hidden="true" /></a>
                ))}
              </nav>
            </div>
            <figure className={styles.heroStill}>
              <div className={styles.frameTop}><Clapperboard size={15} aria-hidden="true" /> <span>Miniature filmmaking</span></div>
              <Image src="/pocket-planet/miniature-tram.webp" alt="An amber miniature tram crosses a stone bridge in a glass bell jar" width={1600} height={900} sizes="(min-width: 1260px) 630px, (min-width: 901px) 51vw, 94vw" preload />
              <figcaption>Concept illustration <span>Macro diorama</span></figcaption>
            </figure>
          </div>
        </section>

        <section className={styles.stats} aria-label="Pocket Planet at a glance">
          <dl className={styles.wrap}>
            {facts.map(({ value, label }) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </section>

        <section className={`${styles.paper} ${styles.section}`} id="workflow" aria-labelledby="workflow-title">
          <div className={styles.wrap}>
            <header className={styles.sectionHeading}>
              <h2 id="workflow-title">From a research note <em>to a finished Short.</em></h2>
              <p>Miniature films depend on keeping scale, props and motion consistent between shots. Suman Debnath built a private studio to carry those decisions from the first idea to the finished video and back into the next brief.</p>
            </header>
            <ol className={styles.workflow}>
              {workflow.map(({ title, icon: Icon, automated, owner }, index) => (
                <li key={title}>
                  <div className={styles.stage}>
                    <span className={styles.stageIcon}><Icon size={21} aria-hidden="true" /></span>
                    <h3><small>0{index + 1}</small>{title}</h3>
                  </div>
                  <div><p className={styles.label}>System</p><p>{automated}</p></div>
                  <div><p className={styles.label}>Creator</p><p>{owner}</p></div>
                </li>
              ))}
            </ol>
            <div className={styles.board}>
              <h3>Production board</h3>
              <ol>
                {lifecycle.map((step, index) => (
                  <li key={step}>{index > 0 && <ArrowRight aria-hidden="true" size={14} />}{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.flow}`} id="google-flow" aria-labelledby="flow-title">
          <div className={styles.wrap}>
            <header className={styles.sectionHeading}>
              <h2 id="flow-title">Inside the custom <em>Google Flow tool.</em></h2>
              <p>Pocket Planet Film Generator is a Tool built inside Google Flow. Autopilot prepares the approved brief, and the creator imports it into Flow to generate, review and assemble the film. Files connect the two applications.</p>
            </header>
            <ol className={styles.flowStrip}>
              {flowStages.map(({ name, icon: Icon, detail, output }, index) => (
                <li key={name}>
                  <div className={styles.flowStageHeader}><Icon size={25} aria-hidden="true" /><span>0{index + 1}</span></div>
                  <h3>{name}</h3>
                  <p>{detail}</p>
                  <p className={styles.flowOutput}><Check size={15} aria-hidden="true" />{output}</p>
                </li>
              ))}
            </ol>
            <div className={styles.contract}>
              <div className={styles.contractIntro}>
                <FileJson size={27} aria-hidden="true" />
                <h3>Two files carry the production record.</h3>
                <p>The handoff uses JSON v1.1 and still accepts v1.0. Autopilot rejects a report for a different project. Missing evidence stays <code>null</code>, including confirmed generation credits.</p>
              </div>
              {contractSamples.map(({ name, direction, detail, excerpt }) => (
                <article className={styles.contractCard} key={name}>
                  <p className={styles.label}>{direction}</p>
                  <h3>{name}</h3>
                  <p>{detail}</p>
                  <details>
                    <summary>View illustrative JSON excerpt <ChevronDown size={16} aria-hidden="true" /></summary>
                    <pre tabIndex={0} aria-label={`${name} JSON excerpt`}><code>{JSON.stringify(excerpt, null, 2)}</code></pre>
                  </details>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.evidence}`} id="manual-work" aria-labelledby="evidence-title">
          <div className={styles.wrap}>
            <header className={styles.sectionHeading}>
              <h2 id="evidence-title">One production run. <em>Zero manual prompt rewrites.</em></h2>
              <p>In a verified December 2026 run, both eight-second scenes passed on their first generation. Review found a brief motion artifact and an audio change late in scene two. The creator trimmed that section and adjusted the audio mix for a 13-second vertical export at 1080p.</p>
            </header>
            <div className={styles.evidenceGrid}>
              <article>
                <h3>What the workflow took over</h3>
                <p>Drafting the storyboard and prompts, checking spatial risks, carrying the final frame into the next scene, validating the files, reconciling the render and logging production results.</p>
                <p>The same run verified the JSON round trip, private MP4 playback, release sign-off and direct YouTube upload. The run measured prompt rewrites and generation attempts. Elapsed labor savings are unmeasured.</p>
              </article>
              <article>
                <h3>Where the creator stepped in</h3>
                <p>Approve the concept and brief, carry the files across, accept a suggested rewrite and approve each spend. Then review playback, decide on trims and audio, verify rights and disclosure, and authorize the release.</p>
                <p>Later, the creator can approve a learning recommendation before it changes how the next story is developed.</p>
              </article>
            </div>
          </div>
        </section>

        <section className={`${styles.paper} ${styles.section}`} id="studio-modules" aria-labelledby="modules-title">
          <div className={styles.wrap}>
            <header className={styles.sectionHeading}>
              <h2 id="modules-title">Eleven modules <em>run the studio.</em></h2>
              <p>Research, creative direction, production files and audience results sit in one workspace. Each module answers a different question about what to do next.</p>
            </header>
            <div className={styles.moduleGrid}>
              {modules.map(({ group, entries }) => (
                <article key={group} className={styles.moduleGroup}>
                  <h3>{group}</h3>
                  <dl>
                    {entries.map(({ name, detail }) => (
                      <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.engineering}`} id="engineering" aria-labelledby="engineering-title">
          <div className={styles.wrap}>
            <header className={styles.sectionHeading}>
              <h2 id="engineering-title">The engineering <em>behind the cut.</em></h2>
              <p>The expensive mistakes happen at the handoffs. These design decisions preserve what the last step learned and carry it into the next one.</p>
            </header>
            <ol className={styles.notes}>
              {engineering.map(({ title, insight, text }, index) => (
                <li key={title}>
                  <span className={styles.noteIndex} aria-hidden="true">0{index + 1}</span>
                  <div><h3>{title}</h3><p className={styles.insight}>{insight}</p><p>{text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${styles.section} ${styles.controls}`} id="operating-limits" aria-labelledby="controls-title">
          <div className={styles.wrap}>
            <header className={styles.sectionHeading}>
              <h2 id="controls-title">A studio with <em>operating limits.</em></h2>
              <p>The owner starts production. Model usage, Flow credits, media approval and channel access have their own controls.</p>
            </header>
            <dl className={styles.controlsGrid}>
              {guardrails.map(({ title, detail }) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}
            </dl>
            <ul className={styles.stack} aria-label="Technology stack">
              {stack.map((label) => <li key={label}>{label}</li>)}
            </ul>
            <Breadcrumbs trail={[{ label: "Projects", href: "/projects" }, { label: "Creative Automation", href: null }, { label: "Pocket Planet Autopilot", href: PATH }]} />
          </div>
        </section>

        <PageFaq href={PATH} surface={SURFACE} heading="Questions about Pocket Planet Autopilot" />
        <RelatedPages href={PATH} surface={SURFACE} />
      </main>
      <Contact closingBg="radial-gradient(ellipse at 50% 0%, #2d3d3e 0%, #101a20 70%)" glowColor="rgba(246,187,111,0.12)" hazeColor="rgba(136,218,211,0.08)" />
    </MotionProvider>
  );
}
