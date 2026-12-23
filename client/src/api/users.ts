import { apiRequest } from './client';
import type { SessionUser } from './auth';

export interface UserRow extends SessionUser {
  lastLoginAt: string | null;
  createdAt: string;
}

export interface Result {
  affected: number;
}

export function fetchUsers() {
  return apiRequest<{ users: UserRow[] }>('/users');
}

export function blockUsers(ids: string[]) {
  return apiRequest<Result>('/users/block', { ids });
}

export function unblockUsers(ids: string[]) {
  return apiRequest<Result>('/users/unblock', { ids });
}

export function deleteUsers(ids: string[]) {
  return apiRequest<Result>('/users/delete', { ids });
}

export function deleteUnverified() {
  return apiRequest<Result>('/users/delete-unverified', {});
}