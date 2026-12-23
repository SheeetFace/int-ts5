export type UserStatus = 'unverified' | 'active' | 'blocked';

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
}

export function statusOf(user: { isBlocked: boolean; emailVerifiedAt: Date | null }): UserStatus {
  if (user.isBlocked) return 'blocked';
  return user.emailVerifiedAt ? 'active' : 'unverified';
}