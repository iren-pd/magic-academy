import { useEffect, useRef } from "react";
import { Progress } from "@/components/ui/progress";
import { useExamTimer } from "@/hooks/useExamTimer";
import { useGameProgress } from "@/hooks/useGameProgress";
import { formatCountdown } from "@/lib/format";

function ringBell(audio: AudioContext) {
  for (const delay of [0, 0.4, 0.8]) {
    const at = audio.currentTime + delay;
    const tone = audio.createOscillator();
    const gain = audio.createGain();
    tone.frequency.value = 880;
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(0.35, at + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, at + 0.75);
    tone.connect(gain).connect(audio.destination);
    tone.start(at);
    tone.stop(at + 0.8);
  }
}

// Keep the clock and alarm mounted when the dialog is dismissed.
export function useManualExamTimer(examId: string, enabled: boolean, durationMs: number) {
  const { state, ensureExamStarted } = useGameProgress();
  const startedAt = state.examStartedAt[examId];
  const started = startedAt != null;
  const timer = useExamTimer(examId, durationMs, enabled, true);
  const audio = useRef<AudioContext | null>(null);
  const ready = timer.ready || state.timerBypass;

  function start() {
    if (window.AudioContext) {
      audio.current ??= new AudioContext();
      void audio.current.resume().catch(() => {});
    }
    ensureExamStarted(examId);
  }

  useEffect(() => {
    if (!enabled || !started || state.timerBypass) return;
    const remaining = startedAt + durationMs - Date.now();
    if (remaining <= 0) return;
    const alarm = window.setTimeout(() => {
      if (window.AudioContext) ringBell(audio.current ??= new AudioContext());
    }, remaining);
    return () => window.clearTimeout(alarm);
  }, [enabled, started, startedAt, durationMs, state.timerBypass]);

  useEffect(() => () => {
    void audio.current?.close();
    audio.current = null;
  }, []);

  const messages = examId === "wrapping"
    ? {
        before: "Все выбрали подарки?",
        running: "Если все трое уже справились, можно закончить раньше.",
        done: "Время вышло! Покажите, что у вас получилось!",
      }
    : {
        before: "Все трое за ширмами?",
        running: "Время идёт! Не подглядывайте.",
        done: "Время вышло! Покажите портреты одновременно. Носы не поправлять!",
      };

  const display = (
    <>
      <p role="timer" className="font-display text-8xl tabular-nums text-burgundy">
        {formatCountdown(ready ? 0 : timer.remainingMs)}
      </p>
      <Progress value={ready ? 100 : timer.progress * 100} className="h-2 bg-burgundy/10" />
      <p role="status" className="text-lg text-ink">
        {ready ? messages.done : started ? messages.running : messages.before}
      </p>
    </>
  );
  return { display, started, ready, start };
}
