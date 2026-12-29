import { useEffect, useRef, useState } from "react";
import { ProfessorScene } from "@/components/characters/ProfessorScene";
import { AbsurdWordsGenerator, useCongratulationSlots } from "@/components/exams/AbsurdWordsGenerator";
import { useAlchemySlots } from "@/hooks/useAlchemySlots";
import { AlchemyRecipeGenerator } from "@/components/exams/AlchemyRecipeGenerator";
import { ExamInstructions } from "@/components/exams/ExamInstructions";
import { ExamSubmissionDialog } from "@/components/exams/ExamSubmissionDialog";
import { ExamTimer } from "@/components/exams/ExamTimer";
import { ExamFloatingHeader } from "@/components/exams/ExamFloatingHeader";
import { getCharacter } from "@/data/characters";
import { exams, getExam } from "@/data/exams";
import { useGameProgress } from "@/hooks/useGameProgress";
import { formatExamCounter } from "@/lib/format";
import { animateEntrance } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function nextLabel(examNumber: number, examId: string): string {
  if (examId === "artifacts") return "На следующую кафедру";
  if (examNumber < 7) return "Следующая кафедра";
  if (examNumber === 7) return "К поиску допуска";
  return "К директору Академии";
}

export function ExamPage() {
  const { state, advanceAfterExam } = useGameProgress();
  const exam = getExam(state.currentExamIndex);
  if (!exam) return null;
  return <ExamExperience key={exam.id} examId={exam.id} onAdvance={() => advanceAfterExam(exam.number - 1)} />;
}

