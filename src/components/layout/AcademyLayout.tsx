import type { ReactNode } from "react";
import { SceneBackdrop } from "@/components/layout/SceneBackdrop";
import { exams, resolveExamBackground } from "@/data/exams";
import { fireIntro, lostPermitBackground } from "@/data/specialActivity";
import { useGameProgress } from "@/hooks/useGameProgress";
import { publicAsset } from "@/lib/publicAsset";

export function AcademyLayout({ children }: { children: ReactNode }) {
  const { state } = useGameProgress();
  const scene =
    state.screen === "welcome"
      ? "welcome"
      : state.screen === "graduation"
        ? "graduation"
        : "exam";
  const exam = state.screen === "exam" ? exams[state.currentExamIndex] : undefined;
  const examBackgroundUrl =
    state.screen === "fire-intro"
      ? publicAsset(fireIntro.backgroundImage)
      : state.screen === "special"
        ? publicAsset(lostPermitBackground)
        : exam ? resolveExamBackground(exam) : undefined;

  return (
    <SceneBackdrop scene={scene} examBackgroundUrl={examBackgroundUrl}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-gold-bright focus:px-4 focus:py-2 focus:text-ink"
      >
        К содержанию
      </a>
      {children}
    </SceneBackdrop>
  );
}
