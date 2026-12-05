import { envelopeLayout, newYearAssets } from "@/features/new-year/config/newYear.config";

export function AnimatedEnvelope({
  envelopeRef,
  closedRef,
  flapRef,
  glowRef,
  particlesRef,
  pocketRef,
  paperRef,
  interactive,
  onOpen,
}: {
  envelopeRef: (node: HTMLDivElement | null) => void;
  closedRef: (node: HTMLImageElement | null) => void;
  flapRef: (node: HTMLImageElement | null) => void;
  glowRef: (node: HTMLDivElement | null) => void;
  particlesRef: (node: HTMLDivElement | null) => void;
  pocketRef: (node: HTMLDivElement | null) => void;
  paperRef: (node: HTMLImageElement | null) => void;
  interactive: boolean;
  onOpen: () => void;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
      <div
        ref={envelopeRef}
        className={interactive ? "pointer-events-auto relative cursor-pointer" : "relative opacity-0"}
        role={interactive ? "button" : undefined}
        tabIndex={interactive ? 0 : undefined}
        aria-label={interactive ? "Открыть письмо" : undefined}
        onClick={() => {
          if (interactive) onOpen();
        }}
        onKeyDown={(event) => {
          if (!interactive) return;
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          onOpen();
        }}
        style={{
          width: envelopeLayout.stageWidth,
          aspectRatio: envelopeLayout.aspectRatio,
          perspective: "900px",
          transformStyle: "preserve-3d",
        }}
      >
        <div data-envelope-assembly className="absolute inset-0 opacity-0">
          <img
            src={newYearAssets.envelopeBack}
            alt=""
            className="absolute inset-0 h-full w-full object-contain"
            draggable={false}
          />
          <div
            className="absolute"
            style={{
              width: envelopeLayout.flap.width,
              left: envelopeLayout.flap.left,
              top: envelopeLayout.flap.top,
              transform: `rotate(${envelopeLayout.flap.alignRotate}deg)`,
              transformOrigin: envelopeLayout.flap.alignOrigin,
              transformStyle: "preserve-3d",
            }}
          >
            <img
              ref={flapRef}
              src={newYearAssets.envelopeFlap}
              alt=""
              className="block h-auto w-full max-w-none"
              style={{ transformOrigin: envelopeLayout.flap.hingeOrigin }}
              draggable={false}
            />
          </div>
          <div
            ref={pocketRef}
            className="absolute z-[2] overflow-hidden"
            style={{
              width: envelopeLayout.pocket.width,
              left: envelopeLayout.pocket.left,
              top: envelopeLayout.pocket.top,
              height: envelopeLayout.pocket.height,
            }}
          >
            <img
              ref={paperRef}
              src={newYearAssets.paper}
              alt=""
              className="absolute h-auto max-w-none"
              style={{ width: envelopeLayout.paper.width, left: envelopeLayout.paper.left, top: envelopeLayout.paper.startTop }}
              draggable={false}
            />
          </div>
          <img
            src={newYearAssets.envelopeFront}
            alt=""
            className="pointer-events-none absolute inset-0 z-[3] h-full w-full object-contain"
            draggable={false}
          />
        </div>
        <img
          ref={closedRef}
          src={newYearAssets.envelope}
          alt=""
          className="absolute inset-0 z-[4] h-full w-full object-contain"
          draggable={false}
        />
        <div
          ref={glowRef}
          className="absolute z-[5] rounded-full opacity-0"
          style={{
            width: envelopeLayout.glow.width,
            left: envelopeLayout.glow.left,
            top: envelopeLayout.glow.top,
            aspectRatio: "1",
            background: "radial-gradient(circle, rgba(243,226,184,0.95), rgba(215,173,98,0.15) 58%, transparent 72%)",
            filter: "blur(2px)",
          }}
        />
        <div ref={particlesRef} className="absolute inset-0 z-[6] opacity-0">
          {["18%", "42%", "58%", "74%"].map((left, index) => (
            <span
              key={left}
              className="absolute rounded-full bg-[#F3E2B8]"
              style={{
                left,
                top: `${34 + index * 6}%`,
                width: 4 + (index % 2),
                height: 4 + (index % 2),
                boxShadow: "0 0 12px rgba(243,226,184,0.95)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
