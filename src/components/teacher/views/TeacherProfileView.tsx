import React from 'react';
import { User, Mail, Shield, BookOpen, Clock, Building, Award, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

export const TeacherProfileView: React.FC = () => {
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
                user?.name || 'Dr. Fatima Khan'
              )}`
            }
            alt={user?.name || 'Faculty Member'}
            className="w-24 h-24 rounded-full object-cover border-4 border-blue-500/20 shadow-md"
          />

          <div className="space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="px-2.5 py-0.5 bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-black uppercase rounded-full">
                Associate Professor
              </span>
              <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-black uppercase rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Active Faculty
              </span>
            </div>

            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              {user?.name || 'Dr. Fatima Khan'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Department of Computer Science • Faculty ID: FAC-CS-2018-04
            </p>
          </div>
        </div>

        {/* Profile Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex items-center gap-3">
            <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400">Official Email</span>
              <p className="font-bold text-slate-900 dark:text-slate-100">
                {user?.email || 'fatima.khan@suams.edu.pk'}
              </p>
            </div>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex items-center gap-3">
            <Building className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400">Office Room</span>
              <p className="font-bold text-slate-900 dark:text-slate-100">
                Room 304, Academic Block A
              </p>
            </div>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex items-center gap-3">
            <Clock className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0" />
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400">Office Hours</span>
              <p className="font-bold text-slate-900 dark:text-slate-100">
                Mon - Thu (01:00 PM - 03:00 PM)
              </p>
            </div>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex items-center gap-3">
            <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400">Specialization</span>
              <p className="font-bold text-slate-900 dark:text-slate-100">
                Data Structures, Machine Learning
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Assigned Courses List */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-2xs space-y-4">
        <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-blue-600" />
          <span>Assigned Teaching Courses (Fall 2026)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 border border-slate-200/80 dark:border-slate-800 rounded-2xl space-y-1">
            <span className="text-blue-600 dark:text-blue-400 font-bold">CS301 • Section BSCS-6A</span>
            <h4 className="font-bold text-slate-900 dark:text-slate-100">Data Structures & Algorithms</h4>
            <p className="text-slate-400 text-[11px]">45 Enrolled Students • CS Lab 01</p>
          </div>

          <div className="p-4 border border-slate-200/80 dark:border-slate-800 rounded-2xl space-y-1">
            <span className="text-indigo-600 dark:text-indigo-400 font-bold">CS402 • Section BSCS-8B</span>
            <h4 className="font-bold text-slate-900 dark:text-slate-100">Artificial Intelligence & ML</h4>
            <p className="text-slate-400 text-[11px]">38 Enrolled Students • AI Lab</p>
          </div>
        </div>
      </div>
    </div>
  );
};
