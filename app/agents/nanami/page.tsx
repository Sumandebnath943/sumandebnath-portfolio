import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, MousePointer2, ScanLine, ShieldCheck, Sparkles } from "lucide-react";
import Navigation from "@/components/layout/Navigation";
import MotionProvider from "@/components/providers/MotionProvider";
import Contact from "@/components/sections/Contact";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import HeroLock from "@/components/ui/HeroLock";
import PageAnswer from "@/components/ui/PageAnswer";
import PageFaq from "@/components/ui/PageFaq";
import RelatedPages from "@/components/ui/RelatedPages";
import { SITE_URL } from "@/lib/projects";
import { NanamiPreview } from "./preview";
import styles from "./nanami.module.css";

const PATH = "/agents/nanami";
const URL = `${SITE_URL}${PATH}`;
const PRODUCT = "https://nanami.houseofnamus.com/";
const SOFTWARE_ID = "https://nanami.houseofnamus.com/#software";
const TITLE = "Nanami · Windows Voice & Vision AI";
const DESCRIPTION =
  "Nanami by Suman Debnath is a voice and screen-aware AI desktop assistant for Windows 11 and 10. Explore Teach Mode, verified actions and early access.";
const SOCIAL_IMAGE = {
  url: "/nanami/og.jpg",
  width: 1200,
  height: 630,
  alt: "Nanami’s cloud mascot above a frosted-glass desktop control bar",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["Nanami by HoN", "Windows AI assistant", "voice and vision AI", "Windows desktop agent", "Nanami Teach Mode"],
  alternates: { canonical: PATH },
  openGraph: { type: "website", url: URL, title: TITLE, description: DESCRIPTION, images: [SOCIAL_IMAGE] },
  twitter: { card: "summary_large_image", site: "@iamSdebnath", title: TITLE, description: DESCRIPTION, images: [SOCIAL_IMAGE] },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      author: { "@id": `${SITE_URL}/#person` },
      mainEntity: { "@id": SOFTWARE_ID },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}${SOCIAL_IMAGE.url}`,
        width: SOCIAL_IMAGE.width,
        height: SOCIAL_IMAGE.height,
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": SOFTWARE_ID,
      name: "Nanami by HoN",
      alternateName: "HoN Nanami",
      url: PRODUCT,
      image: `${PRODUCT}images/og-nanami.png`,
      applicationCategory: "DesktopEnhancementApplication",
      operatingSystem: "Windows 11, Windows 10",
      creator: { "@id": `${PRODUCT}#organization` },
      description: "A real-time voice and vision AI assistant for Windows that guides you visually in Teach Mode and performs verified desktop actions in Do Mode.",
      featureList: [
        "Real-time voice and screen-aware vision",
        "Direct desktop control in Do Mode and visual guidance in Teach Mode",
        "On-screen verification of clicks and typing with Action QC",
        "Local Pre-Send Privacy Shield",
      ],
      subjectOf: { "@id": `${URL}#webpage` },
    },
  ],
};

const facts = [
  { value: "11 & 10", label: "Windows versions" },
  { value: "3 modes", label: "Teach, Do and Auto" },
  { value: "0 fps", label: "Screen streaming at idle" },
  { value: "2 taps", label: "Esc to stop an action" },
];

const modes = [
  { name: "Teach", icon: ScanLine, tone: "blue", prompt: "“Show me where display settings are.”", text: "A click-through ring marks the next step on your screen. You move the pointer and make the click." },
  { name: "Do", icon: MousePointer2, tone: "green", prompt: "“Open display settings.”", text: "Nanami carries out supported actions directly. For visual clicks and typing, Action QC checks what changed on screen." },
  { name: "Auto", icon: Sparkles, tone: "peach", prompt: "“How do I change my display scale?”", text: "Nanami uses visual guidance for how-or-where questions and direct action for clear commands." },
];

const engineering = [
  { title: "Use Windows’ own controls first", text: "Opening apps and managing windows can go straight to Windows. For targets inside an app, Nanami can look for a Windows UI Automation control and fall back to locating the target on screen." },
  { title: "Look again after acting", text: "Action QC compares the area around a visual click or typed field before and after the action. Nanami can retry when the feedback is missing and report an unverified result when the screen still gives no confirmation." },
  { title: "Send screen context when it helps", text: "Nanami filters sensitive windows on the PC before screen context can leave it. During live use, it sends frames on meaningful screen changes or after an action settles." },
];

const boundaries = [
  { title: "Sensitive windows", text: "The local Privacy Shield drops frames when it recognizes a sensitive window. You can also pause screen sharing yourself." },
  { title: "Outgoing messages", text: "Nanami can draft an outgoing message and check that the text appeared. Sending waits for your approval." },
  { title: "Mouse and keyboard control", text: "Double-tap Esc, move the mouse during an action, or press Stop on the desktop control bar. Payments, destructive actions and credential changes are blocked locally." },
];

const stack = ["Python", "PySide6", "Windows UI Automation", "Next.js", "Vercel"];

