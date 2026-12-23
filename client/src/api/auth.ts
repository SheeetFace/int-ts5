import { apiRequest } from './client';

type UserStatus ='unverified' | 'active' | 'blocked';

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface RegisteredUser {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
}

export interface LoginInput {
  email: string;
  password: string;
  remember: boolean;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
}

export function register(input: RegisterInput) {
  return apiRequest<RegisteredUser>('/auth/register', input);
}

export function login(input: LoginInput) {
  return apiRequest<SessionUser>('/auth/login', input);
}

export function getSession() {
  return apiRequest<SessionUser>('/auth/session');
}

export function signOut() {
  return apiRequest<void>('/auth/sign-out', {});
}