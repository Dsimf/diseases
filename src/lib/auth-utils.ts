import type { UserRole } from '@/types';

export const PAGE_ACCESS: Record<string, UserRole[]> = {
  '/login': ['guest', 'user', 'admin', 'health_official'],
  '/register': ['guest'],
  '/dashboard': ['user', 'admin', 'health_official'],
  '/report': ['user', 'admin', 'health_official'],
  '/map': ['user', 'admin', 'health_official'],
  '/analytics': ['admin', 'health_official'],
  '/alerts': ['user', 'admin', 'health_official'],
  '/admin': ['admin', 'health_official'],
  '/profile': ['user', 'admin', 'health_official'],
  '/help': ['guest', 'user', 'admin', 'health_official'],
};

export function hasAccess(userRole: UserRole, path: string): boolean {
  const allowedRoles = PAGE_ACCESS[path];
  if (!allowedRoles) return false;
  return allowedRoles.includes(userRole);
}

export function canUserAccess(userRole: UserRole, requiredRoles: UserRole[]): boolean {
  return requiredRoles.includes(userRole);
}


export function getRoleDisplayName(role: UserRole): string {
    const roleNames: Record<UserRole, string> = {
        'guest': 'Guest Access',
        'user': 'Public User',
        'health_official': 'Health Official',
        'admin': 'Administrator'
    };
    return roleNames[role] || 'Unknown Role';
}
