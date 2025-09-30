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
import { db } from '~/db';
import { type MealWithMacros, useMealsWithMacros } from '~/hooks/use-meals-with-macros';
import { addMealSchema, editMealSchema } from '~/validations';

export const Route = createFileRoute('/meals')({
  component: RouteComponent,
});

function RouteComponent() {
  const data = useMealsWithMacros();
  const foods = useLiveQuery(() => db.foods.toArray());
  const [addOpened, { toggle: toggleAddOpen }] = useDisclosure(false);
  const [updateOpened, { toggle: toggleUpdateOpen }] = useDisclosure(false);
  const [rowData, setRowData] = useState<MealWithMacros>();

  console.log(data);

  // biome-ignore lint/correctness/useExhaustiveDependencies: no need
  const columns = useMemo<MRT_ColumnDef<MealWithMacros>[]>(
    () => [
      {
        accessorKey: 'name',
        header: 'Name',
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
    []
  );

  const table = useMantineReactTable({
    columns,
    data: data ?? [],
    initialState: { density: 'xs', pagination: { pageIndex: 0, pageSize: 50 } },
  });

  return (
    <Stack>
      <Group align='center' justify='space-between'>
        <Title order={2}>Manage Meals</Title>
        <AddActionIcon onClick={toggleAddOpen} />
      </Group>
      <MantineReactTable table={table} />
      <Modal size='xl' opened={addOpened} onClose={toggleAddOpen} title='Add Meal'>
        <FormBuilder
          schema={addMealSchema}
          onSubmit={val =>
            db.meals.add({ ...val, foodIds: val.foodIds.map(f => Number(f)) }).then(() => toggleAddOpen())
          }
          fields={[
            {
              name: 'name',
              type: 'text',
            },
            {
              name: 'foodIds',
              type: 'multi select',
              data: foods?.map(f => ({ value: f.id.toString(), label: f.name })),
            },
          ]}
        />
      </Modal>
      <Modal size='xl' opened={updateOpened} onClose={toggleUpdateOpen} title='Update Meal'>
        <FormBuilder
          schema={editMealSchema}
          onSubmit={val =>
            db.meals.update(val.id, { ...val, foodIds: val.foodIds.map(f => Number(f)) }).then(() => toggleUpdateOpen())
          }
          fields={[
            {
              name: 'name',
              type: 'text',
            },
            {
              name: 'foodIds',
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
