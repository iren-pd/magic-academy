import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AcademyInvitationLetter } from "@/features/new-year/components/AcademyInvitationLetter";
import { AnimatedEnvelope } from "@/features/new-year/components/AnimatedEnvelope";
import { CountdownDisplay } from "@/features/new-year/components/CountdownDisplay";
import { MagicParticles } from "@/features/new-year/components/MagicParticles";
import { NewYearBackground } from "@/features/new-year/components/NewYearBackground";
import { NewYearDevControls } from "@/features/new-year/components/NewYearDevControls";
import { letterFrame, NEW_YEAR_TARGET_MS, newYearAssets } from "@/features/new-year/config/newYear.config";
import { useNewYearCountdown } from "@/features/new-year/hooks/useNewYearCountdown";
import { createNewYearTimeline, createOpeningTimeline } from "@/features/new-year/hooks/useNewYearSequence";
import type { NewYearPhase, NewYearSceneNodes } from "@/features/new-year/types";
import {
  getNewYearState,
  markInvitationShown,
  markNewYearReached,
  resetNewYearPrologue,
} from "@/features/new-year/utils/newYearStorage";
import { prefersReducedMotion } from "@/lib/motion";

function initialPhase(now = Date.now()): NewYearPhase {
  const stored = getNewYearState();
  if (stored.invitationShown) return "letter";
  if (now >= NEW_YEAR_TARGET_MS || stored.newYearReached) return "celebration";
  return "countdown";
}

function emptyScene(): NewYearSceneNodes {
  return {
    countdown: null,
    digits: null,
    sparks: null,
    waitingBackground: null,
    castleBackground: null,
    envelope: null,
    closedEnvelope: null,
    flap: null,
    glow: null,
    sealParticles: null,
    pocket: null,
    slidingPaper: null,
    letter: null,
    letterText: null,
  };
}

