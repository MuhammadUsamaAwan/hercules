import Dexie, { type EntityTable } from 'dexie';

export type Measurement = {
  id: number;
  gender: string;
  age: number;
  height: number;
  weight: number;
  activityLevel: string;
};

export type Food = {
  name: string;
  id: number;
  amount: number;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
};

export type Meal = {
  id: number;
  name: string;
  foodIds: number[];
};

export type MealDay = {
  id: number;
  date: string;
  timeOfDay: string;
  mealIds: number[];
};

export const db = new Dexie('HerculesDatabase') as Dexie & {
  measurements: EntityTable<Measurement, 'id'>;
  foods: EntityTable<Food, 'id'>;
  meals: EntityTable<Meal, 'id'>;
  mealDays: EntityTable<MealDay, 'id'>;
};

db.version(1).stores({
  measurements: '++id, gender, age, height, weight, activityLevel',
  foods: '++id, name, amount, calories, protein, carbs, fats',
  meals: '++id, name',
  mealDays: '++id, date, timeOfDay',
});
