"use client";

import { useEffect, useRef, useState } from "react";

const LINES = [
  {
    id: "hero",
    text: "Proof before polish. The insult became the universe. The Origins Bible holds the canon. Then the tools have to prove it.",
  },
  {
    id: "bible",
    text: "The Origins Bible is the house. Creed, origin night, the trinity, the screenplay, and the names that stay true.",
  },
  {
    id: "thyself",
    text: "Thyself is emotional fitness. A private practice for what the body already knows.",
  },
  {
    id: "blueprint",
    text: "Blueprint Chat is a voice intake that leaves you with a customer, an offer, and the next move.",
  },
  {
    id: "scan",
    text: "The Blind Spot Scan times how you answer. The stall is the finding.",
  },
  {
    id: "academy",
    text: "LAB Academy is nine phases from unsure to execution. Each one ends with something you can hold.",
  },
  {
    id: "thesis",
    text: "Thyself builds the person. Blueprint builds the plan. The Bible keeps the names true.",
  },
] as const;

type Phase = "idle" | "playing" | "paused";

function readingMs(text: string) {
  const words = text.trim().split(/\s+/).length;
  return Math.max(3200, Math.round((words / 2.2) * 1000) + 900);
}

export default function NarratedTour() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [index, setIndex] = useState(0);
  const [heard, setHeard] = useState(false);
  const phaseRef = useRef<Phase>("idle");
  const tokenRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      window.clearTimeout(timerRef.current ?? undefined);
      audioRef.current?.pause();
      document.documentElement.classList.remove("isNarrated");
      document.querySelectorAll("[data-narrate].isNarrating").forEach((el) => {
        el.classList.remove("isNarrating");
      });
    };
  }, []);

  function clearTimer() {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = null;
  }

  function clearMark() {
    document.querySelectorAll("[data-narrate].isNarrating").forEach((el) => {
      el.classList.remove("isNarrating");
    });
    document.documentElement.classList.remove("isNarrated");
  }

  function stopAudio() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.onended = null;
    audio.onerror = null;
    audio.pause();
  }

  function stop() {
    tokenRef.current += 1;
    phaseRef.current = "idle";
    clearTimer();
    stopAudio();
    clearMark();
    setHeard(false);
    setPhase("idle");
    setIndex(0);
  }

  function show(i: number) {
    document.querySelectorAll("[data-narrate].isNarrating").forEach((el) => {
      el.classList.remove("isNarrating");
    });
    const target = document.querySelector(`[data-narrate="${LINES[i].id}"]`);
    target?.classList.add("isNarrating");
    document.documentElement.classList.add("isNarrated");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
  }

  function goNext(token: number, i: number) {
    if (token !== tokenRef.current || phaseRef.current !== "playing") return;
    tokenRef.current += 1;
    clearTimer();
    if (i + 1 >= LINES.length) {
      phaseRef.current = "idle";
      stopAudio();
      clearMark();
      setHeard(false);
      setPhase("idle");
      setIndex(0);
      return;
    }
    playLine(i + 1);
  }

  function playLine(i: number) {
    const line = LINES[i];
    const token = ++tokenRef.current;
    phaseRef.current = "playing";
    setPhase("playing");
    setIndex(i);
    show(i);
    clearTimer();
    stopAudio();

    const audio = new Audio(`/narration/${line.id}.mp3`);
    audioRef.current = audio;
    audio.onended = () => goNext(token, i);
    audio.onerror = () => {
      setHeard(false);
      timerRef.current = window.setTimeout(() => goNext(token, i), readingMs(line.text));
    };
    timerRef.current = window.setTimeout(() => goNext(token, i), readingMs(line.text) + 12000);
    void audio.play().then(() => setHeard(true)).catch(() => {
      setHeard(false);
      clearTimer();
      timerRef.current = window.setTimeout(() => goNext(token, i), readingMs(line.text));
    });
  }

  function pause() {
    tokenRef.current += 1;
    phaseRef.current = "paused";
    clearTimer();
    audioRef.current?.pause();
    setPhase("paused");
  }

  function resume() {
    const audio = audioRef.current;
    const token = ++tokenRef.current;
    phaseRef.current = "playing";
    setPhase("playing");
    if (audio && audio.src && !audio.ended && audio.currentTime > 0) {
      audio.onended = () => goNext(token, index);
      const remain = (audio.duration - audio.currentTime) * 1000;
      const backup = Number.isFinite(remain) ? remain + 1500 : readingMs(LINES[index].text);
      timerRef.current = window.setTimeout(() => goNext(token, index), backup);
      void audio.play().then(() => setHeard(true)).catch(() => {
        setHeard(false);
        clearTimer();
        timerRef.current = window.setTimeout(() => goNext(token, index), readingMs(LINES[index].text));
      });
      return;
    }
    playLine(index);
  }

  const label =
    phase === "playing" ? "Pause narration" : phase === "paused" ? "Resume narration" : "Play narration";

  return (
    <>
      <button
        type="button"
        className="narrateBtn"
        aria-pressed={phase === "playing"}
        aria-label={label}
        onClick={() => {
          if (phase === "playing") pause();
          else if (phase === "paused") resume();
          else playLine(0);
        }}
      >
        {phase === "playing" ? "Pause" : phase === "paused" ? "Resume" : "Narrate"}
      </button>
      {phase !== "idle" ? (
        <div className="narrationDock">
          <p className="narrationMeta">
            {index + 1} / {LINES.length}
            {heard ? " · spoken" : " · captions"}
          </p>
          <p role="status" aria-live={heard ? "off" : "polite"}>
            {LINES[index].text}
          </p>
          <button type="button" className="narrateBtn dockStop" onClick={stop}>
            Stop
          </button>
        </div>
      ) : null}
    </>
  );
}
