import * as React from 'react';
import { cn } from '../../lib/utils';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
  icon?: React.ReactNode;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
  onHomeClick?: () => void;
}

export function Breadcrumb({ items, className, onHomeClick }: BreadcrumbProps) {
  return (
    <nav className={cn('flex items-center space-x-1.5 text-sm text-slate-500 dark:text-slate-400', className)}>
      <button
        onClick={onHomeClick}
        className="flex items-center text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer"
        title="Dashboard Home"
      >
        <Home className="w-4 h-4" />
      </button>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={index}>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            {isLast ? (
              <span className="font-semibold text-slate-900 dark:text-slate-100 flex items-center space-x-1.5">
                {item.icon && <span className="shrink-0">{item.icon}</span>}
                <span>{item.label}</span>
              </span>
            ) : (
              <button
                onClick={item.onClick}
                className="hover:text-slate-800 dark:hover:text-slate-200 transition-colors flex items-center space-x-1.5 cursor-pointer"
              >
                {item.icon && <span className="shrink-0">{item.icon}</span>}
                <span>{item.label}</span>
              </button>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
