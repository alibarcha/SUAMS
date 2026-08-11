import { UserRole } from '../types';

export interface NavItem {
  id: string;
  label: string;
  iconName: string;
  path: string;
  roles: UserRole[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    iconName: 'LayoutDashboard',
    path: '/dashboard',
    roles: ['student', 'teacher', 'dept_admin', 'super_admin'],
  },
  {
    id: 'scanner',
    label: 'QR Scanner',
    iconName: 'QrCode',
    path: '/student/scan',
    roles: ['student'],
  },
  {
    id: 'courses',
    label: 'Courses Management',
    iconName: 'BookOpen',
    path: '/admin/courses',
    roles: ['dept_admin'],
  },
  {
    id: 'classrooms',
    label: 'Classrooms Management',
    iconName: 'Building',
    path: '/admin/classrooms',
    roles: ['dept_admin'],
  },
  {
    id: 'session-generator',
    label: 'Active QR Session',
    iconName: 'QrCode',
    path: '/teacher/session',
    roles: ['teacher'],
  },
  {
    id: 'department',
    label: 'Department Overview',
    iconName: 'Building2',
    path: '/admin/department',
    roles: ['dept_admin', 'super_admin'],
  },
  {
    id: 'users',
    label: 'User Management',
    iconName: 'Users',
    path: '/admin/users',
    roles: ['dept_admin'],
  },
  {
    id: 'audit-logs',
    label: 'Audit & Compliance',
    iconName: 'ShieldCheck',
    path: '/admin/logs',
    roles: ['dept_admin', 'super_admin'],
  },
  {
    id: 'docs',
    label: 'SRS & Documentation',
    iconName: 'FileText',
    path: '/docs',
    roles: ['student', 'teacher', 'dept_admin', 'super_admin'],
  },
];
