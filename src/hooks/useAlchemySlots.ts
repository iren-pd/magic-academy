import { useEffect, useState } from "react";
import { readAlchemySlots, subscribeAlchemy, type AlchemySlots } from "@/lib/alchemyAssignments";

export function useAlchemySlots(): AlchemySlots {
  const [slots, setSlots] = useState<AlchemySlots>(() => readAlchemySlots());

  useEffect(() => subscribeAlchemy(setSlots), []);

  return slots;
}
