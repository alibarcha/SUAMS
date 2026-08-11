import React from 'react';
import { UserRole } from '../../types';
import { User, GraduationCap, Building2, ShieldCheck } from 'lucide-react';
import { Badge } from '../ui/badge';

interface RoleBadgeProps {
  role: UserRole;
  showIcon?: boolean;
  className?: string;
}

export const RoleBadge: React.FC<RoleBadgeProps> = ({ role, showIcon = true, className = '' }) => {
  const getRoleConfig = (userRole: UserRole) => {
    switch (userRole) {
      case 'super_admin':
        return {
          label: 'Super Admin',
          variant: 'danger' as const,
          icon: ShieldCheck,
          bgClass: 'bg-purple-100 text-purple-800 dark:bg-purple-950/80 dark:text-purple-300 border-purple-200 dark:border-purple-800',
        };
      case 'dept_admin':
        return {
          label: 'Dept Admin',
          variant: 'primary' as const,
          icon: Building2,
          bgClass: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/80 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
        };
      case 'teacher':
        return {
          label: 'Faculty',
          variant: 'success' as const,
          icon: GraduationCap,
          bgClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
        };
      case 'student':
      default:
        return {
          label: 'Student',
          variant: 'default' as const,
          icon: User,
          bgClass: 'bg-blue-100 text-blue-800 dark:bg-blue-950/80 dark:text-blue-300 border-blue-200 dark:border-blue-800',
        };
    }
  };

  const config = getRoleConfig(role);
  const IconComponent = config.icon;

  return (
    <Badge
      variant="outline"
      className={`flex items-center gap-1 font-semibold border ${config.bgClass} ${className}`}
    >
      {showIcon && <IconComponent className="w-3 h-3 shrink-0" />}
      <span>{config.label}</span>
    </Badge>
  );
};
