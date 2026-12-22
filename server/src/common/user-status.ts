export type UserStatus = 'unverified' | 'active' | 'blocked';

export function statusOf(user: { isBlocked: boolean; emailVerifiedAt: Date | null }): UserStatus {
  if (user.isBlocked) return 'blocked';
  return user.emailVerifiedAt ? 'active' : 'unverified';
}