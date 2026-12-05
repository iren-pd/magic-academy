/** Пропуск проверок и таймеров только в `npm run dev`. В production-сборке для деплоя константа равна false. */
export const WALKTHROUGH = import.meta.env.DEV;
