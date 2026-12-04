import { z } from 'zod';
import { DAYS, SLOTS } from '../model/types';

export const planSchema = z.object({
  day: z.enum(DAYS),
  slot: z.enum(SLOTS),
  servings: z
    .number({ error: 'Вкажіть кількість порцій.' })
    .int('Вкажіть ціле число.')
    .min(1, 'Мінімум 1 порція.')
    .max(12, 'Максимум 12 порцій.'),
});

export type PlanFormData = z.infer<typeof planSchema>;
