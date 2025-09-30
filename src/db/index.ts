import Dexie, { type EntityTable } from 'dexie';

export type Measurement = {
  id: number;
  gender: string;
  age: number;
  height: number;
  weight: number;
  activityLevel: string;
};

export const db = new Dexie('HerculesDatabase') as Dexie & {
  measurements: EntityTable<Measurement, 'id'>;
};

db.version(1).stores({
  measurements: '++id, gender, age, height, weight, activityLevel',
});
