import {
  ActionIcon,
  AppShell,
  Burger,
  Group,
  ScrollArea,
  Text,
  Title,
  useMantineColorScheme,
  useMantineTheme,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconMenu2 } from '@tabler/icons-react';
import { createRootRoute, Link, Outlet } from '@tanstack/react-router';
import { NavItems } from '~/layouts/nav-items';
import { ToggleColorScheme } from '~/layouts/toggle-color-scheme';

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  const [mobileOpened, { toggle: toggleMobile }] = useDisclosure();
  const [desktopOpened, { toggle: toggleDesktop }] = useDisclosure(true);
  const { colorScheme } = useMantineColorScheme({});
  const theme = useMantineTheme();

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 255, breakpoint: 'sm', collapsed: { mobile: !mobileOpened, desktop: !desktopOpened } }}
      padding='md'
    >
      <AppShell.Header bg={colorScheme === 'dark' ? theme.colors.dark[6] : theme.colors.gray[0]}>
        <Group h='100%' px='md'>
          <Burger opened={mobileOpened} onClick={toggleMobile} hiddenFrom='sm' size='sm' />
          <ActionIcon variant='subtle' color='#000' visibleFrom='sm'>
            <IconMenu2 onClick={toggleDesktop} stroke={1.2} size='sm' />
          </ActionIcon>
          <Group justify='space-between' style={{ flex: 1 }}>
            <Title order={3}>
              <Link
                style={{
                  textDecoration: 'none',
                  color: 'inherit',
                }}
                to='/'
              >
                <Group align='center' justify='center' gap='xs'>
                  <Text fw={500} ta='center'>
                    Hercules
                  </Text>
                </Group>
              </Link>
            </Title>
            <Group align='center' gap='xs'>
              <ToggleColorScheme />
            </Group>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p='md' bg={colorScheme === 'dark' ? theme.colors.dark[6] : theme.colors.gray[0]}>
        <AppShell.Section grow mb='md' component={ScrollArea}>
          <NavItems />
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}
