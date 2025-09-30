import { Group, Modal, Stack, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { createFileRoute } from '@tanstack/react-router';
import { useLiveQuery } from 'dexie-react-hooks';
import { MantineReactTable, type MRT_ColumnDef, useMantineReactTable } from 'mantine-react-table';
import { useMemo, useState } from 'react';
import { AddActionIcon } from '~/components/add-action-icon';
import { DeleteActionIcon } from '~/components/delete-action-icon';
import { EditActionIcon } from '~/components/edit-action-icon';
import { FormBuilder } from '~/components/form-builder';
import { db, type MealDay } from '~/db';
import { useMealDaysWithDetails } from '~/hooks/use-meal-days-with-details';
import { formatDate } from '~/utils/format-date';
import { keyBy } from '~/utils/key-by';
import { addMealDaySchema, editMealDaySchema } from '~/validations';

export const Route = createFileRoute('/meal-days')({
  component: RouteComponent,
});

function RouteComponent() {
  const data = useMealDaysWithDetails();
  const meals = useLiveQuery(() => db.meals.toArray());
  const foods = useLiveQuery(() => db.foods.toArray());
  const [addOpened, { toggle: toggleAddOpen }] = useDisclosure(false);
  const [updateOpened, { toggle: toggleUpdateOpen }] = useDisclosure(false);
  const [rowData, setRowData] = useState<MealDay>();

  const mealsById = keyBy(meals ?? [], 'id');

  // biome-ignore lint/correctness/useExhaustiveDependencies: no need
  const columns = useMemo<MRT_ColumnDef<MealDay>[]>(
    () => [
      {
        accessorKey: 'timeOfDay',
        header: 'Time of Day',
      },
      {
        accessorKey: 'date',
        header: 'Date',
        Cell: ({ row }) => formatDate(row.original.date),
      },
      {
        accessorKey: 'meals',
        header: 'Meals',
      },
      {
        accessorKey: 'totalCalories',
        header: 'Total Calories(g)',
      },
      {
        accessorKey: 'totalProtein',
        header: 'Protein(g)',
      },
      {
        accessorKey: 'totalCarbs',
        header: 'Carbs(g)',
      },
      {
        accessorKey: 'totalFats',
        header: 'Fats(g)',
      },
      {
        id: 'actions',
        header: 'Actions',
        Cell: ({ row }) => (
          <Group>
            <EditActionIcon
              onClick={() => {
                setRowData(row.original);
                toggleUpdateOpen();
              }}
            />
            <DeleteActionIcon
              onConfirm={async () => {
                await db.foods.delete(row.original.id);
              }}
            />
          </Group>
        ),
      },
    ],
    [mealsById]
  );

  const table = useMantineReactTable({
    columns,
    data: data ?? [],
    initialState: { density: 'xs', pagination: { pageIndex: 0, pageSize: 50 } },
  });

  return (
    <Stack>
      <Group align='center' justify='space-between'>
        <Title order={2}>Manage Meal Days</Title>
        <AddActionIcon onClick={toggleAddOpen} />
      </Group>
      <MantineReactTable table={table} />
      <Modal size='xl' opened={addOpened} onClose={toggleAddOpen} title='Add Meal Day'>
        <FormBuilder
          schema={addMealDaySchema}
          onSubmit={val =>
            db.mealDays.add({ ...val, mealIds: val.mealIds.map(m => Number(m)) }).then(() => toggleAddOpen())
          }
          fields={[
            {
              name: 'date',
              type: 'date',
            },
            {
              name: 'timeOfDay',
              type: 'select',
              data: ['Breakfast', 'Lunch', 'Snack', 'Pre-Workout', 'Post-Workout', 'Dinner'],
            },
            {
              name: 'mealIds',
              type: 'multi select',
              data: foods?.map(f => ({ value: f.id.toString(), label: f.name })),
            },
          ]}
        />
      </Modal>
      <Modal size='xl' opened={updateOpened} onClose={toggleUpdateOpen} title='Update Meal Day'>
        <FormBuilder
          schema={editMealDaySchema}
          onSubmit={val =>
            db.mealDays
              .update(val.id, { ...val, mealIds: val.mealIds.map(m => Number(m)) })
              .then(() => toggleUpdateOpen())
          }
          fields={[
            {
              name: 'date',
              type: 'date',
            },
            {
              name: 'timeOfDay',
              type: 'select',
              data: ['Breakfast', 'Lunch', 'Snack', 'Pre-Workout', 'Post-Workout', 'Dinner'],
            },
            {
              name: 'mealIds',
              type: 'multi select',
              data: foods?.map(f => ({ value: f.id.toString(), label: f.name })),
            },
          ]}
          initialValues={rowData}
        />
      </Modal>
    </Stack>
  );
}
