import gsap from "gsap";
import { envelopeLayout } from "@/features/new-year/config/newYear.config";
import { prefersReducedMotion } from "@/lib/motion";
import type { NewYearPhase, NewYearSceneNodes } from "@/features/new-year/types";

interface SequenceOptions {
  onPhase: (phase: NewYearPhase) => void;
  onComplete: () => void;
}

function showNode(node: HTMLElement | null): void {
  if (!node) return;
  gsap.set(node, { autoAlpha: 1 });
}

function envelopeAssembly(scene: NewYearSceneNodes): HTMLElement | null {
  return scene.envelope?.querySelector<HTMLElement>("[data-envelope-assembly]") ?? null;
}

export function createNewYearTimeline(scene: NewYearSceneNodes, options: SequenceOptions): gsap.core.Timeline {
  const reduced = prefersReducedMotion();
  const timeline = gsap.timeline({
    onComplete: options.onComplete,
  });

  gsap.set(scene.countdown, { autoAlpha: 1, y: 0 });
  gsap.set(scene.waitingBackground, { autoAlpha: 1 });
  gsap.set(scene.castleBackground, { autoAlpha: 0 });
  gsap.set(scene.envelope, { autoAlpha: 0, scale: 0.8, y: 28 });
  gsap.set(scene.closedEnvelope, { autoAlpha: 1 });
  gsap.set(envelopeAssembly(scene), { autoAlpha: 0 });
  gsap.set(scene.flap, { rotateX: envelopeLayout.flap.closedRotateX, transformOrigin: envelopeLayout.flap.hingeOrigin });
  gsap.set(scene.glow, { autoAlpha: 0, scale: 0.8 });
  gsap.set(scene.sealParticles, { autoAlpha: 0 });
  gsap.set(scene.slidingPaper, { top: envelopeLayout.paper.startTop, y: 0, autoAlpha: 1 });
  gsap.set(scene.sparks, { autoAlpha: 0 });
  gsap.set(scene.letter, { autoAlpha: 0, scale: 0.74, y: 42, xPercent: 0, yPercent: 0 });
  gsap.set(scene.letterText, { autoAlpha: 0 });

  if (reduced) {
    timeline
      .add(() => options.onPhase("celebration"))
      .to(scene.countdown, { autoAlpha: 0, duration: 0.35, ease: "power1.out" })
      .set(scene.castleBackground, { autoAlpha: 1 })
      .set(scene.envelope, { autoAlpha: 1, scale: 1, y: 0 })
      .add(() => options.onPhase("envelope"));
    return timeline;
  }

  timeline
    .add(() => options.onPhase("celebration"))
    .to(
      scene.digits?.querySelectorAll("[data-countdown-digit]") ?? [],
      { color: "#7d263c", textShadow: "0 0 18px rgba(215,173,98,0.95)", duration: 0.6, ease: "power1.out" },
      0,
    )
    .to(scene.sparks, { autoAlpha: 1, duration: 0.45, ease: "power1.out" }, 0)
    .to(scene.countdown, { autoAlpha: 0, y: -18, duration: 0.9, ease: "power2.inOut" }, 0.6)
    .to(scene.castleBackground, { autoAlpha: 1, duration: 0.9, ease: "power2.inOut" }, 0.6)
    .add(() => options.onPhase("envelope"), 1.5)
    .set(scene.envelope, { autoAlpha: 1 }, 1.5)
    .to(scene.envelope, { scale: 1, y: 0, duration: 1, ease: "power2.out" }, 1.5)
    .to(scene.glow, { autoAlpha: 1, scale: 1, duration: 0.55, ease: "power1.out" }, 2.5)
    .to(scene.sealParticles, { autoAlpha: 1, duration: 0.35, ease: "power1.out" }, 2.75)
    .to(scene.sealParticles, { scale: 1.35, autoAlpha: 0, duration: 0.7, ease: "power2.out" }, 3.15)
    .to(scene.glow, { autoAlpha: 0, duration: 0.35, ease: "power1.out" }, 3.3)

  return timeline;
}

export function createOpeningTimeline(scene: NewYearSceneNodes, options: SequenceOptions): gsap.core.Timeline {
  const reduced = prefersReducedMotion();
  const timeline = gsap.timeline({ onComplete: options.onComplete });

  gsap.set(scene.castleBackground, { autoAlpha: 1 });
  gsap.set(scene.envelope, { autoAlpha: 1, scale: 1, y: 0 });
  gsap.set(scene.closedEnvelope, { autoAlpha: 1 });
  gsap.set(envelopeAssembly(scene), { autoAlpha: 0 });
  gsap.set(scene.flap, { rotateX: envelopeLayout.flap.closedRotateX, transformOrigin: envelopeLayout.flap.hingeOrigin });
  gsap.set(scene.slidingPaper, { top: envelopeLayout.paper.startTop, y: 0, autoAlpha: 1 });
  gsap.set(scene.letter, { autoAlpha: 0, scale: 0.74, y: 42, xPercent: 0, yPercent: 0 });
  gsap.set(scene.letterText, { autoAlpha: 0 });

  if (reduced) {
    timeline
      .set(scene.envelope, { autoAlpha: 0 })
      .set(scene.letter, { autoAlpha: 1, scale: 1, y: 0, xPercent: 0, yPercent: 0 })
      .set(scene.letterText, { autoAlpha: 1 })
      .add(() => options.onPhase("letter"));
    return timeline;
  }

  timeline
    .add(() => options.onPhase("opening"))
    .to(envelopeAssembly(scene), { autoAlpha: 1, duration: 0.45, ease: "power2.inOut" }, 0)
    .to(scene.closedEnvelope, { autoAlpha: 0, duration: 0.55, ease: "power2.inOut" }, 0)
    .to(scene.flap, { rotateX: envelopeLayout.flap.openRotateX, duration: 0.9, ease: "power2.inOut" }, 0.1)
    .add(() => {
      showNode(scene.slidingPaper);
    }, 1)
    .to(scene.slidingPaper, { top: envelopeLayout.paper.endTop, duration: 1.25, ease: "power2.out" }, 1)
    .add(() => options.onPhase("letter"), 2.3)
    .to(scene.envelope, { autoAlpha: 0, duration: 0.9, ease: "power2.inOut" }, 2.3)
    .to(scene.letter, { autoAlpha: 1, scale: 1, y: 0, xPercent: 0, yPercent: 0, duration: 1.15, ease: "power2.inOut" }, 2.3)
    .to(scene.letterText, { autoAlpha: 1, duration: 0.55, ease: "power1.out" }, 2.85)

  return timeline;
}