export default function NanamiPage() {
  return (
    <MotionProvider>
      <Navigation />
      <main className={styles.root}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <section className={styles.hero} aria-labelledby="nanami-title">
          <HeroLock />
          <div className={styles.wrap}>
            <div className={styles.intro}>
              <p className={styles.status}><span /> Early access · Windows 11 &amp; 10</p>
              <h1 id="nanami-title">Meet Nanami.<br /><em>Your AI companion for Windows.</em></h1>
              <PageAnswer href={PATH} className={styles.answer} />
              <div className={styles.actions}>
                <a className={styles.primary} href={PRODUCT}>Visit Nanami <ArrowUpRight size={17} aria-hidden="true" /></a>
                <a className={styles.secondary} href="#nanami-modes">Explore the modes <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
            </div>
            <NanamiPreview />
          </div>
        </section>

        <section className={styles.factsBand} aria-label="Nanami at a glance">
          <dl className={`${styles.wrap} ${styles.facts}`}>
            {facts.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="nanami-modes" className={`${styles.wrap} ${styles.section}`} aria-labelledby="nanami-modes-title">
          <div className={styles.heading}>
            <h2 id="nanami-modes-title">Show me how.<br /><em>Or do it for me.</em></h2>
            <p>Sometimes you just need to find the setting. Sometimes you already know what you want done. Nanami gives those requests different ways to play out on the same desktop.</p>
          </div>
          <div className={styles.modes}>
            {modes.map(({ name, icon: Icon, tone, prompt, text }) => (
              <article key={name} className={styles.mode} data-tone={tone}>
                <span className={styles.modeIcon}><Icon size={23} aria-hidden="true" /></span>
                <h3>{name} Mode</h3>
                <p className={styles.prompt}>{prompt}</p>
                <p className={styles.cardCopy}>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.featureBand} aria-labelledby="nanami-features-title">
          <div className={`${styles.wrap} ${styles.section}`}>
            <div className={styles.heading}>
              <h2 id="nanami-features-title">A desktop agent<br /><em>with visible feedback.</em></h2>
              <p>The cloud gives you a quick read on what Nanami is doing. The two checks beneath it decide whether an action can be confirmed and whether a frame can be shared.</p>
            </div>
            <div className={styles.features}>
              <article className={styles.feature}>
                <Image src="/nanami/action-qc.webp" width={1200} height={900} sizes="(min-width: 1184px) 556px, (min-width: 721px) 48vw, 92vw" alt="Layered optical lenses illustrating Nanami’s screen-based action verification" />
                <div>
                  <h3>Action QC checks the result</h3>
                  <p>A click and the change it was meant to produce are two different things. Nanami looks for the second before reporting a visual action as verified.</p>
                </div>
              </article>
              <article className={styles.feature}>
                <Image src="/nanami/privacy-shield.webp" width={1200} height={900} sizes="(min-width: 1184px) 556px, (min-width: 721px) 48vw, 92vw" alt="A translucent shield illustrating Nanami’s local screen privacy filter" />
                <div>
                  <h3>Privacy Shield filters before sharing</h3>
                  <p>Screen capture checks the active window on the PC first. Nanami’s cloud turns coral when the shield pauses screen sharing.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className={styles.engineering} aria-labelledby="nanami-engineering-title">
          <div className={`${styles.wrap} ${styles.section} ${styles.engineeringGrid}`}>
            <div>
              <h2 id="nanami-engineering-title">What stays<br /><em>on the PC.</em></h2>
              <p className={styles.engineeringLead}>The Windows companion handles input, filtering and verification on the desktop. A separate web control plane supports configuration and access, while live voice and vision use cloud services.</p>
              <Image className={styles.engineeringImage} src="/nanami/native-agent.webp" width={1600} height={800} sizes="(min-width: 1184px) 535px, (min-width: 721px) 46vw, 92vw" alt="" />
            </div>
            <div className={styles.notes}>
              {engineering.map(({ title, text }) => (
                <article key={title}><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.section} ${styles.control}`} aria-labelledby="nanami-control-title">
          <div>
            <span className={styles.modeIcon}><ShieldCheck size={24} aria-hidden="true" /></span>
            <h2 id="nanami-control-title">You keep<br /><em>the controls.</em></h2>
          </div>
          <dl className={styles.boundaries}>
            {boundaries.map(({ title, text }) => (
              <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </section>

        <div className={styles.wrap}>
          <section className={styles.closing} aria-labelledby="nanami-access-title">
            <div>
              <h2 id="nanami-access-title">Get early access.</h2>
              <p>Join the waitlist on Nanami’s official site.</p>
              <div className={styles.actions}>
                <a className={styles.primary} href={`${PRODUCT}#waitlist`}>Join the waitlist <ArrowUpRight size={17} aria-hidden="true" /></a>
                <a className={styles.secondary} href={PRODUCT}>nanami.houseofnamus.com <ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
            </div>
            <Image className={styles.closingCloud} src="/nanami/cloud-working.webp" width={256} height={256} sizes="(max-width: 480px) 72px, (max-width: 720px) 96px, 150px" alt="" />
          </section>
          <ul className={styles.stack} aria-label="Nanami technology stack">
            {stack.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          <Breadcrumbs trail={[{ label: "Projects", href: "/projects" }, { label: "Agents", href: null }, { label: "Nanami", href: PATH }]} variant="paper" className={styles.breadcrumbs} />
        </div>
        <PageFaq href={PATH} variant="paper" surface="#f5f7fa" />
        <RelatedPages href={PATH} variant="paper" surface="#edf2f8" />
      </main>
      <Contact variant="light" />
    </MotionProvider>
  );
}
