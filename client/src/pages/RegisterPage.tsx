import { AuthLayout } from '../components/layout/AuthLayout';
import { RegisterForm } from '../components/auth/RegisterForm';

export function RegisterPage() {
  return (
    <AuthLayout lead="Join the workspace" heading="Create your account">
      <RegisterForm />
    </AuthLayout>
  );
}