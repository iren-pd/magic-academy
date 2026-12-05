import { useEffect, useState } from "react";
import type { CountdownUnitKey } from "@/features/new-year/config/newYear.config";
import type { CountdownParts } from "@/features/new-year/types";

export function remainingUntil(targetMs: number, now = Date.now()): CountdownParts {
  const totalMs = Math.max(0, targetMs - now);
  const totalSeconds = Math.floor(totalMs / 1000);
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    totalMs,
    complete: totalMs === 0,
  };
}

function sameParts(left: CountdownParts, right: CountdownParts): boolean {
  return (
    left.days === right.days &&
    left.hours === right.hours &&
    left.minutes === right.minutes &&
    left.seconds === right.seconds &&
    left.complete === right.complete
  );
}

export function visibleCountdownUnits(parts: CountdownParts): CountdownUnitKey[] {
  if (parts.days > 0) return ["days", "hours", "minutes", "seconds"];
  if (parts.hours > 0) return ["hours", "minutes", "seconds"];
  return ["minutes", "seconds"];
}

export function useNewYearCountdown(targetMs: number, active: boolean): CountdownParts {
  const [parts, setParts] = useState(() => remainingUntil(targetMs));
  const [trackedTarget, setTrackedTarget] = useState(targetMs);

  if (trackedTarget !== targetMs) {
    setTrackedTarget(targetMs);
    setParts(remainingUntil(targetMs));
  }

  useEffect(() => {
    if (!active) return;

    let intervalId = 0;
    let timeoutId = 0;
    let disposed = false;

    const clearTimers = () => {
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
      intervalId = 0;
      timeoutId = 0;
    };

    const publish = () => {
      const next = remainingUntil(targetMs);
      if (!disposed) setParts((current) => (sameParts(current, next) ? current : next));
      return next;
    };

    const startInterval = () => {
      window.clearInterval(intervalId);
      intervalId = window.setInterval(() => {
        const next = publish();
        if (next.complete) clearTimers();
      }, 1000);
    };

    const arm = () => {
      clearTimers();
      const next = publish();
      if (next.complete || disposed) return;
      const delay = Math.max(0, Math.min(1000 - (Date.now() % 1000), next.totalMs));
      timeoutId = window.setTimeout(() => {
        const updated = publish();
        if (updated.complete || disposed) return;
        startInterval();
      }, delay);
    };

    arm();

    const onWake = () => {
      if (document.visibilityState === "visible") arm();
    };

    document.addEventListener("visibilitychange", onWake);
    window.addEventListener("focus", onWake);

    return () => {
      disposed = true;
      clearTimers();
      document.removeEventListener("visibilitychange", onWake);
      window.removeEventListener("focus", onWake);
    };
  }, [active, targetMs]);

  return parts;
}
