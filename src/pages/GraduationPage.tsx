import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ProfessorScene } from "@/components/characters/ProfessorScene";
import { ExamFloatingHeader } from "@/components/exams/ExamFloatingHeader";
import { prefersReducedMotion } from "@/lib/motion";

const directorPortrait = {
  name: "Альберик Снегов",
  title: "директор Академии новогоднего волшебства",
  src: "assets/characters/director-graduation.png",
  width: 1242,
  height: 1266,
} as const;

const speech = [
  "Браво, дорогие выпускники! Всего за одну ночь вы освоили то, на что у некоторых наших студентов уходят долгие годы.",
  "Вы овладели меткостью заклинаний, искусством подаркоупаковывания, праздничной алхимией и словесностью. Научились ориентироваться в невозможных помещениях, доверять своей интуиции и даже справляться со стихией огня. И, что особенно приятно, Академия всё ещё стоит!",
  "От имени всего преподавательского состава объявляю вас дипломированными волшебниками новогоднего настроения!",
  "Пусть в новом, 2027 году вам сопутствуют удача, здоровье, любовь и немного настоящего волшебства. Берегите друг друга, чаще смейтесь и не забывайте, что самые удивительные чудеса мы создаём сами.",
  "С Новым годом, дорогие мои!",
] as const;

const diploma = "Что касается дипломов, то они уже подготовлены, подписаны и даже не потеряны! Их вручение я доверяю своему представителю. Прошу выпускников приготовиться к торжественной церемонии!";

const confetti = [
  { left: "6%", color: "#E2C48A", size: 7, delay: 0, spin: 140 },
  { left: "14%", color: "#B52E43", size: 6, delay: 0.08, spin: -120 },
  { left: "22%", color: "#31745A", size: 8, delay: 0.16, spin: 160 },
  { left: "31%", color: "#D7AD62", size: 6, delay: 0.04, spin: -150 },
  { left: "39%", color: "#7D263C", size: 7, delay: 0.2, spin: 130 },
  { left: "47%", color: "#E2C48A", size: 6, delay: 0.12, spin: -170 },
  { left: "55%", color: "#31745A", size: 8, delay: 0.24, spin: 150 },
  { left: "63%", color: "#B52E43", size: 6, delay: 0.1, spin: -130 },
  { left: "72%", color: "#D7AD62", size: 7, delay: 0.18, spin: 170 },
  { left: "80%", color: "#31745A", size: 6, delay: 0.06, spin: -160 },
  { left: "88%", color: "#E2C48A", size: 8, delay: 0.22, spin: 120 },
  { left: "10%", color: "#7D263C", size: 6, delay: 0.28, spin: -140 },
  { left: "18%", color: "#D7AD62", size: 7, delay: 0.14, spin: 180 },
  { left: "27%", color: "#31745A", size: 6, delay: 0.32, spin: -110 },
  { left: "36%", color: "#B52E43", size: 8, delay: 0.26, spin: 145 },
  { left: "44%", color: "#E2C48A", size: 6, delay: 0.36, spin: -155 },
  { left: "52%", color: "#D7AD62", size: 7, delay: 0.2, spin: 125 },
  { left: "61%", color: "#31745A", size: 6, delay: 0.3, spin: -165 },
  { left: "69%", color: "#7D263C", size: 8, delay: 0.16, spin: 155 },
  { left: "77%", color: "#E2C48A", size: 6, delay: 0.34, spin: -135 },
  { left: "85%", color: "#B52E43", size: 7, delay: 0.12, spin: 175 },
  { left: "93%", color: "#D7AD62", size: 6, delay: 0.28, spin: -145 },
  { left: "4%", color: "#31745A", size: 7, delay: 0.4, spin: 110 },
  { left: "24%", color: "#E2C48A", size: 6, delay: 0.38, spin: -175 },
  { left: "42%", color: "#7D263C", size: 7, delay: 0.42, spin: 135 },
  { left: "58%", color: "#D7AD62", size: 6, delay: 0.22, spin: -125 },
  { left: "74%", color: "#31745A", size: 8, delay: 0.36, spin: 165 },
  { left: "90%", color: "#B52E43", size: 6, delay: 0.18, spin: -150 },
] as const;

