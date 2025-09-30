import { z } from 'zod';

export const stringSchema = z.preprocess(
  val => {
    if (typeof val === 'string') {
      return val.trim() === '' ? undefined : val.trim();
    }
    return val;
  },
  z.string({ required_error: 'Required' }).min(1, { message: 'Required' }).max(100, {
    message: 'Must be less than 100 characters',
  })
);

export const stringSchemaOptional = z.preprocess(val => {
  if (typeof val === 'string') {
    return val.trim() === '' ? null : val.trim();
  }
  return val;
}, z.string({ message: 'Required' }).max(100, { message: 'Must be less than 100 characters' }).optional().nullable());

export const numberSchema = z.preprocess(
  val => {
    if (typeof val === 'string') {
      return val.trim() === '' ? undefined : Number(val.trim());
    }
    return val;
  },
  z.number({ required_error: 'Required', message: 'Invalid Value' })
);

export const numberSchemaOptional = z.preprocess(val => {
  if (typeof val === 'string') {
    return val.trim() === '' ? undefined : Number(val.trim());
  }
  return val;
}, z.number({ message: 'Invalid value' }).optional().nullable());

export const dateSchema = z.preprocess(
  val => {
    if (typeof val === 'string') {
      return val.trim() === '' ? undefined : new Date(val.trim());
    }
    return val;
  },
  z.date({ required_error: 'Required', message: 'Invalid date' })
);
