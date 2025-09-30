import {
  Button,
  MultiSelect,
  NumberInput,
  Select,
  type SelectProps,
  SimpleGrid,
  Stack,
  TextInput,
} from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import { useForm, zodResolver } from '@mantine/form';
import type { ZodObject, ZodRawShape, z } from 'zod';
import { camelCaseToTitleCase } from '~/utils/camel-case-to-title-case';

type PartialNullable<T> = {
  [K in keyof T]?: T[K] | null;
};

type FormBuilderProps<T extends ZodObject<ZodRawShape>> = {
  schema: T;
  initialValues?: PartialNullable<z.infer<T>>;
  onSubmit?: (data: z.infer<T>) => void;
  fields?: {
    name: keyof z.infer<T>;
    type: 'text' | 'number' | 'select' | 'multi select' | 'date';
    label?: string;
    // biome-ignore lint/suspicious/noExplicitAny: too difficult to type
    queryOptions?: any;
    data?: SelectProps['data'];
    labelKey?: string | string[];
  }[];
  isPending?: boolean;
  gridCols?: number;
};

export function FormBuilder<T extends ZodObject<ZodRawShape>>({
  schema,
  initialValues,
  onSubmit,
  fields,
  isPending,
  gridCols = 1,
}: FormBuilderProps<T>) {
  const form = useForm<z.infer<T>>({
    mode: 'controlled',
    initialValues,
    validate: zodResolver(schema),
  });

  function isFieldRequired(fieldName: keyof z.infer<T>) {
    const field = schema.shape[fieldName as string];
    return !(field.isOptional() || field.isNullable?.());
  }

  return (
    <form
      onSubmit={form.onSubmit(async values => {
        onSubmit?.(values);
      })}
    >
      <Stack>
        <SimpleGrid cols={{ sm: 1, md: gridCols }}>
          {fields?.map(f => {
            const label = f.label ?? camelCaseToTitleCase(f.name as string);
            switch (f.type) {
              case 'text':
                return (
                  <TextInput
                    key={form.key(f.name)}
                    label={label}
                    placeholder={`Enter ${label}`}
                    {...form.getInputProps(f.name)}
                    withAsterisk={isFieldRequired(f.name)}
                  />
                );
              case 'number':
                return (
                  <NumberInput
                    key={form.key(f.name)}
                    label={label}
                    placeholder={`Enter ${label}`}
                    {...form.getInputProps(f.name)}
                    withAsterisk={isFieldRequired(f.name)}
                  />
                );
              case 'select':
                return (
                  <Select
                    key={form.key(f.name)}
                    label={label}
                    placeholder={`Select ${label}`}
                    {...form.getInputProps(f.name)}
                    withAsterisk={isFieldRequired(f.name)}
                    limit={15}
                    searchable
                    data={f.data}
                  />
                );
              case 'multi select':
                return (
                  <MultiSelect
                    key={form.key(f.name)}
                    label={label}
                    placeholder={`Select ${label}`}
                    {...form.getInputProps(f.name)}
                    withAsterisk={isFieldRequired(f.name)}
                    limit={15}
                    searchable
                    data={f.data}
                  />
                );
              case 'date':
                return (
                  <DatePickerInput
                    key={form.key(f.name)}
                    label={label}
                    placeholder={`Enter ${label}`}
                    {...form.getInputProps(f.name)}
                    withAsterisk={isFieldRequired(f.name)}
                    valueFormat='DD MMM YY'
                  />
                );
              default:
                return null;
            }
          })}
        </SimpleGrid>
      </Stack>
      <Button mt='md' type='submit' fullWidth loading={isPending}>
        Save
      </Button>
    </form>
  );
}
