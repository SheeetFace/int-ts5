import { Anchor, Group, Text } from '@mantine/core';
import { Link } from 'react-router';
import { AuthLayout } from '../components/layout/AuthLayout';
import { LoginForm } from '../components/auth/LoginForm';

export function LoginPage() {
  return (
    <AuthLayout
      lead="Start your journey"
      heading="Sign in to The App"
      footer={
        <Group justify="space-between">
          <Text size="sm" c="dimmed">
            Don't have an account?{' '}
            <Anchor component={Link} to="/register" size="sm">
              Sign up
            </Anchor>
          </Text>
          <Anchor component={Link} to="/" size="sm">
            Forgot password?
          </Anchor>
        </Group>
      }
    >
      <LoginForm />
    </AuthLayout>
  );
}
