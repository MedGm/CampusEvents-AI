import { User } from '@/types/auth';

export const DEMO_ACCOUNTS: Array<User & { password: string }> = [
  {
    id: 'user-admin-001',
    email: 'admin@campus.ma',
    password: 'admin123',
    role: 'admin',
  },
  {
    id: 'user-student-001',
    email: 'etudiant@campus.ma',
    password: 'etudiant123',
    role: 'student',
  },
];
