import React, { useState } from 'react';
import {
  Users,
  GraduationCap,
  Activity,
  Percent,
  BookOpen,
  AlertTriangle,
  UserPlus,
  UserCheck,
  FileText,
  Send,
  Building2,
  Settings,
  Shield,
  Plus
} from 'lucide-react';
import { DEPARTMENT_STATS, LOW_ATTENDANCE_ALERTS } from '../../data/dummyData';
import { useUIStore } from '../../store/useUIStore';
import { useAuth } from '../../context/AuthContext';

import { DepartmentsView } from './views/DepartmentsView';
import { ProgramsView } from './views/ProgramsView';
import { SemestersView } from './views/SemestersView';
import { CoursesView } from './views/CoursesView';
import { TeachersView } from './views/TeachersView';
import { StudentsView } from './views/StudentsView';
import { ClassroomsView } from './views/ClassroomsView';
import { SectionsView } from './views/SectionsView';
import { ReportsView } from './views/ReportsView';
import { AnalyticsView } from './views/AnalyticsView';
import { SettingsView } from './views/SettingsView';
import { DeptAdminsView } from './views/DeptAdminsView';

export const AdminDashboard: React.FC = () => {
  const { user, role } = useAuth();
  const isDeptAdmin = role === 'dept_admin';
  const userDept = isDeptAdmin ? (user?.departmentName || 'Computer Science') : null;

  const activeTab = useUIStore((state) => state.activeTab);
  const setActiveTab = useUIStore((state) => state.setActiveTab);
  const [alerts] = useState(LOW_ATTENDANCE_ALERTS);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const triggerQuickAction = (actionName: string) => {
    setActionMessage(`Quick Action Executed: ${actionName}`);
    setTimeout(() => setActionMessage(null), 3000);
  };

  if (activeTab === 'dept_admins') return <DeptAdminsView />;
  if (activeTab === 'departments') return <DepartmentsView />;
  if (activeTab === 'programs') return <ProgramsView />;
  if (activeTab === 'semesters') return <SemestersView />;
  if (activeTab === 'courses') return <CoursesView />;
  if (activeTab === 'teachers') return <TeachersView />;
  if (activeTab === 'students') return <StudentsView />;
  if (activeTab === 'sections') return <SectionsView />;
  if (activeTab === 'classrooms') return <ClassroomsView />;
  if (activeTab === 'reports') return <ReportsView />;
  if (activeTab === 'analytics') return <AnalyticsView />;
  if (activeTab === 'settings') return <SettingsView />;

  const displayDeptStats = isDeptAdmin
    ? DEPARTMENT_STATS.filter((d) => d.department.toLowerCase().includes(userDept!.toLowerCase()) || userDept!.toLowerCase().includes(d.department.toLowerCase()))
    : DEPARTMENT_STATS;

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6 font-sans">
      {/* Header & Section Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {isDeptAdmin ? `Department Overview — ${userDept}` : 'Dashboard Overview'}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {isDeptAdmin
              ? `Real-time attendance, course statistics, and faculty directory for ${userDept}.`
              : 'Real-time attendance and academic metrics across all university departments.'}
          </p>
        </div>
      </div>

      {actionMessage && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs rounded-2xl font-medium animate-fade-in flex items-center justify-between">
          <span>{actionMessage}</span>
          <span className="font-mono text-[10px] text-emerald-600">SUAMS REST API 200 OK</span>
        </div>
      )}

      {/* 5 Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {/* Card 1 */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <Building2 className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
              {isDeptAdmin ? 'Scope' : 'Active'}
            </span>
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">
              {isDeptAdmin ? 'Department' : 'Total Departments'}
            </div>
            <div className="text-base font-extrabold text-slate-900 mt-0.5 truncate">
              {isDeptAdmin ? userDept : '5'}
            </div>
          </div>
        </div>

        {/* Card 2: Total Teachers */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
              <GraduationCap className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded-md">
              Faculty
            </span>
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Department Teachers</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-0.5">
              {isDeptAdmin ? '18' : '48'}
            </div>
          </div>
        </div>

        {/* Card 3: Total Students */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
              <Users className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
              Enrolled
            </span>
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Total Students</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-0.5">
              {isDeptAdmin ? '450' : '1,250'}
            </div>
          </div>
        </div>

        {/* Card 4: Overall Attendance Percentage */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-purple-50 text-purple-600 rounded-xl">
              <Percent className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
              Avg
            </span>
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Attendance Rate</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-0.5">
              {isDeptAdmin ? '88.5%' : '76.8%'}
            </div>
          </div>
        </div>

        {/* Card 5: Active Users / Defaulters */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
              <Activity className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-bold text-emerald-600 bg-emerald-100/80 px-2 py-0.5 rounded-full animate-pulse">
              Active
            </span>
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Active Courses</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-0.5">
              {isDeptAdmin ? '8' : '24'}
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Department Attendance Rates + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Department Attendance Rates */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                {isDeptAdmin ? `${userDept} Attendance Benchmarks` : 'Department Attendance Rates'}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Current semester average attendance breakdown</p>
            </div>
            <button
              onClick={() => setActiveTab('reports')}
              className="text-xs text-slate-600 hover:text-blue-600 border border-slate-200 px-3 py-1.5 rounded-xl font-medium transition cursor-pointer"
            >
              View Full Report
            </button>
          </div>

          <div className="space-y-5">
            {(displayDeptStats.length > 0 ? displayDeptStats : DEPARTMENT_STATS).map((dept) => (
              <div key={dept.code} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-700">{dept.department}</span>
                  <span className="text-slate-900 font-bold">{dept.rate}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${dept.rate}%`,
                      backgroundColor: dept.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Quick Actions Grid */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              {isDeptAdmin ? 'Department Management' : 'Super Admin Actions'}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setActiveTab('teachers')}
                className="flex flex-col items-center justify-center p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-indigo-50 hover:border-indigo-300 text-slate-700 hover:text-indigo-600 transition group cursor-pointer"
              >
                <GraduationCap className="w-6 h-6 text-indigo-600 mb-2 group-hover:scale-110 transition" />
                <span className="text-xs font-semibold text-center">Manage Faculty</span>
              </button>

              <button
                onClick={() => setActiveTab('students')}
                className="flex flex-col items-center justify-center p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-blue-50 hover:border-blue-300 text-slate-700 hover:text-blue-600 transition group cursor-pointer"
              >
                <Users className="w-6 h-6 text-blue-600 mb-2 group-hover:scale-110 transition" />
                <span className="text-xs font-semibold text-center">Manage Students</span>
              </button>

              <button
                onClick={() => setActiveTab('courses')}
                className="flex flex-col items-center justify-center p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-purple-50 hover:border-purple-300 text-slate-700 hover:text-purple-600 transition group cursor-pointer"
              >
                <BookOpen className="w-6 h-6 text-purple-600 mb-2 group-hover:scale-110 transition" />
                <span className="text-xs font-semibold text-center">Course Catalog</span>
              </button>

              <button
                onClick={() => setActiveTab('reports')}
                className="flex flex-col items-center justify-center p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-emerald-50 hover:border-emerald-300 text-slate-700 hover:text-emerald-600 transition group cursor-pointer"
              >
                <FileText className="w-6 h-6 text-emerald-600 mb-2 group-hover:scale-110 transition" />
                <span className="text-xs font-semibold text-center">Dept Reports</span>
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 mt-6">
            <div className="text-xs font-bold text-slate-700 mb-2">
              {isDeptAdmin ? 'Department Admin Authority' : 'Super Admin System Control'}
            </div>
            <div className="text-xs text-slate-500">
              {isDeptAdmin
                ? `Authorized to provision student accounts, assign faculty, monitor section attendance, and generate reports for ${userDept}.`
                : 'Configure attendance rules, university branding, academic sessions, and maintain database backups & system security logs.'}
            </div>
          </div>
        </div>
      </div>

      {/* Low Attendance Alerts List */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-slate-900">Low Attendance Alerts</h3>
            <span className="bg-rose-500 text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
              {alerts.length} Total
            </span>
          </div>
          <button
            onClick={() => triggerQuickAction('Notify All At-Risk Students')}
            className="text-xs bg-rose-50 text-rose-600 hover:bg-rose-100 px-3 py-1.5 rounded-xl font-semibold transition"
          >
            Broadcast Warning Emails
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {alerts.map((alertItem) => (
            <div key={alertItem.id} className="py-3 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-rose-50 text-rose-600 rounded-xl">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-800">
                    {alertItem.studentName} <span className="text-slate-400 font-normal">({alertItem.rollNumber})</span>
                  </div>
                  <div className="text-slate-500">{alertItem.courseName} ({alertItem.courseCode})</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="font-extrabold text-rose-600 text-sm">{alertItem.attendanceRate}%</div>
                  <div className="text-[10px] text-slate-400">Target: {alertItem.threshold}%</div>
                </div>
                <button
                  onClick={() => triggerQuickAction(`Send individual alert to ${alertItem.studentName}`)}
                  className="p-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-600 transition"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
