"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import styles from "./nanami.module.css";

const states = [
  { id: "ready", name: "Ready", color: "#34d399", sprite: "ready", caption: "Ready for a voice request or a typed command." },
  { id: "listening", name: "Listening", color: "#38bdf8", sprite: "ready", caption: "Listening for your request with screen context available when needed." },
  { id: "working", name: "Working", color: "#38bdf8", sprite: "working", caption: "Carrying out a desktop action and checking what changes on screen." },
  { id: "private", name: "Private", color: "#f87171", sprite: "private", caption: "Privacy Shield is active and screen sharing is paused." },
] as const;

export function NanamiPreview() {
  const [active, setActive] = useState<(typeof states)[number]>(states[0]);

  return (
    <figure className={styles.preview}>
      <div className={styles.previewStage}>
        <Image src="/nanami/sky-stage.webp" alt="" fill sizes="(min-width: 1184px) 1136px, (max-width: 480px) calc(100vw - 72px), (max-width: 720px) calc(100vw - 32px), calc(100vw - 48px)" className={styles.backdrop} />
        <div className={styles.hud} style={{ "--state-color": active.color } as CSSProperties}>
          <Image className={styles.cloud} src={`/nanami/cloud-${active.sprite}.webp`} width={256} height={256} sizes="(max-width: 720px) 105px, 160px" alt="" />
          <div className={styles.glass} aria-hidden="true">
            <span className={styles.hudDot} />
            <span>{active.name}</span>
            <span className={styles.stop} />
          </div>
        </div>
      </div>
      <figcaption className={styles.previewCaption}>
        <div className={styles.previewCopy}>
          <span className={styles.previewLabel}>Liquid Glass desktop preview</span>
          {states.map((state) => (
            <p key={state.id} hidden={state.id !== active.id} aria-live={state.id === active.id ? "polite" : undefined}>
              {state.caption}
            </p>
          ))}
        </div>
        <div className={styles.switcher} role="group" aria-label="Preview a Nanami desktop state">
          {states.map((state) => (
            <button key={state.id} type="button" aria-pressed={active.id === state.id} onClick={() => setActive(state)}>
              <span style={{ backgroundColor: state.color }} aria-hidden="true" />
              {state.name}
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
