import React from 'react';
import { BreadcrumbNav } from './BreadcrumbNav';
import { RoleBadge } from './RoleBadge';
import { useAuth } from '../../context/AuthContext';
import {
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  Calendar,
  Users,
  QrCode,
  ArrowUpRight,
  Clock,
  Sparkles,
  Download,
  Filter,
  RefreshCw,
  Award,
} from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { showToast } from '../ui/toast';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  description?: string;
  icon: React.ElementType;
  iconBg?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  trend = 'up',
  description,
  icon: Icon,
  iconBg = 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
}) => {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-2xl shadow-xs hover:shadow-md transition duration-200 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          {title}
        </span>
        <div className={`p-2.5 rounded-xl ${iconBg}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="mt-4">
        <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
          {value}
        </div>

        <div className="flex items-center justify-between mt-2">
          {change && (
            <div
              className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-md ${
                trend === 'up'
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
                  : trend === 'down'
                  ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              {trend === 'up' && <TrendingUp className="w-3 h-3" />}
              {trend === 'down' && <TrendingDown className="w-3 h-3" />}
              <span>{change}</span>
            </div>
          )}

          {description && (
            <span className="text-xs text-slate-400 dark:text-slate-500 truncate max-w-[140px]">
              {description}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

interface DashboardContentAreaProps {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}

export const DashboardContentArea: React.FC<DashboardContentAreaProps> = ({
  title = 'Dashboard Overview',
  subtitle,
  actions,
  children,
}) => {
  const { role, user } = useAuth();

  const handleExport = () => {
    showToast.success('Report Exported', 'Attendance CSV dataset compiled & downloaded.');
  };

  const handleRefresh = () => {
    showToast.info('Refreshed', 'Dashboard metrics synchronized with live portal cache.');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Header Section */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 rounded-2xl shadow-2xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
                {title}
              </h1>
              <RoleBadge role={role} />
            </div>

            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
              {subtitle || `Welcome back, ${user?.name || 'User'}! Monitor attendance analytics, live QR sessions, and section performance.`}
            </p>
          </div>

          {/* Action Toolbar */}
          <div className="flex items-center gap-2 flex-wrap shrink-0">
            {actions ? (
              actions
            ) : (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRefresh}
                  leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
                  className="text-xs"
                >
                  Refresh
                </Button>

                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleExport}
                  leftIcon={<Download className="w-3.5 h-3.5" />}
                  className="text-xs shadow-xs"
                >
                  Export Data
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Inline Mobile Breadcrumb */}
        <div className="sm:hidden pt-2 border-t border-slate-100 dark:border-slate-800">
          <BreadcrumbNav />
        </div>
      </div>

      {/* Primary Children Content or Demo Dashboard Cards if empty */}
      {children ? (
        children
      ) : (
        <div className="space-y-6">
          {/* Responsive KPI Grid: 1 col mobile, 2 col tablet, 4 col desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <StatCard
              title="Overall Attendance"
              value="88.4%"
              change="+2.3% this week"
              trend="up"
              description="Target >= 75%"
              icon={CheckCircle2}
              iconBg="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
            />

            <StatCard
              title="Enrolled Courses"
              value="6 Active"
              change="Spring 2026"
              trend="neutral"
              description="CS Department"
              icon={Users}
              iconBg="bg-blue-500/10 text-blue-600 dark:text-blue-400"
            />

            <StatCard
              title="QR Scans Logged"
              value="142"
              change="+18 today"
              trend="up"
              description="Real-time verified"
              icon={QrCode}
              iconBg="bg-purple-500/10 text-purple-600 dark:text-purple-400"
            />

            <StatCard
              title="Active QR Sessions"
              value="2 Live"
              change="Ending soon"
              trend="neutral"
              description="Geofence active"
              icon={Calendar}
              iconBg="bg-amber-500/10 text-amber-600 dark:text-amber-400"
            />
          </div>

          {/* Analytics & Activity Section (2 Col Desktop, 1 Col Mobile) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Visual Progress Chart / Card (2 Cols) */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 rounded-2xl shadow-2xs space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    Course Attendance Breakdown
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Calculated against total lectures held this semester.
                  </p>
                </div>

                <Badge variant="success" className="text-[10px]">
                  Updated 5m ago
                </Badge>
              </div>

              {/* Progress Bar List */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-slate-800 dark:text-slate-200">CS-301 Object Oriented Programming</span>
                    <span className="text-amber-600 dark:text-amber-400 font-bold">58% (At Risk)</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
                    <div className="bg-amber-500 h-2.5 rounded-full" style={{ width: '58%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-slate-800 dark:text-slate-200">CS-402 Web Engineering & Frameworks</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">94%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
                    <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: '94%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-slate-800 dark:text-slate-200">CS-204 Database Systems</span>
                    <span className="text-blue-600 dark:text-blue-400 font-bold">86%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '86%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-slate-800 dark:text-slate-200">EE-101 Basic Electronics</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">90%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
                    <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: '90%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Side Timeline / Quick Actions (1 Col) */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 rounded-2xl shadow-2xs space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-500" />
                <span>Recent Scan Activity</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-800 dark:text-slate-200">Web Engineering QR Scanned</div>
                    <div className="text-slate-500 dark:text-slate-400 text-[11px]">Lab 3 - Seat 14 • 10:15 AM</div>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800 flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-800 dark:text-slate-200">Offline Scan Enqueued</div>
                    <div className="text-slate-500 dark:text-slate-400 text-[11px]">Database Systems • 09:30 AM</div>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800 flex items-start gap-2.5">
                  <Award className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-800 dark:text-slate-200">Perfect Attendance Milestone</div>
                    <div className="text-slate-500 dark:text-slate-400 text-[11px]">Achieved 10 consecutive lectures</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
