import { apiRequest } from './client';

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface RegisteredUser {
  id: string;
  name: string;
  email: string;
  status: 'unverified' | 'active' | 'blocked';
}

export function register(input: RegisterInput) {
  return apiRequest<RegisteredUser>('/auth/register', input);
}