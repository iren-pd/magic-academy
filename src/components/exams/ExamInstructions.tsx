import type { ExamDefinition } from "@/types/game";
import { cn } from "@/lib/utils";

export function ExamInstructions({
  exam,
  dense = false,
  title = "Как проходит экзамен",
}: {
  exam: ExamDefinition;
  dense?: boolean;
  title?: string;
}) {
  return (
    <div className={cn("exam-instructions rounded-2xl border border-[#D7AD62]/70 bg-white/60 px-4 sm:px-5", dense ? "py-2.5" : "py-3.5 sm:py-4")}>
      <p className="text-[12px] tracking-[0.18em] text-[#7D263C] uppercase sm:text-[13px]">{title}</p>
      <ol className={cn(dense ? "mt-2 space-y-1.5" : "mt-3 space-y-2.5")}>
        {exam.instructions.map((step, index) => (
          <li key={step} className="grid grid-cols-[24px_minmax(0,1fr)] items-start gap-3">
            <span className={cn("font-display text-xl text-[#B52E43]", dense ? "leading-5" : "leading-6")}>{index + 1}</span>
            <span className={cn("min-w-0 text-[clamp(1rem,1.05vw,1.125rem)] text-[#3A241C]", dense ? "leading-5" : "leading-6")}>{step}</span>
          </li>
        ))}
      </ol>
      {exam.closingNote ? (
        <p className="mt-2.5 text-[clamp(1rem,1.05vw,1.125rem)] leading-6 text-[#3A241C]">{exam.closingNote}</p>
      ) : null}
    </div>
  );
}
