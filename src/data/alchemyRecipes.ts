export const alchemyStudentLabels = ["Студент I", "Студент II", "Студент III"] as const;

export const alchemyRecipes = [
  {
    id: "cherry-tonic",
    ingredients: ["Вишнёвый сок — 100 мл.", "Schweppes Tonic — 100 мл.", "Лимонный сок — 1 ч. л."],
  },
  {
    id: "lime-mint",
    ingredients: ["Sprite — 200 мл.", "Лайм — ½ шт.", "Мята — 5–7 листочков."],
  },
  {
    id: "peach-lemon",
    ingredients: ["Персиковый нектар — 100 мл.", "Sprite — 100 мл.", "Лимонный сок — 1–2 ч. л."],
  },
];

export function findAlchemyRecipe(id: string | null) {
  return alchemyRecipes.find((recipe) => recipe.id === id);
}
