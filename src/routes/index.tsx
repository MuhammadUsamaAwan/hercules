import { Anchor, Group, SimpleGrid, Stack } from '@mantine/core';
import { DateInput } from '@mantine/dates';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useLiveQuery } from 'dexie-react-hooks';
import { useState } from 'react';
import { Stat } from '~/components/stat';
import { db } from '~/db';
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
    </Stack>
  );
}
