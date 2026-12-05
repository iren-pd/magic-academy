import { Button } from "@/components/ui/button";
import { letterDesign, letterTextInset, newYearAssets } from "@/features/new-year/config/newYear.config";

export function AcademyInvitationLetter({
  width,
  height,
  textRef,
  onBegin,
}: {
  width: number;
  height: number;
  textRef?: (node: HTMLDivElement | null) => void;
  onBegin: () => void;
}) {
  const scale = Math.min(width / letterDesign.width, height / letterDesign.height);

  return (
    <article
      className="absolute top-0 left-0 origin-top-left"
      style={{ width: letterDesign.width, height: letterDesign.height, transform: `scale(${scale})` }}
      aria-labelledby="invitation-title"
    >
      <img src={newYearAssets.paper} alt="" className="block h-full w-full object-contain" draggable={false} />
      <div ref={textRef} className="absolute flex flex-col font-display text-[#3A241C]" style={letterTextInset}>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2 text-center">
            <h2 id="invitation-title" className="text-4xl font-bold leading-none text-[#7D263C]">
              С Новым 2027 годом!
            </h2>
            <p className="text-2xl leading-tight">Дорогие будущие волшебники!</p>
          </div>
          <div className="flex flex-col gap-3 text-left text-xl leading-[1.2]">
            <p>
              Пусть наступивший год принесёт вам счастье, здоровье, исполнение желаний и как можно больше поводов для
              улыбок.
            </p>
            <p>
              Пока весь мир загадывает желания, Академия новогоднего волшебства открывает свои двери для трёх особо
              перспективных кандидатов.
            </p>
            <p>
              Решением приёмной комиссии вы официально зачислены на ускоренный курс новогоднего волшебства
              продолжительностью в одну праздничную ночь.
            </p>
            <p>Вас ожидают восемь необычных экзаменов, знакомство с преподавателями и заслуженные дипломы.</p>
            <p>Просим явиться незамедлительно. Преподаватели уже заждались, а некоторые даже начали праздновать.</p>
          </div>
          <p className="mt-2 text-right text-lg leading-[1.2] text-[#7D263C]">
            <span className="block">С наилучшими пожеланиями,</span>
            <span className="block">Альберик Снегов,</span>
            <span className="block">директор Академии новогоднего волшебства.</span>
          </p>
        </div>
        <div className="mt-auto flex shrink-0 justify-center pt-2 pb-6">
          <Button
            type="button"
            variant="gold"
            size="academy"
            onClick={onBegin}
          >
            Отправиться в Академию
          </Button>
        </div>
      </div>
    </article>
  );
}
