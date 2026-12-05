import { newYearAssets } from "@/features/new-year/config/newYear.config";

export function NewYearBackground({
  waitingRef,
  castleRef,
  castle,
}: {
  waitingRef: (node: HTMLDivElement | null) => void;
  castleRef: (node: HTMLDivElement | null) => void;
  castle: boolean;
}) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div
        ref={waitingRef}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url("${newYearAssets.waitingBackground}")` }}
      />
      <div
        ref={castleRef}
        className={
          castle
            ? "absolute inset-0 bg-cover bg-center bg-no-repeat"
            : "absolute inset-0 bg-cover bg-center bg-no-repeat opacity-0"
        }
        style={{ backgroundImage: `url("${newYearAssets.castleBackground}")` }}
      />
    </div>
  );
}
