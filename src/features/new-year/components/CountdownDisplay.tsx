import type { CountdownUnitKey } from "@/features/new-year/config/newYear.config";
import { visibleCountdownUnits } from "@/features/new-year/hooks/useNewYearCountdown";
import type { CountdownParts } from "@/features/new-year/types";

function formatUnit(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, "0");
}

const labels: Record<CountdownUnitKey, string> = {
  days: "Дни",
  hours: "Часы",
  minutes: "Минуты",
  seconds: "Секунды",
};

export function CountdownDisplay({ parts }: { parts: CountdownParts }) {
  const units = visibleCountdownUnits(parts);
  const spoken = units.map((key) => `${parts[key]} ${labels[key]}`).join(", ");

  return (
    <div
      className="mx-auto grid w-[min(100%,34rem)] items-end justify-center justify-items-center gap-x-3"
      style={{ gridTemplateColumns: `repeat(${units.length}, minmax(4.6rem, 6.5rem))` }}
      role="timer"
      aria-label={spoken}
      data-countdown-remaining={`${parts.days}:${parts.hours}:${parts.minutes}:${parts.seconds}`}
      data-countdown-complete={parts.complete ? "true" : "false"}
    >
      {units.map((key) => (
        <div key={key} className="flex w-full flex-col items-center">
          <span
            data-countdown-digit
            className="flex h-[1em] w-full items-center justify-center font-display text-[clamp(3.1rem,8vh,5.4rem)] leading-none text-[#7D263C] tabular-nums drop-shadow-[0_1px_0_rgba(255,248,236,0.85)]"
          >
            {formatUnit(parts[key])}
          </span>
          <span className="mt-2 text-[11px] tracking-[0.16em] text-[#5C3A32] drop-shadow-[0_1px_0_rgba(255,248,236,0.9)] sm:text-xs">
            {labels[key]}
          </span>
        </div>
      ))}
    </div>
  );
}
