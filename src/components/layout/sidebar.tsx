"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Hospital,
  LayoutDashboard,
  FilePenLine,
  Map,
  LineChart,
  Siren,
  Settings,
  User,
  HelpCircle,
  LogOut,
  UserPlus,
  LogIn,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';
import { hasAccess } from '@/lib/auth-utils';
import { Button } from '../ui/button';
import { UserStatus } from './user-status';
import { useIsMobile } from '@/hooks/use-mobile';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';

const navItems = [
  { href: '/login', icon: LogIn, label: 'Login', roles: ['guest'] },
  { href: '/register', icon: UserPlus, label: 'Register', roles: ['guest'] },
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', roles: ['user', 'health_official', 'admin'] },
  { href: '/report', icon: FilePenLine, label: 'Report Symptoms', roles: ['user', 'health_official', 'admin'] },
  { href: '/map', icon: Map, label: 'Outbreak Map', roles: ['user', 'health_official', 'admin'] },
  { href: '/analytics', icon: LineChart, label: 'Analytics', roles: ['health_official', 'admin'] },
  { href: '/alerts', icon: Siren, label: 'Alerts', roles: ['user', 'health_official', 'admin'] },
  { href: '/admin', icon: Settings, label: 'Admin Panel', roles: ['health_official', 'admin'] },
  { href: '/profile', icon: User, label: 'Profile', roles: ['user', 'health_official', 'admin'] },
  { href: '/help', icon: HelpCircle, label: 'Help & Support', roles: ['guest', 'user', 'health_official', 'admin'] },
];

function SidebarContent() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const currentUserRole = user?.role || 'guest';

  return (
    <div className="flex flex-col h-full card-gradient text-white border-r border-white/10">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 accent-gradient rounded-xl flex items-center justify-center shadow-lg">
            <Hospital className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white neon-text">HealthPulse</h1>
            <p className="text-xs text-blue-200">AI Detection System</p>
          </div>
        </div>
        <UserStatus />
      </div>

      <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isVisible = hasAccess(currentUserRole, item.href);
          
          if (!isVisible) return null;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center space-x-3 p-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-all',
                pathname === item.href && 'bg-primary/20 border-l-4 border-primary text-white'
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {user?.isLoggedIn && (
        <div className="p-4 mt-auto">
          <Button onClick={logout} variant="ghost" className="w-full justify-start space-x-3 p-3 text-red-300 hover:text-red-200 hover:bg-red-500/10">
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </Button>
        </div>
      )}
    </div>
  );
}


export function Sidebar() {
    const isMobile = useIsMobile();

    if (isMobile) {
        return (
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="lg:hidden fixed top-4 left-4 z-50 card-gradient border border-white/10">
                        <LayoutDashboard className="h-5 w-5 text-white" />
                        <span className="sr-only">Toggle Menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="p-0 w-64 border-none">
                    <SidebarContent />
                </SheetContent>
            </Sheet>
        );
    }

    return (
        <div className="fixed left-0 top-0 h-full w-64 z-40 hidden lg:block">
            <SidebarContent />
        </div>
    );
}
