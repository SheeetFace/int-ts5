import { useState } from 'react';
import { Button, Checkbox, Stack, Text } from '@mantine/core';
import { IconMail } from '@tabler/icons-react';
import { useNavigate } from 'react-router';
import { AppTextInput } from '../ui/AppTextInput';
import { AppPasswordInput } from '../ui/AppPasswordInput';
import { useLogin } from '../../hooks/useLogin';

import type { SubmitEvent } from 'react';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);

  const navigate = useNavigate();

  const { mutate, isPending, isError, error } = useLogin();

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    mutate(
      { email, password, remember },
      { onSuccess: () => navigate('/', { replace: true }) }
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap="md">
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
        <Checkbox
          label="Remember me"
          checked={remember}
          onChange={(e) => setRemember(e.currentTarget.checked)}
        />
        <Button type="submit" fullWidth loading={isPending}>
          Sign in
        </Button>
        {isError && (
          <Text size="sm" c="red">{error.message}</Text>
        )}
      </Stack>
    </form>
  );
}