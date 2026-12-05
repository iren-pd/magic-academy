import { Button } from "@/components/ui/button";

export function NewYearDevControls({
  onFinish,
  onTenSeconds,
  onReplay,
  onShowLetter,
  onReset,
}: {
  onFinish: () => void;
  onTenSeconds: () => void;
  onReplay: () => void;
  onShowLetter: () => void;
  onReset: () => void;
}) {
  if (!import.meta.env.DEV) return null;

  return (
    <div className="fixed top-3 right-3 z-[70] flex max-w-[16rem] flex-wrap justify-end gap-1.5">
      <DevButton onClick={onFinish}>Завершить таймер</DevButton>
      <DevButton onClick={onTenSeconds}>Запустить отсчёт 10 секунд</DevButton>
      <DevButton onClick={onReplay}>Повторить анимацию</DevButton>
      <DevButton onClick={onShowLetter}>Показать письмо</DevButton>
      <DevButton onClick={onReset}>Сбросить пролог</DevButton>
    </div>
  );
}

function DevButton({ children, onClick }: { children: string; onClick: () => void }) {
  return (
    <Button
      type="button"
      variant="outline"
      className="h-8 border-[#D7AD62]/80 bg-[rgba(255,248,236,0.94)] px-2.5 text-xs text-[#6D2637] hover:bg-[#fff8ec] hover:text-[#6D2637]"
      onClick={onClick}
    >
      {children}
    </Button>
  );
}
