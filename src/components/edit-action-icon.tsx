import { ActionIcon, Tooltip } from '@mantine/core';
import { IconEdit } from '@tabler/icons-react';

export type EditActionIconProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  tooltip?: string;
};

export function EditActionIcon({ tooltip = 'Edit', resource, ...props }: EditActionIconProps) {
  return (
    <Tooltip label={tooltip}>
      <ActionIcon color='gray' {...props}>
        <IconEdit size={14} />
      </ActionIcon>
    </Tooltip>
  );
}
