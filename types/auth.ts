export type UserRole = 'admin' | 'student';

export interface User {
  id: string;
  email: string;
  role: UserRole;
}

export interface Session {
  userId: string;
  role: UserRole;
  email: string;
  loggedInAt: string; // ISO 8601
}
