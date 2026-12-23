import { useState } from 'react';
import { Alert } from '@mantine/core';
import { MantineReactTable,useMantineReactTable } from 'mantine-react-table';
import { useUsers } from '../../hooks/useUsers';
import { columns } from './columns';
import { UsersToolbar } from './UsersToolbar';
import type { MRT_RowSelectionState } from 'mantine-react-table';

export function UsersTable() {
  const { data, isPending, isError, error } = useUsers();
  const [rowSelection, setRowSelection] = useState<MRT_RowSelectionState>({});

  const table = useMantineReactTable({
    columns,
    data: data?.users ?? [],
    enableRowSelection: true,
    selectAllMode: 'all',
    enablePagination: false,
    enableColumnFilters: false,
    enableToolbarInternalActions: false,
    enableColumnActions: false,
    positionToolbarAlertBanner: 'none',
    mantineSearchTextInputProps: { placeholder: 'Filter', leftSection: null },
    getRowId: (row) => row.id,
    initialState: { sorting: [{ id: 'lastLoginAt', desc: true }] },
    state: {
      rowSelection,
      isLoading: isPending,
      showGlobalFilter: true,
    },
    onRowSelectionChange: setRowSelection,
    renderTopToolbarCustomActions: ({ table }) => <UsersToolbar table={table} />,
  });

  if (isError) return <Alert color="red">{error.message}</Alert>;
  return <MantineReactTable table={table} />;
}