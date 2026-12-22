import { apiRequest } from "./client";

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface RegisteredUser {
  id: string;
  email: string;
}

export function register(input: RegisterInput) {
  return apiRequest<RegisteredUser>('/test-register', input);
}