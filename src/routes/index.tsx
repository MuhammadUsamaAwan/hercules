import { Anchor, Group, SimpleGrid, Stack } from '@mantine/core';
import { DateInput } from '@mantine/dates';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useLiveQuery } from 'dexie-react-hooks';
import { MantineReactTable, type MRT_ColumnDef, useMantineReactTable } from 'mantine-react-table';
import { useMemo, useState } from 'react';
import { Stat } from '~/components/stat';
import { db, type MealDay } from '~/db';
import { useMealDaysWithDetails } from '~/hooks/use-meal-days-with-details';
import { calculateBMI } from '~/utils/calculate-bmi';
import { calculateMacros } from '~/utils/calculate-macros';
import { calculateMaintenanceCalories } from '~/utils/calculate-maintenance-kcal';

export const Route = createFileRoute('/')({
  component: RouteComponent,
});

function RouteComponent() {
  const measurements = useLiveQuery(() => db.measurements.toArray());
  const measurement = measurements?.[0];
  const [date, setDate] = useState<Date | null>(new Date());
  const mealDays = useMealDaysWithDetails(date!);

  const columns = useMemo<MRT_ColumnDef<MealDay>[]>(
    () => [
      {
        accessorKey: 'timeOfDay',
        header: 'Time of Day',
        footer: 'Total',
      },
      {
        accessorKey: 'meals',
        header: 'Meals',
      },
      {
        accessorKey: 'totalCalories',
        header: 'Total Calories(g)',
        footer: mealDays?.reduce((sum, mealDay) => sum + mealDay.totalCalories, 0).toString(),
      },
      {
        accessorKey: 'totalProtein',
        header: 'Protein(g)',
        footer: mealDays?.reduce((sum, mealDay) => sum + mealDay.totalProtein, 0).toString(),
      },
      {
        accessorKey: 'totalCarbs',
        header: 'Carbs(g)',
        footer: mealDays?.reduce((sum, mealDay) => sum + mealDay.totalCarbs, 0).toString(),
      },
      {
        accessorKey: 'totalFats',
        header: 'Fats(g)',
        footer: mealDays?.reduce((sum, mealDay) => sum + mealDay.totalFats, 0).toString(),
      },
    ],
    [mealDays]
  );

  const table = useMantineReactTable({
    columns,
    data: mealDays ?? [],
    initialState: { density: 'xs', pagination: { pageIndex: 0, pageSize: 50 } },
  });

  if (!measurement) {
    return (
      <div>
        Missing data please enter your data in the{' '}
        <Anchor component={Link} to='/measurements'>
          measurements
        </Anchor>{' '}
        page
      </div>
    );
  }

  return (
    <Stack>
      <SimpleGrid cols={{ sm: 1, md: 3 }} mb='md'>
        <Stat title='Maintenance Kcal' value={`${calculateMaintenanceCalories(measurement)} Kcal`} />
        <Stat title='Deficit Kcal' value={`${calculateMaintenanceCalories(measurement) - 500} Kcal`} />
        <Stat title='BMI' value={calculateBMI(measurement.weight, measurement.height)} />
        <Stat
          title='Protein'
          value={`${calculateMacros(measurement.weight, calculateMaintenanceCalories(measurement) - 500).proteinGrams} g`}
        />
        <Stat
          title='Carbs'
          value={`${calculateMacros(measurement.weight, calculateMaintenanceCalories(measurement) - 500).carbGrams} g`}
        />
        <Stat
          title='Fat'
          value={`${calculateMacros(measurement.weight, calculateMaintenanceCalories(measurement) - 500).fatGrams} g`}
        />
      </SimpleGrid>
      <Group justify='end'>
        <DateInput value={date} onChange={setDate} maxDate={new Date()} />
      </Group>
      <MantineReactTable table={table} />
    </Stack>
  );
}
