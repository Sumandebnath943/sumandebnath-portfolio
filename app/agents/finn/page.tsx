import type { Metadata } from "next";
import Image from "next/image";
import {
  AudioLines,
  CalendarClock,
  ClipboardCheck,
  Heart,
  Keyboard,
  Mic,
  NotebookPen,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Navigation from "@/components/layout/Navigation";
import MotionProvider from "@/components/providers/MotionProvider";
import Contact from "@/components/sections/Contact";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import HeroLock from "@/components/ui/HeroLock";
import PageFaq from "@/components/ui/PageFaq";
import RelatedPages from "@/components/ui/RelatedPages";
import { SITE_URL } from "@/lib/projects";
import finnAvatar from "@/public/finn/fox.webp";
import { CallWalkthrough, FinnFilm, VoiceStates } from "./showcase";
import styles from "./finn.module.css";

const PATH = "/agents/finn";
const URL = `${SITE_URL}${PATH}`;
const APP = "https://finn.houseofnamus.com/";
const TITLE = "Finn · Personal AI Calling Agent for India";
const DESCRIPTION =
  "Finn makes outbound calls to approved Indian numbers in English, Hindi and Hinglish. Explore spoken call plans, approval controls, transcripts and recaps.";
const SOCIAL_IMAGE = {
  url: "/finn/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Finn’s wordmark beside a white fox with a glowing red signal light on a pink background",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Finn AI calling agent",
    "personal AI calling agent",
    "outbound AI phone calls in India",
    "Hindi and Hinglish AI phone calls",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    siteName: "Suman Debnath",
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: "@iamSdebnath",
    creator: "@iamSdebnath",
    title: TITLE,
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
};

const finnSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${URL}#software` },
    },
    {
      "@type": "WebApplication",
      "@id": `${URL}#software`,
      name: "Finn",
      description: DESCRIPTION,
      url: APP,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      image: `${SITE_URL}${SOCIAL_IMAGE.url}`,
      creator: { "@id": `${SITE_URL}/#person` },
      featureList: [
        "Spoken and typed call instructions with an editable plan",
        "Outbound phone calls to approved Indian numbers in English, Hindi and Hinglish",
        "Call scheduling in India Standard Time",
        "Call recaps, speaker-labelled transcripts, costs and contact notes",
        "Owner approval, contact allowlist and spending limits",
        "Public Showcase Mode with sample missions and call results",
      ],
    },
  ],
};

const capabilities = [
  { icon: Mic, tone: "rose", title: "Give Finn a mission", text: "Speak into the orb, type a brief, or open a live voice conversation in owner mode. Finn can ask follow-up questions when the brief needs more detail." },
  { icon: ClipboardCheck, tone: "peach", title: "Edit the call plan", text: "Review who Finn will call, the questions to ask, the language to use and what Finn has permission to do. See the estimated cost before dialing." },
  { icon: Phone, tone: "lavender", title: "Call a real phone", text: "Finn introduces himself as an AI assistant, handles interruptions and can switch between English, Hindi and Hinglish as the conversation unfolds." },
  { icon: CalendarClock, tone: "mint", title: "Pick a time in IST", text: "Run a mission now or schedule it for later. See active and upcoming missions, cancel pending calls and review suggested follow-ups or retries." },
  { icon: NotebookPen, tone: "butter", title: "Keep the answers handy", text: "Find the outcome, key answers, speaker-labelled transcript, duration and cost in Call Results. Finn can save a short note to the contact for next time." },
  { icon: ShieldCheck, tone: "blue", title: "See what Finn is allowed to do", text: "Manage the contact allowlist, autonomy, spend and call-length limits, integration health and audit history. Redact a transcript or delete a mission or contact from the app." },
] as const;

const autonomy = [
  { title: "Supervised", text: "The owner approves every call." },
  { title: "Controlled", text: "Routine information gathering with allowlisted contacts can qualify for auto-approval within spending caps. This is Finn’s default." },
  { title: "Proactive", text: "Supports pre-authorized scheduled calls and bounded follow-ups within the same safeguards." },
];