export function GraduationPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const director = root.querySelector("[data-enter='left']");
    const card = root.querySelector("[data-enter='right']");
    if (prefersReducedMotion()) {
      gsap.set([director, card], { autoAlpha: 1, x: 0, y: 0 });
      return;
    }
    const context = gsap.context(() => {
      const timeline = gsap.timeline();
      if (director) {
        timeline.fromTo(director, { autoAlpha: 0, x: -28 }, { autoAlpha: 1, x: 0, duration: 1.3, ease: "power3.out" }, 0.35);
      }
      if (card) {
        timeline.fromTo(card, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1.15, ease: "power2.out" }, 0.85);
      }
    }, root);
    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative h-svh max-h-svh overflow-hidden">
      <ExamFloatingHeader examId="graduation" kicker="Обучение завершено" />
      <main
        id="main"
        className="exam-scene relative grid h-svh max-h-svh w-full content-start grid-cols-1 items-start gap-4 overflow-hidden py-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,44vw)] lg:items-center lg:py-0 lg:pr-[clamp(24px,3vw,56px)] lg:[align-content:safe_center]"
      >
        <GraduationConfetti />
        <div aria-hidden="true" className="hidden lg:block" />
        <ProfessorScene portrait={directorPortrait} />
        <section
          data-enter="right"
          className="exam-panel relative z-20 flex h-auto max-h-none w-full min-w-0 flex-col gap-2 overflow-visible rounded-[1.75rem] border border-[#D7AD62] bg-[rgba(255,248,236,0.96)] px-5 py-3 text-[#493B35] shadow-[0_18px_40px_rgba(73,59,53,0.14)] lg:w-[44vw] lg:max-w-[44vw] lg:justify-self-end lg:gap-2 lg:px-5 lg:py-3.5"
        >
          <div className="shrink-0">
            <p className="text-[12px] tracking-[0.18em] text-[#7D263C] uppercase">Торжественный выпуск</p>
            <h1 className="mt-1 font-display text-[clamp(1.7rem,2.15vw,2.2rem)] leading-[0.98] text-[#7D263C]">
              Поздравляю, выпускники!
            </h1>
            <p className="mt-1 text-[clamp(0.88rem,0.98vw,1rem)] leading-snug text-[#31745A]">
              {directorPortrait.name}, {directorPortrait.title}
            </p>
            <p className="mt-1.5 flex items-center gap-2 text-[13px] leading-none text-[#7D263C]">
              <svg viewBox="0 0 16 16" className="size-3.5 shrink-0 text-[#D7AD62]" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M8 .8 9.7 5.5h4.9L10.7 8.5l1.6 4.9L8 10.6 3.7 13.4l1.6-4.9L1.4 5.5h4.9Z"
                />
              </svg>
              Все 8 экзаменов успешно сданы
            </p>
            <blockquote className="mt-1.5 font-display text-[clamp(0.92rem,1vw,1.02rem)] leading-snug text-[#3A241C]">
              {speech.map((paragraph, index) => (
                <p key={paragraph} className={index === 0 ? undefined : "mt-1.5"}>
                  {index === 0 ? "«" : null}
                  {paragraph}
                  {index === speech.length - 1 ? "»" : null}
                </p>
              ))}
            </blockquote>
          </div>
          <div className="shrink-0 rounded-2xl border border-[#D7AD62]/70 bg-white/60 px-4 py-2.5">
            <p className="text-[12px] tracking-[0.18em] text-[#7D263C] uppercase">Ваши дипломы</p>
            <p className="mt-1.5 font-display text-[clamp(0.92rem,1vw,1.02rem)] leading-snug text-[#3A241C]">«{diploma}»</p>
          </div>
        </section>
      </main>
    </div>
  );
}

function GraduationConfetti() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;
    const pieces = root.querySelectorAll<HTMLElement>("[data-confetti]");
    const context = gsap.context(() => {
      pieces.forEach((piece, index) => {
        const spec = confetti[index];
        if (!spec) return;
        const fall = 1.8 + (index % 5) * 0.28;
        gsap.fromTo(
          piece,
          { y: -24, autoAlpha: 0, rotation: 0 },
          {
            y: "68vh",
            autoAlpha: 1,
            rotation: spec.spin,
            duration: fall,
            delay: 1.05 + spec.delay,
            ease: "power1.in",
          },
        );
        gsap.to(piece, { autoAlpha: 0, duration: 0.45, delay: 1.05 + spec.delay + fall - 0.35 });
      });
    }, root);
    return () => context.revert();
  }, []);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden="true">
      {confetti.map((piece) => (
        <span
          key={`${piece.left}-${piece.delay}-${piece.color}`}
          data-confetti
          className="absolute top-0 block rounded-[1px] opacity-0"
          style={{
            left: piece.left,
            width: piece.size + 6,
            height: (piece.size + 6) * 1.45,
            backgroundColor: piece.color,
          }}
        />
      ))}
    </div>
  );
}
