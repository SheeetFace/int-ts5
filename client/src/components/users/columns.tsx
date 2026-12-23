import { Tooltip } from '@mantine/core';
import { absoluteTime, relativeTime } from '../../lib/time';
import type { MRT_ColumnDef } from 'mantine-react-table';
import type { UserRow } from '../../api/users';

export const columns: MRT_ColumnDef<UserRow>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'email', header: 'E-mail' },
  {
    accessorKey: 'status',
    header: 'Status',
    Cell: ({ cell }) => (
      <span>{cell.getValue<string>()}</span>
    ),
  },
  {
    accessorKey: 'lastLoginAt',
    header: 'Last Seen',
    sortingFn: 'datetime',
    Cell: ({ cell }) => {
      const value = cell.getValue<string | null>();
      return value ? (
        <Tooltip label={absoluteTime(value)}>
          <span>{relativeTime(value)}</span>
        </Tooltip>
      ) : (
        '—'
      );
    },
  },
];