export default function FinnPage() {
  return (
    <MotionProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(finnSchema).replace(/</g, "\\u003c") }} />
      <Navigation />
      <main className={styles.root}>
        <section className={styles.hero} aria-labelledby="finn-title">
          <HeroLock />
          <div className={`${styles.shell} ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}><span className={styles.beacon} /> Finn, the AI calling fox</p>
              <h1 id="finn-title">Say it.<br /><em>Finn calls.</em></h1>
              <p className={styles.heroLead}>Finn is a personal AI calling agent built by Suman Debnath. Tell the little fox who to call, what to ask and when. Finn can call an approved Indian phone number in English, Hindi or Hinglish and bring back the answers, transcript and call cost.</p>
              <div className={styles.actions}>
                <a className={styles.primary} href="#finn-walkthrough"><Phone size={18} aria-hidden="true" /> Follow a call</a>
                <a className={styles.secondary} href="#finn-films"><Play size={17} aria-hidden="true" /> Watch Finn</a>
              </div>
            </div>
            <div className={styles.heroScene}>
              <div className={styles.orbit} aria-hidden="true" />
              <div className={styles.faintOrbit} aria-hidden="true" />
              <Sparkles className={styles.sparkle} size={42} strokeWidth={1.35} aria-hidden="true" />
              <Heart className={styles.heart} size={24} strokeWidth={1.7} aria-hidden="true" />
              <span className={styles.tinyStar} aria-hidden="true">✦</span>
              <div className={styles.foxFloat}>
                <Image src={finnAvatar} sizes="(max-width: 760px) 53vw, 300px" alt="Finn’s white fox mascot with a red signal light glowing between its ears" loading="eager" fetchPriority="high" />
              </div>
              <p className={styles.hello}>Hi, I’m Finn!</p>
              <div className={styles.sceneBadge} aria-hidden="true"><AudioLines size={21} /> Ring ring!</div>
              <div className={styles.scenePhone} aria-hidden="true"><Phone size={23} /></div>
            </div>
          </div>
          <div className={`${styles.shell} ${styles.heroStrip}`}>
            <span><Mic size={17} aria-hidden="true" /> Voice-first</span>
            <span><Phone size={17} aria-hidden="true" /> Real Indian phone calls</span>
            <span><Heart size={17} aria-hidden="true" /> English, Hindi &amp; Hinglish</span>
          </div>
        </section>

        <section id="finn-walkthrough" className={`${styles.section} ${styles.walkthrough}`} aria-labelledby="finn-walkthrough-title">
          <div className={styles.shell}>
            <div className={styles.sectionIntro}>
              <p className={styles.eyebrow}>The call walkthrough</p>
              <h2 id="finn-walkthrough-title"><span>From “could you call?”</span><br /><em>to “here’s what they said.”</em></h2>
              <p>In this example, Finn asks a repair shop what a headphone repair would cost and how long it would take. Follow the spoken request, the editable plan, the phone call and the recap.</p>
            </div>
            <CallWalkthrough />
          </div>
        </section>

        <section className={`${styles.section} ${styles.voice}`} aria-labelledby="finn-voice-title">
          <div className={styles.shell}>
            <div className={styles.voiceGrid}>
              <div className={styles.sectionIntro}>
                <p className={styles.eyebrow}>The voice interface</p>
                <h2 id="finn-voice-title">Start by <em>saying it.</em></h2>
                <p>The orb makes the current state visible. Tap it to dictate a mission, watch for the listening signal, then read the plan Finn puts together. Try the states below.</p>
              </div>
              <div className={styles.voiceNotes}>
                <p><Mic size={20} aria-hidden="true" /><span><strong>Finn listens in the app.</strong> Dictate a brief in a supported browser or use Gemini Live for a two-way conversation in owner mode.</span></p>
                <p><Keyboard size={20} aria-hidden="true" /><span><strong>Typing works too.</strong> The same planner can clarify a typed brief and turn it into an editable mission.</span></p>
              </div>
            </div>
            <VoiceStates />
          </div>
        </section>

        <section className={`${styles.section} ${styles.capabilities}`} aria-labelledby="finn-capabilities-title">
          <div className={styles.shell}>
            <div className={styles.sectionIntro}>
              <p className={styles.eyebrow}>What Finn can do</p>
              <h2 id="finn-capabilities-title">A little fox.<br /><em>A lot to tell you.</em></h2>
            </div>
            <div className={styles.capGrid}>
              {capabilities.map(({ icon: Icon, tone, title, text }) => (
                <article className={styles.capCard} key={title} data-tone={tone}>
                  <span className={styles.capIcon}><Icon size={25} strokeWidth={1.8} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.guard}`} aria-labelledby="finn-guard-title">
          <div className={styles.shell}>
            <div className={styles.guardGrid}>
              <div className={styles.sectionIntro}>
                <p className={styles.eyebrow}>Permission and spending</p>
                <h2 id="finn-guard-title">Finn checks<br /><em>before he dials.</em></h2>
                <p>Every call passes through Guardian. It checks the contact allowlist, approval, daily and monthly caps, and whether another call is already in progress. New contacts must be added and allowlisted. Bookings, payments and commitments require explicit approval.</p>
                <p>Finn blocks emergency numbers and limits calls to three minutes. Emergency Stop blocks new and scheduled calls. An in-progress call still follows its own duration limit.</p>
              </div>
              <div className={styles.guardCard}>
                <div className={styles.guardHeader}>
                  <Image src={finnAvatar} sizes="62px" alt="" />
                  <h3>How much can<br />Finn do on his own?</h3>
                </div>
                <dl>
                  {autonomy.map(({ title, text }) => (
                    <div key={title}>
                      <dt>{title}</dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <aside className={styles.tech}>
              <AudioLines size={26} aria-hidden="true" />
              <div>
                <h3>What happens on the other end?</h3>
                <p>Sarvam powers Finn’s telephone voice and Indian phone calls. Gemini handles planning and the owner’s live conversation in the app. Activepieces runs authorization, scheduling and result processing in the cloud, even when the owner’s phone is offline.</p>
              </div>
            </aside>
          </div>
        </section>

        <section id="finn-films" className={`${styles.section} ${styles.films}`} aria-labelledby="finn-films-title">
          <div className={`${styles.shell} ${styles.filmLayout}`}>
            <div className={styles.sectionIntro}>
              <p className={styles.eyebrow}>The Finn shorts</p>
              <h2 id="finn-films-title">Finn on the <em>small screen.</em></h2>
            </div>
            <div className={styles.filmGrid}>
              <FinnFilm videoId="1F85KElDMqA" title="Finn in action" artwork="fox" />
              <FinnFilm videoId="z8cs6RKyPr8" title="Finn’s logo intro" artwork="wordmark" />
            </div>
          </div>
        </section>

        <section className={styles.closing} aria-labelledby="finn-closing-title">
          <div className={`${styles.shell} ${styles.closingGrid}`}>
            <div>
              <p className={styles.eyebrow}>Open the app</p>
              <h2 id="finn-closing-title">Come say <em>hello.</em></h2>
              <p>Explore sample missions, contacts and call results in Finn’s public Showcase Mode. Live calling is reserved for the owner. Finn runs in the browser and can be installed as a web app.</p>
              <a className={styles.primary} href={APP} target="_blank" rel="noopener noreferrer">Open Finn’s showcase</a>
            </div>
            <Image src={finnAvatar} sizes="(max-width: 760px) 98px, 260px" alt="" />
          </div>
        </section>
      </main>
      <div className={styles.siteEnd}>
        <Breadcrumbs trail={[{ label: "Agents", href: null }, { label: "Finn", href: PATH }]} variant="paper" />
        <PageFaq href={PATH} variant="paper" />
        <RelatedPages href={PATH} variant="paper" />
        <Contact variant="light" />
      </div>
    </MotionProvider>
  );
}
