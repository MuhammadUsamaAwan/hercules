import { NavLink } from '@mantine/core';
import { IconChefHat, IconEggCracked, IconGauge, IconRuler2, IconToolsKitchen } from '@tabler/icons-react';
import { Link, useLocation } from '@tanstack/react-router';

const navItems = [
  {
    name: 'Dashboard',
    icon: <IconGauge size={16} stroke={1.5} />,
    href: '/',
  },
  {
    name: 'Meal Days',
    icon: <IconToolsKitchen size={16} stroke={1.5} />,
    href: '/meal-days',
  },
  {
    name: 'Meals',
    icon: <IconChefHat size={16} stroke={1.5} />,
    href: '/meals',
  },
  {
    name: 'Foods',
    icon: <IconEggCracked size={16} stroke={1.5} />,
    href: '/foods',
  },
  {
    name: 'Measurements',
    icon: <IconRuler2 size={16} stroke={1.5} />,
    href: '/measurements',
  },
];

export function NavItems() {
  const { pathname } = useLocation();

  return navItems.map(navItem => (
    <NavLink
      key={navItem.name}
      label={navItem.name}
      to={navItem.href}
      active={navItem.href === pathname}
      leftSection={navItem.icon}
      component={Link}
    />
  ));
}
