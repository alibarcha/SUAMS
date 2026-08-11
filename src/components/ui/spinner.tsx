import * as React from 'react';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';

export interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'primary' | 'white' | 'slate' | 'success';
  className?: string;
  label?: string;
}

export function Spinner({ size = 'md', variant = 'primary', className, label }: SpinnerProps) {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12',
  };

  const variants = {
    primary: 'text-blue-600 dark:text-blue-500',
    white: 'text-white',
    slate: 'text-slate-500 dark:text-slate-400',
    success: 'text-emerald-600 dark:text-emerald-500',
  };

  return (
    <div className="inline-flex items-center space-x-2">
      <Loader2 className={cn('animate-spin', sizes[size], variants[variant], className)} />
      {label && <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">{label}</span>}
    </div>
  );
}
