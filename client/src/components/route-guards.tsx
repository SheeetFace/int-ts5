import { Center, Loader } from '@mantine/core';
import { Navigate, Outlet } from 'react-router';
import { useSession } from '../hooks/useSession';

export function RequireSession() {
  const { data, isPending } = useSession();
  if (isPending) return <Center style={{ flex: 1 }}><Loader /></Center>;
  return data ? <Outlet /> : <Navigate to="/login" replace />;
}

export function RequireGuest() {
  const { data, isPending } = useSession();
  if (isPending) return <Center style={{ flex: 1 }}><Loader /></Center>;
  return data ? <Navigate to="/" replace /> : <Outlet />;
}