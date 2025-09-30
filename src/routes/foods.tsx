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
import { db, type Food } from '~/db';
import { addFoodSchema, editFoodSchema } from '~/validations';

export const Route = createFileRoute('/foods')({
  component: RouteComponent,
});

function RouteComponent() {
  const data = useLiveQuery(() => db.foods.toArray());
  const [addOpened, { toggle: toggleAddOpen }] = useDisclosure(false);
  const [updateOpened, { toggle: toggleUpdateOpen }] = useDisclosure(false);
  const [rowData, setRowData] = useState<Food>();

  // biome-ignore lint/correctness/useExhaustiveDependencies: no need
  const columns = useMemo<MRT_ColumnDef<Food>[]>(
    () => [
      {
        accessorKey: 'name',
        header: 'Name',
      },
      {
        accessorKey: 'amount',
        header: 'Amount(g)',
      },
      {
        accessorKey: 'calories',
        header: 'Calories',
      },
      {
        accessorKey: 'protein',
        header: 'Protein(g)',
      },
      {
        accessorKey: 'carbs',
        header: 'Carbs(g)',
      },
      {
        accessorKey: 'fats',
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
        <Title order={2}>Manage Foods</Title>
        <AddActionIcon onClick={toggleAddOpen} />
      </Group>
      <MantineReactTable table={table} />
      <Modal size='xl' opened={addOpened} onClose={toggleAddOpen} title='Add Food'>
        <FormBuilder
          schema={addFoodSchema}
          onSubmit={val => db.foods.add(val).then(() => toggleAddOpen())}
          fields={[
            {
              name: 'name',
              type: 'text',
            },
            {
              name: 'amount',
              label: 'Amount(g)',
              type: 'number',
            },
            {
              name: 'calories',
              type: 'number',
            },
            {
              name: 'protein',
              label: 'Protein(g)',
              type: 'number',
            },
            {
              name: 'carbs',
              label: 'Carbs(g)',
              type: 'number',
            },
            {
              name: 'fats',
              label: 'Fats(g)',
              type: 'number',
            },
          ]}
        />
      </Modal>
      <Modal size='xl' opened={updateOpened} onClose={toggleUpdateOpen} title='Update Food'>
        <FormBuilder
          schema={editFoodSchema}
          onSubmit={val => db.foods.update(val.id, val).then(() => toggleUpdateOpen())}
          fields={[
            {
              name: 'name',
              type: 'text',
            },
            {
              name: 'amount',
              label: 'Amount(g)',
              type: 'number',
            },
            {
              name: 'calories',
              type: 'number',
            },
            {
              name: 'protein',
              label: 'Protein(g)',
              type: 'number',
            },
            {
              name: 'carbs',
              label: 'Carbs(g)',
              type: 'number',
            },
            {
              name: 'fats',
              label: 'Fats(g)',
              type: 'number',
            },
          ]}
          initialValues={rowData}
        />
      </Modal>
    </Stack>
  );
}
