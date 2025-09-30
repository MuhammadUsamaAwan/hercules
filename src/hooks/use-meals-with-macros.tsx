import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '~/db';

export type MealWithMacros = {
  id: number;
  name: string;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFats: number;
  foodIds: number[];
};

export const useMealsWithMacros = () => {
  return useLiveQuery(async () => {
    const meals = await db.meals.toArray();

    const mealsWithMacros: MealWithMacros[] = [];

    for (const meal of meals) {
      const foods = await db.foods.bulkGet(meal.foodIds);

      const totalCalories = foods.reduce((sum, food) => sum + (food?.calories || 0), 0);
      const totalProtein = foods.reduce((sum, food) => sum + (food?.protein || 0), 0);
      const totalCarbs = foods.reduce((sum, food) => sum + (food?.carbs || 0), 0);
      const totalFats = foods.reduce((sum, food) => sum + (food?.fats || 0), 0);

      mealsWithMacros.push({
        id: meal.id,
        name: meal.name,
        totalCalories,
        totalProtein,
        totalCarbs,
        totalFats,
        foodIds: meal.foodIds,
      });
    }

    return mealsWithMacros;
  }, []);
};