function useLetterSize(): { width: number; height: number } {
  const [frame, setFrame] = useState(() => letterFrame(window.innerWidth, window.innerHeight));

  useEffect(() => {
    const measure = () => setFrame(letterFrame(window.innerWidth, window.innerHeight));
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return frame;
}

export function NewYearCountdownPage({ onBegin }: { onBegin: () => void }) {
  const scene = useRef<NewYearSceneNodes>(emptyScene());
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const openingRef = useRef<gsap.core.Timeline | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const completionRef = useRef(false);
  const aliveRef = useRef(true);
  const [phase, setPhase] = useState(initialPhase);
  const [runId, setRunId] = useState(() => (initialPhase() === "celebration" ? 1 : 0));
  const [ready, setReady] = useState(() => initialPhase() === "letter");
  const [envelopeReady, setEnvelopeReady] = useState(false);
  const [letterKey, setLetterKey] = useState(0);
  const [targetOverride, setTargetOverride] = useState<number | null>(null);
  const frame = useLetterSize();
  const targetMs = targetOverride ?? NEW_YEAR_TARGET_MS;
  const parts = useNewYearCountdown(targetMs, phase === "countdown");
  const restingLetter = phase === "letter" && runId === 0;
  const letterVisible = ready || restingLetter;

  useEffect(() => {
    for (const src of Object.values(newYearAssets)) {
      const image = new Image();
      image.src = src;
    }
  }, []);

  useEffect(() => {
    if (phase !== "countdown" || !parts.complete || completionRef.current) return;
    completionRef.current = true;
    if (Date.now() >= NEW_YEAR_TARGET_MS) markNewYearReached();
    setReady(false);
    setPhase("celebration");
    setRunId((value) => value + 1);
  }, [parts.complete, phase]);

  useEffect(() => {
    if (runId === 0) return;
    aliveRef.current = true;
    const timeline = createNewYearTimeline(scene.current, {
      onPhase: (next) => {
        if (!aliveRef.current) return;
        setPhase(next);
      },
      onComplete: () => {
        if (!aliveRef.current) return;
        setPhase("envelope");
        setEnvelopeReady(true);
      },
    });
    timelineRef.current = timeline;
    return () => {
      aliveRef.current = false;
      timeline.kill();
      if (timelineRef.current === timeline) timelineRef.current = null;
    };
  }, [runId]);

  function openEnvelope() {
    if (!envelopeReady) return;
    setEnvelopeReady(false);
    openingRef.current?.kill();
    const timeline = createOpeningTimeline(scene.current, {
      onPhase: (next) => {
        if (next === "letter") markInvitationShown();
        setPhase(next);
      },
      onComplete: () => {
        setPhase("letter");
        setReady(true);
        markInvitationShown();
      },
    });
    openingRef.current = timeline;
  }

  function playFromStart() {
    openingRef.current?.kill();
    completionRef.current = true;
    setReady(false);
    setEnvelopeReady(false);
    setLetterKey((value) => value + 1);
    setPhase("celebration");
    setRunId((value) => value + 1);
  }

  function showLetter() {
    timelineRef.current?.kill();
    openingRef.current?.kill();
    setEnvelopeReady(false);
    completionRef.current = true;
    const nodes = scene.current;
    gsap.set(nodes.countdown, { autoAlpha: 0 });
    gsap.set(nodes.waitingBackground, { autoAlpha: 1 });
    gsap.set(nodes.castleBackground, { autoAlpha: 1 });
    gsap.set(nodes.envelope, { autoAlpha: 0 });
    gsap.set(nodes.letter, { autoAlpha: 1, scale: 1, y: 0, xPercent: 0, yPercent: 0 });
    gsap.set(nodes.letterText, { autoAlpha: 1 });
    setPhase("letter");
    setReady(true);
    setLetterKey((value) => value + 1);
    markInvitationShown();
  }

  function startTenSecondCountdown() {
    timelineRef.current?.kill();
    openingRef.current?.kill();
    completionRef.current = false;
    setReady(false);
    setEnvelopeReady(false);
    setLetterKey((value) => value + 1);
    setRunId(0);
    setPhase("countdown");
    setTargetOverride(Date.now() + 10_000);
    const nodes = scene.current;
    gsap.set(nodes.countdown, { autoAlpha: 1, y: 0 });
    gsap.set(nodes.waitingBackground, { autoAlpha: 1 });
    gsap.set(nodes.castleBackground, { autoAlpha: 0 });
    gsap.set(nodes.envelope, { autoAlpha: 0, scale: 0.8, y: 28 });
    gsap.set(nodes.letter, { autoAlpha: 0, xPercent: 0, yPercent: 0 });
    gsap.set(nodes.letterText, { autoAlpha: 0 });
  }

  function resetPrologue() {
    timelineRef.current?.kill();
    openingRef.current?.kill();
    resetNewYearPrologue();
    completionRef.current = false;
    setTargetOverride(null);
    setReady(false);
    setEnvelopeReady(false);
    setLetterKey((value) => value + 1);
    setRunId(0);
    setPhase("countdown");
    const nodes = scene.current;
    gsap.set(nodes.countdown, { autoAlpha: 1, y: 0, clearProps: "color,textShadow" });
    gsap.set(nodes.waitingBackground, { autoAlpha: 1 });
    gsap.set(nodes.castleBackground, { autoAlpha: 0 });
    gsap.set(nodes.envelope, { autoAlpha: 0 });
    gsap.set(nodes.letter, { autoAlpha: 0, clearProps: "transform" });
    gsap.set(nodes.letterText, { autoAlpha: 1, clearProps: "opacity,visibility" });
  }

  function beginTraining() {
    const node = pageRef.current;
    if (!node || prefersReducedMotion()) {
      onBegin();
      return;
    }
    gsap.to(node, { autoAlpha: 0, duration: 0.45, ease: "power1.inOut", onComplete: onBegin });
  }

  return (
    <div ref={pageRef} className="new-year-screen">
      <NewYearBackground
        castle={restingLetter}
        waitingRef={(node) => {
          scene.current.waitingBackground = node;
        }}
        castleRef={(node) => {
          scene.current.castleBackground = node;
        }}
      />
      <MagicParticles
        sparksRef={(node) => {
          scene.current.sparks = node;
        }}
      />
      <main
        id="main"
        ref={(node) => {
          scene.current.countdown = node;
        }}
        className={
          restingLetter
            ? "hidden"
            : "relative z-10 flex h-full min-h-0 flex-col items-center justify-center px-4 text-center"
        }
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[min(62vh,28rem)] w-[min(92vw,40rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(247,240,229,0.78),rgba(247,240,229,0.28)_64%,transparent_78%)]"
        />
        <h1 className="relative font-display text-[clamp(2.3rem,5.4vh,3.8rem)] leading-none text-[#7D263C] drop-shadow-[0_1px_0_rgba(255,248,236,0.85)]">
          В ожидании Нового года
        </h1>
        <p className="relative mt-3 max-w-xl text-base leading-relaxed text-[#3A241C] sm:text-lg">
          До наступления 2027 года осталось:
        </p>
        <div
          ref={(node) => {
            scene.current.digits = node;
          }}
          className="relative mt-5"
        >
          <CountdownDisplay parts={parts} />
        </div>
        <p className="relative mt-5 text-sm text-[#5C3A32] italic sm:text-base">
          Пусть всё самое хорошее ещё только начинается…
        </p>
      </main>
      <AnimatedEnvelope
        envelopeRef={(node) => {
          scene.current.envelope = node;
        }}
        closedRef={(node) => {
          scene.current.closedEnvelope = node;
        }}
        flapRef={(node) => {
          scene.current.flap = node;
        }}
        glowRef={(node) => {
          scene.current.glow = node;
        }}
        particlesRef={(node) => {
          scene.current.sealParticles = node;
        }}
        pocketRef={(node) => {
          scene.current.pocket = node;
        }}
        paperRef={(node) => {
          scene.current.slidingPaper = node;
        }}
        interactive={envelopeReady}
        onOpen={openEnvelope}
      />
      <div className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center">
        <div
          ref={(node) => {
            scene.current.letter = node;
          }}
          aria-hidden={phase !== "letter"}
          className={letterVisible ? "pointer-events-auto relative shrink-0" : "relative shrink-0 opacity-0"}
          style={{ width: frame.width, height: frame.height }}
        >
          <AcademyInvitationLetter
            key={letterKey}
            width={frame.width}
            height={frame.height}
            onBegin={beginTraining}
            textRef={(node) => {
              scene.current.letterText = node;
            }}
          />
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {phase === "letter" ? "Письмо Академии открыто." : phase === "countdown" ? "" : "Наступает Новый год."}
      </p>
      {import.meta.env.DEV ? (
        <NewYearDevControls
          onFinish={playFromStart}
          onTenSeconds={startTenSecondCountdown}
          onReplay={playFromStart}
          onShowLetter={showLetter}
          onReset={resetPrologue}
        />
      ) : null}
    </div>
  );
}
