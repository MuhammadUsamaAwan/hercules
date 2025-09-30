import { Group, Modal, Stack, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { createFileRoute } from '@tanstack/react-router';
import { useLiveQuery } from 'dexie-react-hooks';
import { MantineReactTable, type MRT_ColumnDef, useMantineReactTable } from 'mantine-react-table';
import { useMemo, useState } from 'react';
import { AddActionIcon } from '~/components/add-action-icon';
import { EditActionIcon } from '~/components/edit-action-icon';
import { FormBuilder } from '~/components/form-builder';
import { db, type Measurement } from '~/db';
import { addMeasurementSchema, editMeasurementSchema } from '~/validations';

export const Route = createFileRoute('/measurements')({
  component: RouteComponent,
});

function RouteComponent() {
  const data = useLiveQuery(() => db.measurements.toArray());
  const [addOpened, { toggle: toggleAddOpen }] = useDisclosure(false);
  const [updateOpened, { toggle: toggleUpdateOpen }] = useDisclosure(false);
  const [rowData, setRowData] = useState<Measurement>();

  // biome-ignore lint/correctness/useExhaustiveDependencies: no need
  const columns = useMemo<MRT_ColumnDef<Measurement>[]>(
    () => [
      {
        accessorKey: 'gender',
        header: 'Gender',
      },
      {
        accessorKey: 'age',
        header: 'Age(Yrs)',
      },
      {
        accessorKey: 'height',
        header: 'Height(cm)',
      },
      {
        accessorKey: 'weight',
        header: 'Weight(kg)',
      },
      {
        accessorKey: 'activityLevel',
        header: 'Activity Level',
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
        <Title order={2}>Manage Measurements</Title>
        {data?.length === 0 && <AddActionIcon onClick={toggleAddOpen} />}
      </Group>
      <MantineReactTable table={table} />
      <Modal size='xl' opened={addOpened} onClose={toggleAddOpen} title='Add Measurement'>
        <FormBuilder
          schema={addMeasurementSchema}
          onSubmit={val => db.measurements.add(val).then(() => toggleAddOpen())}
          fields={[
            {
              name: 'gender',
              type: 'select',
              data: ['Male', 'Female'],
            },
            {
              name: 'age',
              label: 'Age(Yrs)',
              type: 'number',
            },
            {
              name: 'height',
              label: 'Height(cm)',
              type: 'number',
            },
            {
              name: 'weight',
              label: 'Weight(kg)',
              type: 'number',
            },
            {
              name: 'activityLevel',
              type: 'select',
              data: ['Sedentary', 'Light', 'Moderate', 'Active', 'Very Active'],
            },
          ]}
        />
      </Modal>
      <Modal size='xl' opened={updateOpened} onClose={toggleUpdateOpen} title='Update Measurement'>
        <FormBuilder
          schema={editMeasurementSchema}
          onSubmit={val => db.measurements.update(val.id, val).then(() => toggleUpdateOpen())}
          fields={[
            {
              name: 'gender',
              type: 'select',
              data: ['Male', 'Female'],
            },
            {
              name: 'age',
              label: 'Age(Yrs)',
              type: 'number',
            },
            {
              name: 'height',
              label: 'Height(cm)',
              type: 'number',
            },
            {
              name: 'weight',
              label: 'Weight(kg)',
              type: 'number',
            },
            {
              name: 'activityLevel',
              type: 'select',
              data: ['Sedentary', 'Light', 'Moderate', 'Active', 'Very Active'],
            },
          ]}
          initialValues={rowData}
        />
      </Modal>
    </Stack>
  );
}
