import type { Measurement } from '~/db';

export function calculateMaintenanceCalories({ gender, age, height, weight, activityLevel }: Measurement) {
  let bmr: number;
  if (gender === 'Male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }
  const activityFactors: Record<string, number> = {
    Sedentary: 1.2, // little or no exercise
    Light: 1.375, // light exercise 1-3 days/week
    Moderate: 1.55, // moderate exercise 3-5 days/week
    Active: 1.725, // hard exercise 6-7 days/week
    'Very Active': 1.9, // very hard exercise or physical job
  };

  return Math.round(bmr * activityFactors[activityLevel]);
}
