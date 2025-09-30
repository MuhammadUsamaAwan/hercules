import z from 'zod';
import { numberSchema, stringSchema } from './common';

export const addMeasurementSchema = z.object({
  gender: stringSchema,
  age: numberSchema,
  height: numberSchema,
  weight: numberSchema,
  activityLevel: stringSchema,
});

export const editMeasurementSchema = addMeasurementSchema.extend({
  id: numberSchema,
});

export const addFoodSchema = z.object({
  name: stringSchema,
  amount: numberSchema,
  calories: numberSchema,
  protein: numberSchema,
  carbs: numberSchema,
  fats: numberSchema,
});

export const editFoodSchema = addFoodSchema.extend({
  id: numberSchema,
});

export const addMealSchema = z.object({
  name: stringSchema,
  foodIds: numberSchema.array(),
});

export const editMealSchema = addMealSchema.extend({
  id: numberSchema,
});
