import { useEffect, useSyncExternalStore } from "react";
import { ExamPage } from "@/components/exams/ExamPage";
import { AcademyLayout } from "@/components/layout/AcademyLayout";
import { SceneTransition } from "@/components/layout/SceneTransition";
import { OrganizerPanel } from "@/components/organizer/OrganizerPanel";
import { Button } from "@/components/ui/button";
import { NewYearCountdownPage } from "@/features/new-year/components/NewYearCountdownPage";
import { acceptNewYearInvitation, getNewYearResetEpoch, subscribeNewYearState, useNewYearState } from "@/features/new-year/utils/newYearStorage";
import { resetAcademySession, useGameProgress } from "@/hooks/useGameProgress";
import { getGameState } from "@/lib/storage";
import { GraduationPage } from "@/pages/GraduationPage";
import { SpecialActivityPage } from "@/pages/SpecialActivityPage";
import { WelcomePage } from "@/pages/WelcomePage";
import { TooltipProvider } from "@/components/ui/tooltip";

function AcademyApp() {
  const prologue = useNewYearState();
  const resetEpoch = useSyncExternalStore(subscribeNewYearState, getNewYearResetEpoch, getNewYearResetEpoch);
  const { state, jumpToScreen } = useGameProgress();

  useEffect(() => {
    document.title = prologue.invitationAccepted ? "Академия новогоднего волшебства" : "Новогоднее волшебство";
  }, [prologue.invitationAccepted]);

  if (!prologue.invitationAccepted) {
    return (
      <NewYearCountdownPage
        key={resetEpoch}
        onBegin={() => {
          if (getGameState().screen !== "welcome") jumpToScreen("welcome");
          acceptNewYearInvitation();
        }}
      />
    );
  }

  const sceneKey = state.screen === "exam" ? `exam-${state.currentExamIndex}` : state.screen;

  return (
    <>
      <AcademyLayout>
        <SceneTransition
          sceneKey={sceneKey}
          exam={state.screen === "exam" || state.screen === "special" || state.screen === "graduation"}
          welcome={state.screen === "welcome"}
        >
          {state.screen === "welcome" ? <WelcomePage /> : null}
          {state.screen === "exam" ? <ExamPage /> : null}
          {state.screen === "special" ? <SpecialActivityPage /> : null}
          {state.screen === "graduation" ? <GraduationPage /> : null}
        </SceneTransition>
      </AcademyLayout>
      {import.meta.env.DEV ? (
        <Button
          type="button"
          variant="outline"
          className="fixed bottom-3 left-3 z-[80] h-10 border-[#D7AD62]/80 bg-[rgba(255,248,236,0.94)] text-[#6D2637] shadow-md hover:bg-[#fff8ec] hover:text-[#6D2637]"
          onClick={() => resetAcademySession()}
        >
          Сбросить пролог
        </Button>
      ) : null}
    </>
  );
}

export default function App() {
  return (
    <TooltipProvider>
      <AcademyApp />
      <OrganizerPanel />
    </TooltipProvider>
  );
}
