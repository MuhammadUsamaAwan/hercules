import { Button, type ButtonProps } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';

type AddActionIconProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonProps & {
    tooltip?: string;
    onConfirm?: () => Promise<void> | void;
  };

export function AddActionIcon({ resource, ...props }: AddActionIconProps) {
  return (
    <Button leftSection={<IconPlus size={14} />} {...props}>
      Add New
    </Button>
  );
}
