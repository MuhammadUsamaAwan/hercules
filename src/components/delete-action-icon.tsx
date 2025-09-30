import { ActionIcon, Button, type ButtonProps, Group, Modal, Text, Tooltip } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconTrash } from '@tabler/icons-react';
import { useState } from 'react';

type DeleteActionIconProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonProps & {
    resource: string;
    tooltip?: string;
    onConfirm?: () => Promise<void> | void;
  };

export function DeleteActionIcon({ onConfirm, onClick, resource, ...props }: DeleteActionIconProps) {
  const [opened, { open, close }] = useDisclosure(false);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <>
      <Tooltip label='Delete'>
        <ActionIcon color='red' onClick={open}>
          <IconTrash size={14} />
        </ActionIcon>
      </Tooltip>
      <Modal opened={opened} onClose={close} title='Confirm Delete'>
        <Text mb='md'>Are you sure you want to delete this item?</Text>
        <Group justify='end'>
          <Button
            loading={isLoading}
            color='red'
            onClick={async e => {
              try {
                setIsLoading(true);
                await onConfirm?.();
              } finally {
                setIsLoading(false);
                close();
              }
              if (onClick) {
                onClick(e);
                close();
              }
            }}
            {...props}
          >
            Delete
          </Button>
          <Button color='gray' onClick={close}>
            Cancel
          </Button>
        </Group>
      </Modal>
    </>
  );
}
