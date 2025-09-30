import dayjs from 'dayjs';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, type MealDay } from '~/db';

export type MealDayWithDetails = {
  id: number;
  date: Date;
  timeOfDay: string;
  meals: string;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFats: number;
  mealIds: number[];
};

export const useMealDaysWithDetails = (date?: Date) => {
  return useLiveQuery(async () => {
    let mealDays: MealDay[];

    if (date) {
      const start = dayjs(date).startOf('day').toDate();
      const end = dayjs(date).endOf('day').toDate();
      mealDays = await db.mealDays.where('date').between(start, end, true, false).toArray();
    } else {
      mealDays = await db.mealDays.orderBy('date').reverse().toArray();
    }

    const mealDaysWithDetails: MealDayWithDetails[] = [];

    for (const day of mealDays) {
      const meals = await db.meals.bulkGet(day.mealIds);

      let totalCalories = 0;
      let totalProtein = 0;
      let totalCarbs = 0;
      let totalFats = 0;
      const mealNames: string[] = [];

      for (const meal of meals) {
        if (!meal) continue;
        mealNames.push(meal.name);

        const foods = await db.foods.bulkGet(meal.foodIds);

        totalCalories += foods.reduce((sum, f) => sum + (f?.calories || 0), 0);
        totalProtein += foods.reduce((sum, f) => sum + (f?.protein || 0), 0);
        totalCarbs += foods.reduce((sum, f) => sum + (f?.carbs || 0), 0);
        totalFats += foods.reduce((sum, f) => sum + (f?.fats || 0), 0);
      }

      mealDaysWithDetails.push({
        id: day.id,
        date: day.date,
        timeOfDay: day.timeOfDay,
        meals: mealNames.join(', '),
        totalCalories,
        totalProtein,
        totalCarbs,
        totalFats,
        mealIds: day.mealIds,
      });
    }

    return mealDaysWithDetails;
  }, [date]);
};
