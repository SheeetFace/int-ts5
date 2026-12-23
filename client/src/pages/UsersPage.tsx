import { Container, Stack } from '@mantine/core';
import { PageHeader } from '../components/layout/PageHeader';
import { SignOutButton } from '../components/auth/SignOutButton';
import { UsersTable } from '../components/users/UsersTable';

export function UsersPage() {
  return (
    <Container size="xl" py="md" style={{ flex: 1, width: '100%' }}>
      <Stack gap="md">
        <PageHeader title="Users" right={<SignOutButton />} />
        <UsersTable />
      </Stack>
    </Container>
  );
}