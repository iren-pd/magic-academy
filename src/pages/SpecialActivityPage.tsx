import { useEffect, useRef, useState, type RefObject } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ProfessorScene } from "@/components/characters/ProfessorScene";
import { ExamFloatingHeader } from "@/components/exams/ExamFloatingHeader";
import { ApprovedStamp } from "@/components/layout/ApprovedStamp";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { secretaryPortrait, specialActivity } from "@/data/specialActivity";
import { useGameProgress } from "@/hooks/useGameProgress";
import { matchesCode } from "@/lib/answerValidation";
import { animateEntrance, shakeElement } from "@/lib/motion";
import { cn } from "@/lib/utils";

const schema = z.object({
  answer: z.string().trim().min(1, "Введите регистрационный номер допуска.").max(32, "Номер слишком длинный."),
});

const speechParagraphs = specialActivity.speech.split("\n\n");

export function SpecialActivityPage() {
  const { state, completeSpecial, continueToElementsExam } = useGameProgress();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const found = state.specialCompleted;

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;
    const context = animateEntrance(element);
    return () => context.revert();
  }, []);

  function goNext() {
    if (leaving) return;
    setLeaving(true);
    continueToElementsExam();
  }

  return (
    <div ref={rootRef} className="relative h-svh max-h-svh overflow-hidden">
      <ExamFloatingHeader examId={specialActivity.id} kicker="Перед последней кафедрой" />
      <main
        id="main"
        className={cn(
          "exam-scene relative grid h-svh max-h-svh w-full content-start grid-cols-1 items-start gap-4 overflow-hidden py-4 lg:items-center lg:gap-[clamp(24px,3vw,56px)] lg:[align-content:safe_center]",
          "exam-scene-intuition lg:grid-cols-[minmax(0,1fr)_minmax(0,44vw)] lg:py-0 lg:pr-[clamp(24px,3vw,56px)]",
        )}
      >
        <div aria-hidden="true" className="hidden lg:block" />
        <ProfessorScene portrait={secretaryPortrait} />
        <section
          className={cn(
            "exam-panel flex h-auto max-h-none w-full min-w-0 flex-col overflow-visible rounded-[1.75rem] border border-[#D7AD62] bg-[rgba(255,248,236,0.96)] text-[#493B35] shadow-[0_18px_40px_rgba(73,59,53,0.14)] lg:justify-self-end",
            "exam-panel-intuition gap-3 px-6 py-5 lg:w-[44vw] lg:max-w-[44vw] lg:gap-3 lg:p-6",
          )}
        >
          <div data-enter="right" className="exam-copy shrink-0">
            <p className="text-[12px] tracking-[0.18em] text-[#7D263C] uppercase sm:text-[13px]">Объявление деканата</p>
            <h1 className="mt-2 font-display text-[clamp(2rem,2.5vw,2.5rem)] leading-[0.98] text-[#7D263C]">
              {specialActivity.title}
            </h1>
            <p className="mt-2 text-[clamp(0.94rem,1.05vw,1.06rem)] leading-snug text-[#31745A]">
              {secretaryPortrait.name}, {secretaryPortrait.title}
            </p>
            <blockquote className="mt-2 font-display text-[clamp(1.06rem,1.25vw,1.2rem)] leading-relaxed text-[#3A241C]">
              {speechParagraphs.map((paragraph, index) => (
                <p key={paragraph} className={index === 0 ? undefined : "mt-2"}>
                  {index === 0 ? "«" : null}
                  {paragraph}
                  {index === speechParagraphs.length - 1 ? "»" : null}
                </p>
              ))}
            </blockquote>
          </div>
          <div data-enter="fade" className="min-h-0 shrink-0">
            <div className="exam-instructions rounded-2xl border border-[#D7AD62]/70 bg-white/60 px-4 py-3.5 sm:px-5 sm:py-4">
              <p className="text-[12px] tracking-[0.18em] text-[#7D263C] uppercase sm:text-[13px]">Задание деканата</p>
              <ol className="mt-3 space-y-2.5">
                {specialActivity.steps.map((step, index) => (
                  <li key={step} className="grid grid-cols-[24px_minmax(0,1fr)] items-start gap-3">
                    <span className="font-display text-xl leading-6 text-[#B52E43]">{index + 1}</span>
                    <span className="min-w-0 text-[clamp(1rem,1.05vw,1.125rem)] leading-6 text-[#3A241C]">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div data-enter="up" className="exam-submit flex shrink-0 border-t border-[#D7AD62]/55 pt-3 sm:justify-end">
            {found ? (
              <Button
                type="button"
                variant="gold"
                size="academy"
                className="w-full sm:w-auto"
                disabled={leaving}
                onClick={goNext}
              >
                На последнюю кафедру
              </Button>
            ) : (
              <Button
                type="button"
                variant="gold"
                size="academy"
                className="w-full sm:w-auto"
                onClick={() => setOpen(true)}
              >
                Проверить подлинность
              </Button>
            )}
          </div>
        </section>
      </main>
      <PermitDialog open={open} found={found} onOpenChange={setOpen} onAccept={completeSpecial} onNext={goNext} pending={leaving} />
    </div>
  );
}

function PermitDialog({
  open,
  found,
  pending,
  onOpenChange,
  onAccept,
  onNext,
}: {
  open: boolean;
  found: boolean;
  pending: boolean;
  onOpenChange: (open: boolean) => void;
  onAccept: () => void;
  onNext: () => void;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [failure, setFailure] = useState<PermitFailure>(null);
  const [attempt, setAttempt] = useState(0);
  const lock = useRef(false);
  const title = found ? "Допуск действителен" : failure?.kind === "invalid" ? "Допуск недействителен" : "Проверка подлинности допуска";

  useEffect(() => {
    if (open) return;
    setFailure(null);
    lock.current = false;
    setAttempt((value) => value + 1);
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-popover text-ink sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="pr-8 font-display text-3xl text-ink">{title}</DialogTitle>
          {found || failure?.kind === "invalid" ? null : (
            <DialogDescription className="text-ink/70">
              Введите регистрационный номер найденного документа
            </DialogDescription>
          )}
        </DialogHeader>
        {found ? (
          <div className="flex flex-col items-center gap-4 py-2 text-center">
            <ApprovedStamp />
            <DialogDescription className="text-center font-display text-lg leading-snug text-ink">
              «{specialActivity.successMessage}»
            </DialogDescription>
            <Button type="button" variant="gold" size="academy" onClick={onNext} disabled={pending}>
              На последнюю кафедру
            </Button>
          </div>
        ) : (
          <>
            {failure?.kind === "invalid" ? (
              <DialogDescription className="font-display text-lg leading-snug text-ink">«{failure.message}»</DialogDescription>
            ) : null}
            <PermitForm
              key={attempt}
              formRef={formRef}
              message={failure?.kind === "unknown" ? specialActivity.unknownMessage : null}
              lock={lock}
              onInvalid={(message) => {
                setFailure({ kind: "invalid", message });
                shakeElement(formRef.current);
              }}
              onUnknown={() => {
                setFailure({ kind: "unknown" });
                shakeElement(formRef.current);
              }}
              onAccept={() => {
                if (lock.current) return;
                lock.current = true;
                setFailure(null);
                onAccept();
              }}
            />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

type PermitFailure = { kind: "invalid"; message: string } | { kind: "unknown" } | null;

function PermitForm({
  formRef,
  message,
  lock,
  onInvalid,
  onUnknown,
  onAccept,
}: {
  formRef: RefObject<HTMLFormElement | null>;
  message: string | null;
  lock: RefObject<boolean>;
  onInvalid: (message: string) => void;
  onUnknown: () => void;
  onAccept: () => void;
}) {
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { answer: "" },
  });

  return (
    <form
      ref={formRef}
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (lock.current) return;
        void form.handleSubmit((values) => {
          const permit = specialActivity.permits.find((item) => matchesCode(values.answer, item.code));
          if (!permit) {
            onUnknown();
            return;
          }
          if (!permit.valid) {
            onInvalid(permit.message);
            return;
          }
          onAccept();
        })(event);
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="permit-code">Регистрационный номер допуска</Label>
        <Input
          id="permit-code"
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder="Введите номер документа"
          className="h-11 border-[#D7AD62] bg-white text-base outline-1 outline-[#D7AD62] outline-solid"
          aria-invalid={Boolean(form.formState.errors.answer) || undefined}
          {...form.register("answer")}
        />
        {form.formState.errors.answer?.message ? (
          <p role="alert" className="text-sm text-burgundy">
            {form.formState.errors.answer.message}
          </p>
        ) : null}
      </div>
      {message ? (
        <p role="alert" className="text-sm leading-relaxed text-burgundy">
          {message}
        </p>
      ) : null}
      <Button type="submit" variant="gold" size="academy" className="w-full">
        Проверить
      </Button>
    </form>
  );
}
