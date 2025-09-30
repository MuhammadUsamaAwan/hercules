import { Group, Modal, Stack, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { createFileRoute } from '@tanstack/react-router';
import { useLiveQuery } from 'dexie-react-hooks';
import { MantineReactTable, type MRT_ColumnDef, useMantineReactTable } from 'mantine-react-table';
import { useMemo, useState } from 'react';
import { AddActionIcon } from '~/components/add-action-icon';
import { EditActionIcon } from '~/components/edit-action-icon';
import { FormBuilder } from '~/components/form-builder';
import { db, type Meal } from '~/db';
import { addMealSchema, editMealSchema } from '~/validations';

export const Route = createFileRoute('/meals')({
  component: RouteComponent,
});

function RouteComponent() {
  const data = useLiveQuery(() => db.meals.toArray());
  const foods = useLiveQuery(() => db.foods.toArray());
  const [addOpened, { toggle: toggleAddOpen }] = useDisclosure(false);
  const [updateOpened, { toggle: toggleUpdateOpen }] = useDisclosure(false);
  const [rowData, setRowData] = useState<Meal>();

  // biome-ignore lint/correctness/useExhaustiveDependencies: no need
  const columns = useMemo<MRT_ColumnDef<Meal>[]>(
    () => [
      {
        accessorKey: 'name',
        header: 'Name',
      },
      {
        id: 'actions',
        header: 'Actions',
        Cell: ({ row }) => (
          <EditActionIcon
            onClick={() => {
              setRowData(row.original);
              toggleUpdateOpen();
            }}
          />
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
          onSubmit={val => db.meals.add(val).then(() => toggleAddOpen())}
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
          onSubmit={val => db.meals.update(val.id, val).then(() => toggleUpdateOpen())}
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
