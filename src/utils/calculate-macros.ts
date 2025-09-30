export function calculateMacros(weightKg: number, totalCalories: number) {
  const proteinPerKg = 1.8;
  const fatPercent = 25;

  const proteinGrams = weightKg * proteinPerKg;
  const proteinCalories = proteinGrams * 4;

  const fatCalories = (totalCalories * fatPercent) / 100;
  const fatGrams = fatCalories / 9;

  const remainingCalories = totalCalories - (proteinCalories + fatCalories);
  const carbGrams = remainingCalories / 4;

  return {
    proteinGrams: Math.round(proteinGrams),
    fatGrams: Math.round(fatGrams),
    carbGrams: Math.round(carbGrams),
  };
}
