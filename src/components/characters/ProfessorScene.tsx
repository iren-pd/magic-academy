import { useState, type CSSProperties } from "react";
import { ProfessorStandIn } from "@/components/characters/ProfessorStandIn";
import { resolveAsset } from "@/data/assets";
import { getCharacter } from "@/data/characters";
import { publicAsset } from "@/lib/publicAsset";
import { cn } from "@/lib/utils";
import type { ProfessorId } from "@/types/game";

export type ScenePortrait = {
  name: string;
  title: string;
  src: string;
  width: number;
  height: number;
};

const webpFile: Record<ProfessorId, string> = {
  "professor-accuracy": "professor-accuracy.webp",
  "professor-wrapping": "professor-wrapping.webp",
  "professor-alchemy": "professor-alchemy.webp",
  "professor-literature": "professor-literature.webp",
  "professor-artifacts": "professor-artifacts.webp",
  "professor-physiognomy": "professor-physiognomy.webp",
  "professor-intuition": "professor-intuition.webp",
  "professor-elements": "professor-elements.webp",
};

function professorSource(professorId: ProfessorId): string | null {
  if (professorId === "professor-accuracy") return publicAsset("assets/characters/professor-accuracy.png");
  if (professorId === "professor-wrapping") return publicAsset("assets/characters/professor-wrapping.png");
  if (professorId === "professor-alchemy") return publicAsset("assets/characters/professor-alchemy.png");
  if (professorId === "professor-literature") return publicAsset("assets/characters/professor-eloquence.png");
  if (professorId === "professor-artifacts") return publicAsset("assets/characters/professor-artifacts.png");
  if (professorId === "professor-physiognomy") return publicAsset("assets/characters/professor-physiognomy.png");
  if (professorId === "professor-intuition") return publicAsset("assets/characters/professor-experimental-intuition.png");
  if (professorId === "professor-elements") return publicAsset("assets/characters/professor-fire.png");
  return resolveAsset(webpFile[professorId]);
}

export function ProfessorScene(props: { professorId: ProfessorId } | { portrait: ScenePortrait }) {
  const portrait = "portrait" in props ? props.portrait : null;
  const professorId = "professorId" in props ? props.professorId : null;
  const character = professorId ? getCharacter(professorId) : null;
  const src = portrait ? publicAsset(portrait.src) : professorId ? professorSource(professorId) : null;
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;
  const name = portrait?.name ?? character?.name ?? "";
  const title = portrait?.title ?? character?.title ?? "";
  const intuition = professorId === "professor-intuition";
  const elements = professorId === "professor-elements";
  const artifacts = professorId === "professor-artifacts";
  const pinned = professorId === "professor-literature" || professorId === "professor-physiognomy";

  return (
    <figure
      data-enter="left"
      style={portrait ? ({ "--portrait-ratio": portrait.width / portrait.height } as CSSProperties) : undefined}
      className={cn(
        "pointer-events-none relative z-10 mx-auto w-full min-w-0 max-w-full lg:absolute lg:left-0 lg:mx-0 lg:h-auto",
        portrait
          ? "lg:bottom-0 lg:w-[min(34vw,calc(100svh*var(--portrait-ratio)))] lg:[aspect-ratio:var(--portrait-ratio)]"
          : intuition
            ? "lg:bottom-0 lg:w-[min(34vw,calc(100svh*1184/1328))] lg:[aspect-ratio:1184/1328]"
            : elements
              ? "lg:bottom-0 lg:w-[min(34vw,calc(100svh*1199/1312))] lg:[aspect-ratio:1199/1312]"
              : artifacts
                ? "lg:bottom-0 lg:w-[min(34vw,calc(100svh*1313/1198))] lg:[aspect-ratio:1313/1198]"
                : "lg:w-[calc((100%-clamp(24px,3vw,56px))*0.42)]",
        pinned ? "lg:bottom-0" : portrait || intuition || elements || artifacts ? null : "lg:bottom-[-1.5vh]",
        showImage && !intuition && !elements && !artifacts && !portrait ? "lg:[aspect-ratio:1312/1199]" : null,
        showImage ? null : "lg:[aspect-ratio:3/4]",
      )}
    >
      {showImage ? (
        <img
          src={src ?? undefined}
          alt={`${name}, ${title}`}
          className="block h-auto max-h-[40vh] w-auto max-w-full object-contain object-left-bottom lg:h-full lg:max-h-none lg:w-full"
          onError={() => setFailed(true)}
        />
      ) : character ? (
        <div className="h-[min(40vh,320px)] w-[min(72vw,280px)] lg:h-full lg:w-full">
          <ProfessorStandIn character={character} />
        </div>
      ) : null}
      <figcaption
        className={cn(
          "absolute bottom-2 left-2 z-10 max-w-[16.5rem] rounded-2xl border border-[#D7AD62] bg-[rgba(255,248,236,0.96)] px-3 py-1.5 shadow-[0_8px_20px_rgba(73,59,53,0.12)] lg:left-3",
          professorId === "professor-alchemy"
            ? "lg:bottom-[22%] lg:max-w-[13rem]"
            : professorId === "professor-literature"
              ? "lg:bottom-[18%] lg:max-w-[12.5rem]"
              : "lg:bottom-[3vh]",
        )}
      >
        <p className="font-display text-sm leading-none text-[#6D2637]">{name}</p>
        <p className="mt-1 text-[11px] leading-tight text-[#493B35]">{title}</p>
      </figcaption>
    </figure>
  );
}
