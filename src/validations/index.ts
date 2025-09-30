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
