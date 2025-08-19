"use client";

import React, { createContext, useState, ReactNode, useEffect } from 'react';
import type { User, UserRole, Alert, SymptomReport } from '@/types';
import { usePathname, useRouter } from 'next/navigation';
import { DetectOutbreakOutput, detectOutbreak } from '@/ai/flows/detect-outbreak';

const demoAccounts = {
  'user@demo.com': { role: 'user' as UserRole, name: 'John Doe', password: 'password' },
  'health@demo.com': { role: 'health_official' as UserRole, name: 'Dr. Sarah Johnson', password: 'password' },
  'admin@demo.com': { role: 'admin' as UserRole, name: 'Admin User', password: 'password' },
};

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => boolean;
  logout: () => void;
  register: (name: string, email: string, role: UserRole) => void;
  alerts: Alert[];
  addAlerts: (reports: SymptomReport[]) => Promise<DetectOutbreakOutput>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('healthpulse-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Could not parse user from localStorage", error)
    } finally {
      setLoading(false);
    }
  }, []);
  
  useEffect(() => {
    if (!loading && !user && !['/login', '/register'].includes(pathname)) {
        router.push('/login');
    }
    if (!loading && user && ['/login', '/register'].includes(pathname)) {
        router.push('/dashboard');
    }
  }, [user, loading, pathname, router]);

  const login = (email: string, pass: string): boolean => {
    const account = demoAccounts[email as keyof typeof demoAccounts];
    if (account && account.password === pass) {
      const newUser: User = {
        isLoggedIn: true,
        email,
        name: account.name,
        role: account.role,
      };
      localStorage.setItem('healthpulse-user', JSON.stringify(newUser));
      setUser(newUser);
      router.push('/dashboard');
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('healthpulse-user');
    setUser(null);
    setAlerts([]);
    router.push('/login');
  };

  const register = (name: string, email: string, role: UserRole) => {
    const newUser: User = { isLoggedIn: true, name, email, role };
    localStorage.setItem('healthpulse-user', JSON.stringify(newUser));
    setUser(newUser);
    router.push('/dashboard');
  }

  const addAlerts = async (reports: SymptomReport[]) => {
    const newOutbreaks = await detectOutbreak(reports);
    if(newOutbreaks && newOutbreaks.length > 0) {
        const newAlerts: Alert[] = newOutbreaks.map(o => ({
            ...o,
            id: crypto.randomUUID(),
            timestamp: new Date()
        }));
        setAlerts(prev => [...newAlerts, ...prev]);
    }
    return newOutbreaks;
  };


  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register, alerts, addAlerts }}>
      {children}
    </AuthContext.Provider>
  );
};
