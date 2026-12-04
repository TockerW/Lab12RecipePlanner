export const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;
export type DayId = (typeof DAYS)[number];

export const DAY_LABELS: Record<DayId, string> = {
  mon: 'Понеділок',
  tue: 'Вівторок',
  wed: 'Середа',
  thu: 'Четвер',
  fri: 'Пʼятниця',
  sat: 'Субота',
  sun: 'Неділя',
};

export const SLOTS = ['breakfast', 'lunch', 'dinner', 'snack'] as const;
export type SlotId = (typeof SLOTS)[number];

export const SLOT_LABELS: Record<SlotId, string> = {
  breakfast: 'Сніданок',
  lunch: 'Обід',
  dinner: 'Вечеря',
  snack: 'Перекус',
};

/** Запис плану харчування (client-owned сутність). */
export interface PlanEntry {
  id: string;
  recipeId: number;
  day: DayId;
  slot: SlotId;
  servings: number;
}

export type NewPlanEntry = Omit<PlanEntry, 'id'>;
