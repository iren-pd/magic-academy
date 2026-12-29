import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Check, FlaskConical } from "lucide-react";
import { alchemyStudentLabels, findAlchemyRecipe } from "@/data/alchemyRecipes";
import { assignAlchemyRecipe, type AlchemySlots } from "@/lib/alchemyAssignments";
import { prefersReducedMotion } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";

const sparkColors = ["#D7AD62", "#31745A", "#B52E43"];

function RecipeCard({
  label,
  savedId,
  onSummon,
}: {
  label: string;
  savedId: string | null;
  onSummon: () => string | null;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const flaskRef = useRef<HTMLDivElement>(null);
  const swirlRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLSpanElement>(null);
  const detailsRef = useRef<HTMLUListElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [busy, setBusy] = useState(false);
  const recipe = findAlchemyRecipe(savedId);
  const revealed = Boolean(recipe) && !busy;

  function summon() {
    if (busy || savedId) return;
    if (onSummon() && !prefersReducedMotion()) setBusy(true);
  }

  function playReveal() {
    const card = cardRef.current;
    const flask = flaskRef.current;
    const swirl = swirlRef.current;
    const pulse = pulseRef.current;
    const details = detailsRef.current;
    if (!card || !flask || !swirl || !pulse || !details) {
      setBusy(false);
      return;
    }

    const sparks = swirl.querySelectorAll<HTMLElement>("[data-spark]");
    const lines = details.querySelectorAll<HTMLElement>("[data-line]");
    timelineRef.current?.kill();
    const timeline = gsap.timeline({
      onComplete: () => {
        if (card) gsap.set(card, { clearProps: "transform" });
        setBusy(false);
      },
    });
    timelineRef.current = timeline;

    timeline
      .set(lines, { autoAlpha: 0, y: 10, scale: 0.94 })
      .to(card, { y: -6, boxShadow: "0 0 28px rgba(215,173,98,0.55)", duration: 0.3, ease: "power2.out" }, 0)
      .to(flask, { rotation: 16, duration: 0.45, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0.3)
      .to(swirl, { rotation: 210, duration: 0.9, ease: "power1.inOut" }, 0.3)
      .fromTo(sparks, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.35, stagger: 0.05 }, 0.3)
      .to(sparks, { autoAlpha: 0, duration: 0.3 }, 1)
      .fromTo(pulse, { autoAlpha: 0.7, scale: 0.4 }, { autoAlpha: 0, scale: 1.8, duration: 0.7, ease: "power2.out" }, 0.45)
      .to(lines, { autoAlpha: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.08, ease: "power2.out" }, 1.15)
      .to(card, { y: 0, boxShadow: "0 8px 20px rgba(73,59,53,0.08)", duration: 0.28, ease: "power2.inOut" }, 1.65);
  }

  useEffect(() => {
    if (!busy) return;
    const frame = window.requestAnimationFrame(playReveal);
    return () => {
      window.cancelAnimationFrame(frame);
      timelineRef.current?.kill();
    };
  }, [busy]);

  return (
    <Card
      ref={cardRef}
      size="sm"
      data-alchemy-card
      className="alchemy-card relative min-w-0 gap-0 overflow-visible border border-[#D7AD62] bg-[rgba(255,248,236,0.96)] py-0 text-[#493B35] shadow-[0_8px_20px_rgba(73,59,53,0.08)] ring-[#D7AD62]/80"
    >
      <CardContent className="grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)_auto] gap-1 px-2.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <div ref={flaskRef} className="relative grid size-5 shrink-0 place-items-center text-[#31745A]">
            <span ref={pulseRef} className="pointer-events-none absolute size-6 rounded-full border border-[#D7AD62] opacity-0" />
            <div ref={swirlRef} className="pointer-events-none absolute top-1/2 left-1/2 size-0">
              {sparkColors.concat(sparkColors).map((color, index) => {
                const angle = (index / 6) * Math.PI * 2;
                return (
                  <span
                    key={`${color}-${index}`}
                    data-spark
                    className="pointer-events-none absolute size-1.5 rounded-full opacity-0"
                    style={{
                      backgroundColor: color,
                      left: `${Math.cos(angle) * 12}px`,
                      top: `${Math.sin(angle) * 12}px`,
                    }}
                  />
                );
              })}
            </div>
            <FlaskConical className="relative size-4" aria-hidden="true" />
          </div>
          <CardTitle className="font-display text-[15px] leading-[1.3] text-[#7D263C]">{label}</CardTitle>
        </div>
        {recipe ? (
          <ul
            ref={detailsRef}
            aria-hidden={busy}
            className="alchemy-details self-center space-y-2 text-[14px] leading-[1.3] text-[#3A241C]"
          >
            {recipe.ingredients.map((line) => (
              <li key={line} data-line style={{ opacity: revealed ? 1 : 0 }}>{line}</li>
            ))}
          </ul>
        ) : (
          <p className="font-display text-[17px] leading-[1.3] text-[#7D263C]">Рецепт ещё не призван</p>
        )}
        <div className="flex h-8 items-center justify-center">
          {revealed ? (
            <span className="inline-flex items-center gap-1 text-[12px] leading-none text-[#31745A]">
              <Check className="size-3.5" aria-hidden="true" />
              <span className="sr-only">Рецепт получен</span>
            </span>
          ) : (
            <Button
              type="button"
              variant="gold"
              size="sm"
              className="h-8 w-full px-2 text-sm"
              disabled={busy}
              onClick={summon}
            >
              Призвать рецепт
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function AlchemyRecipeGenerator({ slots }: { slots: AlchemySlots }) {
  return (
    <section className="alchemy-distributor" aria-labelledby="alchemy-distributor-title">
      <h2 id="alchemy-distributor-title" className="font-display text-lg leading-none text-[#7D263C]">
        Алхимический распределитель
      </h2>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {alchemyStudentLabels.map((label, index) => (
          <RecipeCard
            key={label}
            label={label}
            savedId={slots[index] ?? null}
            onSummon={() => assignAlchemyRecipe(index)}
          />
        ))}
      </div>
    </section>
  );
}
