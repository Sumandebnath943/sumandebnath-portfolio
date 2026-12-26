"use client";

import { useState } from "react";
import Image from "next/image";
import { AudioLines, Check, ClipboardList, Mic, Phone, Play, Sparkles } from "lucide-react";
import finnAvatar from "@/public/finn/fox.webp";
import voiceOrb from "@/public/finn/voice-orb.webp";
import wordmark from "@/public/finn/wordmark.webp";
import styles from "./finn.module.css";

const steps = [
  {
    label: "Brief Finn",
    icon: Mic,
    title: "One sentence gets it started.",
    text: "Say it out loud or type it in. Finn can ask for the missing pieces before drafting the mission.",
    cardTitle: "Voice mission",
    lines: [
      ["You", "“Call the repair shop and ask what it would cost to fix my headphones. Just get an estimate.”"],
      ["Finn", "“When would you like me to call?”"],
      ["You", "“Tomorrow at 11.”"],
    ],
  },
  {
    label: "Review the plan",
    icon: ClipboardList,
    title: "The plan fits on one card.",
    text: "Review the contact, questions and limits before the call. Schedule in India time or send the approved mission now.",
    cardTitle: "Mission preview",
    lines: [
      ["Call", "Headphone repair shop · allowlisted"],
      ["Ask", "Repair availability, cost and turnaround"],
      ["Time", "Tomorrow at 11:00 AM IST"],
      ["Permission", "Gather information only"],
    ],
  },
  {
    label: "Make the call",
    icon: Phone,
    title: "A real conversation happens.",
    text: "Guardian checks the mission before dialing. Finn introduces himself as an AI assistant and can pause when someone cuts in.",
    cardTitle: "Illustrative call transcript",
    lines: [
      ["Finn", "“Hi, I’m Finn, an AI calling assistant. Kya headphones repair ho sakte hain?”"],
      ["Recipient", "“Haan, ₹400 se ₹800. Do din lagenge.”"],
      ["Finn", "“Got it. Thank you!”"],
    ],
  },
  {
    label: "Get the recap",
    icon: Check,
    title: "The answers come back to you.",
    text: "Finn returns the key answers and transcript, logs the call duration and cost and saves a short note to the contact.",
    cardTitle: "Call complete",
    lines: [
      ["Repair", "Available"],
      ["Estimate", "₹400–₹800"],
      ["Turnaround", "Two days"],
      ["Contact note", "Ask for a final quote before dropping off"],
    ],
  },
];

export function CallWalkthrough() {
  const [active, setActive] = useState(0);

  return (
    <div className={styles.demo}>
      <div className={styles.demoControls} role="group" aria-label="Call walkthrough steps">
        {steps.map(({ label, icon: StepIcon }, index) => (
          <button key={label} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
            <StepIcon size={19} aria-hidden="true" /> {label}
          </button>
        ))}
      </div>
      {steps.map((step, index) => {
        const Icon = step.icon;
        const isActive = index === active;
        return (
          <div
            key={step.label}
            className={styles.demoBody}
            hidden={!isActive}
            aria-live={isActive ? "polite" : undefined}
            aria-atomic={isActive ? "true" : undefined}
          >
            <div className={styles.demoCopy}>
              <Image src={finnAvatar} sizes="(max-width: 760px) 49px, 82px" alt="" />
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
            <div className={styles.demoCard} data-step={index}>
              <h4><Icon size={19} aria-hidden="true" /> {step.cardTitle}</h4>
              <dl>
                {step.lines.map(([speaker, line], lineIndex) => (
                  <div key={lineIndex}>
                    <dt>{speaker}</dt>
                    <dd>{line}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const voiceStates = [
  { id: "ready", title: "Ready", accent: "#ffc4ce", text: "The companion orb is ready for a tap.", icon: Mic },
  { id: "listening", title: "Listening", accent: "#ff788d", text: "The red waveform shows dictation is active. Tap again to stop.", icon: AudioLines },
  { id: "planning", title: "Planning", accent: "#ffd288", text: "An amber glow signals that Finn is putting the mission together.", icon: Sparkles },
  { id: "live", title: "Live", accent: "#c8b7ff", text: "A violet waveform indicates an open two-way voice session with the owner.", icon: AudioLines },
];

export function VoiceStates() {
  const [active, setActive] = useState(0);
  return (
    <div className={styles.stateGallery}>
      <div className={styles.stateGrid} role="group" aria-label="Voice orb states">
        {voiceStates.map(({ id, title, accent, icon: Icon }, index) => (
          <button key={id} type="button" data-state={id} style={{ "--orb-accent": accent } as React.CSSProperties}
            aria-pressed={active === index} onClick={() => setActive(index)}>
            <span className={styles.stateOrb}>
              <Image src={id === "ready" ? voiceOrb : finnAvatar} sizes={id === "ready" ? "100px" : "56px"} alt="" />
              <span><Icon size={17} aria-hidden="true" /></span>
            </span>
            <span>{title}</span>
          </button>
        ))}
      </div>
      {voiceStates.map((state, index) => (
        <p
          key={state.id}
          className={styles.stateDescription}
          hidden={index !== active}
          aria-live={index === active ? "polite" : undefined}
        >
          {state.text}
        </p>
      ))}
    </div>
  );
}

export function FinnFilm({ videoId, title, artwork }: { videoId: string; title: string; artwork: "fox" | "wordmark" }) {
  const [playing, setPlaying] = useState(false);
  const isLogo = artwork === "wordmark";
  return (
    <figure className={styles.film} data-art={artwork}>
      <div className={styles.screen}>
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            ref={(frame) => { frame?.focus(); }}
          />
        ) : (
          <button type="button" className={styles.poster} onClick={() => setPlaying(true)} aria-label={`Play ${title}`}>
            <Image src={isLogo ? wordmark : finnAvatar} sizes="(max-width: 760px) 42vw, 260px" alt="" />
            <span className={styles.play}><Play size={25} fill="currentColor" aria-hidden="true" /></span>
          </button>
        )}
      </div>
      <figcaption>
        <h3>{title}</h3>
        <a href={`https://youtube.com/shorts/${videoId}`} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
      </figcaption>
    </figure>
  );
}
