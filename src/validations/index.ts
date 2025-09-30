import z from 'zod';
import { numberSchema, stringSchema } from './common';

export const addMeasurementSchema = z.object({
  gender: stringSchema,
  age: numberSchema,
  height: numberSchema,
  weight: numberSchema,
});

export const editMeasurementSchema = addMeasurementSchema.extend({
  id: numberSchema,
});
