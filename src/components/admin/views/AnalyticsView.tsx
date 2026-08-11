import React from 'react';
import { BarChart3, TrendingUp, Users, AlertTriangle, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>Attendance Analytics & Insights</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time charts, departmental attendance trends, geofence verify success rates, and biometric logs.
          </p>
        </div>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Average Attendance</span>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 p-1 rounded-md flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> +2.4%
            </span>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">82.4%</div>
          <p className="text-[10px] text-slate-400">University-wide average this month</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Geofence Success</span>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 p-1 rounded-md flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> 98.2%
            </span>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">98.2%</div>
          <p className="text-[10px] text-slate-400">Verified inside campus classroom radius</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Flagged Attempts</span>
            <span className="text-xs font-bold text-rose-600 bg-rose-50 dark:bg-rose-950 p-1 rounded-md flex items-center">
              <ArrowDownRight className="w-3.5 h-3.5" /> -12%
            </span>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">14</div>
          <p className="text-[10px] text-slate-400">Proxy/distance mismatch alerts</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Sessions Conducted</span>
            <span className="text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-950 p-1 rounded-md">
              142 Active
            </span>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">428</div>
          <p className="text-[10px] text-slate-400">Total QR sessions held this week</p>
        </div>
      </div>

      {/* Visual Bars Breakdown */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4">
        <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">
          Departmental Attendance Comparison
        </h3>

        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-700 dark:text-slate-300">Computer Science</span>
              <span className="text-blue-600 dark:text-blue-400">86.5%</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full rounded-full" style={{ width: '86.5%' }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-700 dark:text-slate-300">Electrical Engineering</span>
              <span className="text-indigo-600 dark:text-indigo-400">81.0%</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
              <div className="bg-indigo-600 h-full rounded-full" style={{ width: '81.0%' }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-700 dark:text-slate-300">Business Administration</span>
              <span className="text-purple-600 dark:text-purple-400">79.2%</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
              <div className="bg-purple-600 h-full rounded-full" style={{ width: '79.2%' }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-700 dark:text-slate-300">Software Engineering</span>
              <span className="text-emerald-600 dark:text-emerald-400">88.4%</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
              <div className="bg-emerald-600 h-full rounded-full" style={{ width: '88.4%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
