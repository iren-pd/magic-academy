import { newYearParticles } from "@/features/new-year/config/newYear.config";
import { prefersReducedMotion } from "@/lib/motion";

export function MagicParticles({ sparksRef }: { sparksRef: (node: HTMLDivElement | null) => void }) {
  const reduced = prefersReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {newYearParticles.snowflakes.map((flake) => (
        <span
          key={`${flake.left}-${flake.delay}`}
          className={reduced ? "absolute rounded-full bg-[#C6A15A]" : "academy-snowflake absolute rounded-full bg-[#C6A15A]"}
          style={{
            left: flake.left,
            top: reduced ? "18%" : "-8%",
            width: flake.size,
            height: flake.size,
            opacity: 0.8,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        />
      ))}
      <div ref={sparksRef} className="absolute inset-0 opacity-0">
        {newYearParticles.sparks.map((spark) => (
          <span
            key={`${spark.left}-${spark.top}`}
            className="absolute rounded-full bg-[#F3E2B8]"
            style={{
              left: spark.left,
              top: spark.top,
              width: spark.size,
              height: spark.size,
              boxShadow: "0 0 10px rgba(243,226,184,0.95)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
