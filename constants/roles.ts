import { UserRole } from '@/types/auth';

export const ROLES: Record<string, UserRole> = {
  ADMIN: 'admin',
  STUDENT: 'student',
} as const;
