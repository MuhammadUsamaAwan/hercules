import { ActionIcon, useMantineColorScheme } from '@mantine/core';
import { IconMoon, IconSun } from '@tabler/icons-react';

export function ToggleColorScheme() {
  const { colorScheme, setColorScheme } = useMantineColorScheme({});

  return (
    <ActionIcon
      onClick={() => setColorScheme(colorScheme === 'light' ? 'dark' : 'light')}
      variant='default'
      size={34}
      radius='md'
    >
      {colorScheme === 'dark' ? <IconSun size={22} stroke={1.5} /> : <IconMoon size={22} stroke={1.5} />}
    </ActionIcon>
  );
}
