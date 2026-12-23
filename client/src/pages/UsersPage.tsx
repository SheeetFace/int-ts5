import { Badge, Button, Center, Stack, Text, Title } from '@mantine/core';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { signOut } from '../api/auth';
import { useSession } from '../hooks/useSession';

export function UsersPage() {
  const { data } = useSession();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate, isPending } = useMutation({
    mutationFn: signOut,
    onSuccess: () => {
      queryClient.clear();
      navigate('/login', { replace: true });
    },
  });

  return (
    <Center style={{ flex: 1 }}>
      <Stack align="center" gap="sm">
        <Title order={3}>table</Title>
        <Text>{data?.email}</Text>
        <Badge variant="light">{data?.status}</Badge>
        <Button variant="default" loading={isPending} onClick={() => mutate()}>
          Sign out
        </Button>
      </Stack>
    </Center>
  );
}