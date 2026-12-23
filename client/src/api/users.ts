import { apiRequest } from './client';
import type { SessionUser } from './auth';

export interface UserRow extends SessionUser {
  lastLoginAt: string | null;
  createdAt: string;
}

export function fetchUsers() {
  return apiRequest<{ users: UserRow[] }>('/users');
}