import React from 'react';
import { User, Mail, GraduationCap, Building2, Smartphone, ShieldCheck, CheckCircle2, Award, BookOpen } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

export const StudentProfileView: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header Profile Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-2xs space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <img
            src={
              user?.avatarUrl ||
              `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(
                user?.name || 'Hamza Iqbal'
              )}`
            }
            alt={user?.name || 'Student'}
            className="w-24 h-24 rounded-full object-cover border-4 border-blue-500/20 shadow-md"
          />

          <div className="space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="px-2.5 py-0.5 bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-black uppercase rounded-full">
                BS Computer Science
              </span>
              <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-black uppercase rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Section BSCS-6A
              </span>
            </div>

            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              {user?.name || 'Hamza Iqbal'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
              Roll Number: CS-2021-145 • Reg No: 2021-SU-CS-0145
            </p>
          </div>
        </div>

        {/* Profile Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex items-center gap-3">
            <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400">Student Email</span>
              <p className="font-bold text-slate-900 dark:text-slate-100">
                {user?.email || 'hamza.iqbal@student.suams.edu.pk'}
              </p>
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex items-center gap-3">
            <Building2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400">Department</span>
              <p className="font-bold text-slate-900 dark:text-slate-100">
                Department of Computer Science
              </p>
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex items-center gap-3">
            <GraduationCap className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0" />
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400">Current Semester</span>
              <p className="font-bold text-slate-900 dark:text-slate-100">
                Semester 6 (Fall 2026)
              </p>
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex items-center gap-3">
            <Smartphone className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400">Bound Device Lock ID</span>
              <p className="font-mono font-bold text-slate-900 dark:text-slate-100 truncate">
                DEV-IMEI-8921-X90A (Bound)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Enrolled Roster */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-2xs space-y-4">
        <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-blue-600" />
          <span>Enrolled Roster Courses (5 Subjects)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 border border-slate-200/80 dark:border-slate-800 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-blue-600 dark:text-blue-400 font-bold">CSC301</span>
              <h4 className="font-bold text-slate-900 dark:text-slate-100">Data Structures & Algorithms</h4>
            </div>
            <span className="text-emerald-600 font-extrabold font-mono">92.3%</span>
          </div>

          <div className="p-3.5 border border-slate-200/80 dark:border-slate-800 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-blue-600 dark:text-blue-400 font-bold">CSC302</span>
              <h4 className="font-bold text-slate-900 dark:text-slate-100">Web Engineering</h4>
            </div>
            <span className="text-emerald-600 font-extrabold font-mono">81.8%</span>
          </div>

          <div className="p-3.5 border border-slate-200/80 dark:border-slate-800 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-rose-600 font-bold">CSC201</span>
              <h4 className="font-bold text-slate-900 dark:text-slate-100">Object Oriented Programming</h4>
            </div>
            <span className="text-rose-600 font-extrabold font-mono">58.3%</span>
          </div>

          <div className="p-3.5 border border-slate-200/80 dark:border-slate-800 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-amber-600 font-bold">MTH202</span>
              <h4 className="font-bold text-slate-900 dark:text-slate-100">Linear Algebra</h4>
            </div>
            <span className="text-amber-600 font-extrabold font-mono">76.0%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
