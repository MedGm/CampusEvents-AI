import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { router } from 'expo-router';
import { Session } from '@/types/auth';
import { DEMO_ACCOUNTS } from '@/constants/demoAccounts';
import { initDatabase } from '@/database/init';
import { seedDatabase } from '@/database/seed';
import { saveSession, loadSession, clearSession } from '@/database/session';

interface AuthContextValue {
  session: Session | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function bootstrap() {
      await initDatabase();
      await seedDatabase();
      const stored = await loadSession();
      setSession(stored);
      setLoading(false);
    }
    bootstrap();
  }, []);

  async function login(email: string, password: string): Promise<boolean> {
    const account = DEMO_ACCOUNTS.find(
      (a) => a.email === email && a.password === password
    );
    if (!account) return false;

    const newSession: Session = {
      userId: account.id,
      role: account.role,
      email: account.email,
      loggedInAt: new Date().toISOString(),
    };
    await saveSession(newSession);
    setSession(newSession);

    if (account.role === 'admin') {
      router.replace('/(admin)/events');
    } else {
      router.replace('/(student)/events');
    }
    return true;
  }

  async function logout() {
    await clearSession();
    setSession(null);
    router.replace('/login');
  }

  return (
    <AuthContext.Provider value={{ session, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used within AuthProvider');
  return ctx;
}
