import { useState } from 'react';
import { Button, Stack, Text } from '@mantine/core';
import { IconMail, IconUser } from '@tabler/icons-react';
import { useNavigate } from 'react-router';
import { AppTextInput } from '../ui/AppTextInput';
import { AppPasswordInput } from '../ui/AppPasswordInput';
import { useRegister } from '../../hooks/useRegister';

import type { SubmitEvent } from 'react';

export function RegisterForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const { mutate, isPending, isError, error } = useRegister();

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    mutate(
      { name, email, password },
      { onSuccess: () => navigate('/', { replace: true }) }
    );
  }
  return (
    <form onSubmit={handleSubmit}>
      <Stack gap="md">
        <AppTextInput
          label="Name"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.currentTarget.value)}
          rightSection={<IconUser size={18} stroke={1.5} />}
          rightSectionPointerEvents="none"
          required
        />
        <AppTextInput
          label="E-mail"
          placeholder="yourmail123@example.com"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.currentTarget.value)}
          rightSection={<IconMail size={18} stroke={1.5} />}
          rightSectionPointerEvents="none"
          required
        />
        <AppPasswordInput
          label="Password"
          placeholder="Your password"
          value={password}
          onChange={(e) => setPassword(e.currentTarget.value)}
          required
        />
        <Button type="submit" fullWidth loading={isPending}>
          Create account
        </Button>
        {isError && (
          <Text size="sm" c="red">{error.message}</Text>
        )}
      </Stack>
    </form>
  );
}