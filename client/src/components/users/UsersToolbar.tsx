import { Button, Group, Text } from '@mantine/core';
import { IconLock, IconLockOpen, IconTrash, IconUserX } from '@tabler/icons-react';
import { IconAction } from '../ui/IconAction';
import { useUserActions } from '../../hooks/useUserActions';
import { modals } from '@mantine/modals';
import type { UserRow } from '../../api/users';
import type { MRT_TableInstance } from 'mantine-react-table';

export function UsersToolbar({ table }: { table: MRT_TableInstance<UserRow> }) {
    const { block, unblock, remove, purge } = useUserActions();
    const selectedIds = Object.keys(table.getState().rowSelection);
    const hasUnverified = table.getCoreRowModel().rows.some((r) => r.original.status === 'unverified');
    const selectedCount = selectedIds.length;
    const busy = block.isPending || unblock.isPending || remove.isPending || purge.isPending;
    const resetSelection = () => table.resetRowSelection();

    const confirmDelete = () =>
        modals.openConfirmModal({
            title: 'Delete users',
            children: (
                <Text size="sm">
                    Permanently delete {selectedCount} selected user(s)?.
                </Text>
            ),
            labels: { confirm: 'Delete', cancel: 'Cancel' },
            confirmProps: { color: 'red' },
            onConfirm: () => remove.mutate(selectedIds, { onSuccess: resetSelection }),
        });

    const confirmPurge = () =>
        modals.openConfirmModal({
            title: 'Delete unverified',
            children: (<Text size="sm">Permanently delete all users who never verified their email?</Text>),
            labels: { confirm: 'Delete', cancel: 'Cancel' },
            confirmProps: { color: 'red' },
            onConfirm: () => purge.mutate(undefined, { onSuccess: resetSelection }),
        });

    return (
        <Group gap="xs">
            <Button
                size="xs"
                variant="default"
                leftSection={<IconLock size={14} />}
                disabled={busy || selectedCount === 0}
                onClick={() => block.mutate(selectedIds, { onSuccess: resetSelection })}
            >
                Block
            </Button>
            <IconAction
                label="Unblock selected users"
                disabled={busy || selectedCount === 0}
                onClick={() => unblock.mutate(selectedIds, { onSuccess: resetSelection })}
            >
                <IconLockOpen size={16} />
            </IconAction>
            <IconAction label="Delete selected users" disabled={busy || selectedCount === 0}
                onClick={confirmDelete}
            >
                <IconTrash size={16} />
            </IconAction>
            <IconAction label="Delete all unverified users" disabled={busy || !hasUnverified}
                onClick={confirmPurge}
            >
                <IconUserX size={16} />
            </IconAction>
        </Group>
    );
}