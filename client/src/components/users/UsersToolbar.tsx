import { Button, Group } from '@mantine/core';
import { IconLock, IconLockOpen, IconTrash, IconUserX } from '@tabler/icons-react';
import { IconAction } from '../ui/IconAction';
import type { UserRow } from '../../api/users';
import type { MRT_TableInstance } from 'mantine-react-table';

export function UsersToolbar({ table }: { table: MRT_TableInstance<UserRow> }) {
    const selectedCount = Object.keys(table.getState().rowSelection).length;
    const hasUnverified = table.getCoreRowModel().rows.some((r) => r.original.status === 'unverified');

    return (
        <Group gap="xs">
            <Button
                size="xs"
                variant="default"
                leftSection={<IconLock size={14} />}
                disabled={selectedCount === 0}
            >
                Block
            </Button>
            <IconAction label="Unblock selected users" disabled={selectedCount === 0}>
                <IconLockOpen size={16} />
            </IconAction>
            <IconAction label="Delete selected users" disabled={selectedCount === 0}>
                <IconTrash size={16} />
            </IconAction>
            <IconAction label="Delete all unverified users" disabled={!hasUnverified}>
                <IconUserX size={16} />
            </IconAction>
        </Group>
    );
}