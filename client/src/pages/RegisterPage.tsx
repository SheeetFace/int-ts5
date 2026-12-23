import { Anchor, Group, Text } from '@mantine/core';
import { RegisterForm } from '../components/auth/RegisterForm';
import { Link } from 'react-router';
import { AuthLayout } from '../components/layout/AuthLayout';

export function RegisterPage() {
  return (
    <AuthLayout
      lead="Join to The App"
      heading="Create your account"
      footer={
        <Group justify="space-between">
          <Text size="sm" c="dimmed">
            Already have an account?{' '}
            <Anchor component={Link} to="/login" size="sm">
              Sign in
            </Anchor>
          </Text>
        </Group>
      }
    >
      <RegisterForm />
    </AuthLayout>
  );
}
