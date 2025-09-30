import { Card, Text } from '@mantine/core';

export function Stat({ title, value }: { title: string; value: string }) {
  return (
    <Card withBorder radius='md' padding='md'>
      <Text fz='xs' tt='uppercase' fw={700} c='dimmed'>
        {title}
      </Text>
      <Text fz='base' fw={500}>
        {value}
      </Text>
    </Card>
  );
}