function ExamExperience({ examId, onAdvance }: { examId: string; onAdvance: () => void }) {
  const { state } = useGameProgress();
  const exam = exams.find((item) => item.id === examId);
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const alchemySlots = useAlchemySlots();
  const congratulationSlots = useCongratulationSlots();

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;
    const context = animateEntrance(element);
    return () => context.revert();
  }, [examId]);

  if (!exam) return null;
  const professor = getCharacter(exam.professorId);
  const passed = state.completedExamIds.includes(exam.id);
  const timed = exam.validation.type === "TIMED_COMPLETION" ? exam.validation : null;
  const alchemyReady = exam.id !== "alchemy" || alchemySlots.every((id) => id !== null);
  const wordsReady = exam.id !== "literature" || congratulationSlots.every((slot) => slot !== null);
  const manualStart = timed?.manualStart;
  const started = state.examStartedAt[exam.id] != null;
  const canSubmit = alchemyReady && wordsReady;
  const wideScene = exam.id === "intuition" || exam.id === "elements" || exam.id === "artifacts";
  const compact = exam.id === "alchemy" || exam.id === "elements" || exam.id === "artifacts";
  const speech = professor.speech.split("\n\n");
  const greetingTitle = exam.id === "artifacts" ? speech[0] : null;
  const speechBody = greetingTitle ? speech.slice(1) : speech;

  return (
    <div ref={rootRef} className="relative min-h-svh">
      <ExamFloatingHeader examId={exam.id} kicker={formatExamCounter(exam.number, exams.length)} />
      <main
        id="main"
        className={cn(
          "exam-scene relative grid min-h-svh w-full content-start grid-cols-1 items-start gap-4 overflow-clip py-6 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-center lg:gap-[clamp(24px,3vw,56px)] lg:py-8 lg:[align-content:safe_center]",
          exam.id === "alchemy" && "exam-scene-alchemy",
          wideScene &&
            "exam-scene-intuition h-svh max-h-svh overflow-hidden py-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,44vw)] lg:py-0 lg:pr-[clamp(24px,3vw,56px)]",
        )}
      >
        <div aria-hidden="true" className="hidden lg:block" />
        <ProfessorScene professorId={exam.professorId} />
        <section
          className={cn(
            "exam-panel flex h-auto max-h-none w-full min-w-0 flex-col overflow-visible rounded-[1.75rem] border border-[#D7AD62] bg-[rgba(255,248,236,0.96)] text-[#493B35] shadow-[0_18px_40px_rgba(73,59,53,0.14)] lg:w-[min(100%,720px)] lg:justify-self-end",
            exam.id === "alchemy"
              ? "exam-panel-alchemy"
              : exam.id === "literature"
                ? "exam-panel-literature"
                :             exam.id === "elements" || exam.id === "artifacts"
                  ? "exam-panel-intuition gap-2 px-5 py-3 lg:w-[44vw] lg:max-w-[44vw] lg:gap-2 lg:px-5 lg:py-3"
                  : exam.id === "intuition"
                    ? "exam-panel-intuition gap-3 px-6 py-5 lg:w-[44vw] lg:max-w-[44vw] lg:gap-3 lg:p-6"
                    : "gap-3 px-6 py-6 lg:gap-4 lg:p-7",
          )}
        >
          <div data-enter="right" className="exam-copy shrink-0">
            <h1 className="font-display text-[clamp(2rem,2.5vw,2.5rem)] leading-[0.98] text-[#7D263C]">{exam.department}</h1>
            <p className={cn("text-[clamp(0.94rem,1.05vw,1.06rem)] leading-snug text-[#31745A]", compact ? "mt-1" : "mt-2")}>
              {professor.name}, {professor.title}
            </p>
            {greetingTitle ? (
              <p className="mt-1.5 font-display text-[clamp(1.15rem,1.35vw,1.35rem)] leading-tight text-[#7D263C]">{greetingTitle}</p>
            ) : null}
            <blockquote className={cn("font-display text-[clamp(1.06rem,1.25vw,1.2rem)] text-[#3A241C]", compact ? "mt-1.5 leading-snug" : "mt-2 leading-relaxed")}>
              {speechBody.length > 1
                ? speechBody.map((paragraph, index) => (
                    <p key={paragraph} className={index === 0 ? undefined : compact ? "mt-1.5" : "mt-2"}>
                      {index === 0 ? "«" : null}
                      {paragraph}
                      {index === speechBody.length - 1 ? "»" : null}
                    </p>
                  ))
                : `«${speechBody[0] ?? professor.speech}»`}
            </blockquote>
          </div>
          <div data-enter="fade" className="min-h-0 shrink-0">
            <ExamInstructions
              exam={exam}
              dense={compact}
              title={exam.id === "artifacts" || exam.id === "intuition" ? "Практическое задание" : undefined}
            />
          </div>
          {timed && !manualStart ? (
            <div data-enter="fade" className="shrink-0">
              <ExamTimer
                examId={exam.id}
                durationMs={timed.durationMs}
                enabled={!passed}
              />
            </div>
          ) : null}
          {exam.id === "alchemy" ? (
            <div data-enter="fade" className="shrink-0">
              <AlchemyRecipeGenerator slots={alchemySlots} />
            </div>
          ) : null}
          {exam.id === "literature" ? (
            <div data-enter="fade" className="min-h-0 shrink-0">
              <AbsurdWordsGenerator />
            </div>
          ) : null}
          {exam.safetyNote ? (
            exam.id === "elements" ? (
              <blockquote data-enter="fade" className="shrink-0 rounded-2xl border border-[#D7AD62]/70 bg-white/60 px-4 py-2.5">
                {exam.safetyNote.split("\n\n").map((part, index) => (
                  <p
                    key={part}
                    className={
                      index === 0
                        ? "font-display text-[clamp(0.98rem,1.05vw,1.08rem)] leading-snug text-[#3A241C]"
                        : "mt-2 text-sm leading-snug text-[#7D263C]"
                    }
                  >
                    {index === 0 ? `«${part}»` : part}
                  </p>
                ))}
              </blockquote>
            ) : (
              <p data-enter="fade" className="shrink-0 rounded-2xl border border-[#B52E43]/25 bg-white/70 px-4 py-3 text-sm leading-relaxed text-[#7D263C]">
                {exam.safetyNote}
              </p>
            )
          ) : null}
          <div data-enter="up" className={cn("exam-submit flex shrink-0 flex-col border-t border-[#D7AD62]/55 sm:flex-row sm:items-center sm:justify-between", compact ? "gap-2 pt-2" : "gap-3 pt-3")}>
            <p className="min-w-0 text-[15px] leading-snug text-[#493B35]">
              {passed
                ? "Зачёт уже в ведомости."
                : exam.id === "alchemy" && !alchemyReady
                  ? "Сначала призовите все три рецепта."
                  : exam.id === "literature" && !wordsReady
                    ? "Сначала получите слова каждому студенту."
                    : manualStart
                      ? started ? "Откройте таймер, чтобы проверить время или подтвердить сдачу." : "Запустите таймер, когда все трое будут готовы."
                      : "Когда задание выполнено, сдайте экзамен."}
            </p>
            {passed ? (
              <Button
                type="button"
                variant="gold"
                size="academy"
                className="w-full sm:w-auto"
                disabled={leaving}
                onClick={() => {
                  if (leaving) return;
                  setLeaving(true);
                  onAdvance();
                }}
              >
                {nextLabel(exam.number, exam.id)}
              </Button>
            ) : (
              <Button
                type="button"
                variant="gold"
                size="academy"
                className="w-full sm:w-auto"
                disabled={!canSubmit}
                onClick={() => setOpen(true)}
              >
                {exam.id === "alchemy" ? "Представить зелья" : manualStart ? (started ? "Открыть таймер" : "Начать сдачу") : "Сдать экзамен"}
              </Button>
            )}
          </div>
        </section>
      </main>
      <ExamSubmissionDialog exam={exam} open={open} onOpenChange={setOpen} />
    </div>
  );
}
