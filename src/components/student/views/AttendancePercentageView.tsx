import React from 'react';
import { Percent, AlertTriangle, CheckCircle2, TrendingUp, BookOpen, ShieldAlert, Award } from 'lucide-react';

interface CoursePercentage {
  code: string;
  name: string;
  teacher: string;
  attended: number;
  total: number;
  rate: number;
  status: 'Safe' | 'Warning' | 'Critical';
  classesNeededFor75?: number;
}

const COURSES_PERCENTAGE_DATA: CoursePercentage[] = [
  {
    code: 'CSC301',
    name: 'Data Structures & Algorithms',
    teacher: 'Dr. Fatima Khan',
    attended: 24,
    total: 26,
    rate: 92.3,
    status: 'Safe',
  },
  {
    code: 'CSC302',
    name: 'Web Engineering',
    teacher: 'Prof. Tariq Mahmood',
    attended: 18,
    total: 22,
    rate: 81.8,
    status: 'Safe',
  },
  {
    code: 'CSC201',
    name: 'Object Oriented Programming',
    teacher: 'Dr. Ali Ahmed',
    attended: 14,
    total: 24,
    rate: 58.3,
    status: 'Critical',
    classesNeededFor75: 6,
  },
  {
    code: 'MTH202',
    name: 'Linear Algebra & Differential Equations',
    teacher: 'Prof. Saima Usman',
    attended: 19,
    total: 25,
    rate: 76.0,
    status: 'Warning',
    classesNeededFor75: 1,
  },
  {
    code: 'ENG101',
    name: 'Technical & Business Writing',
    teacher: 'Ms. Ayesha Siddiqui',
    attended: 20,
    total: 22,
    rate: 90.9,
    status: 'Safe',
  },
];

export const AttendancePercentageView: React.FC = () => {
  const overallRate = 79.8;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Percent className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>Course Attendance Percentage & Exam Eligibility</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Track your course-by-course percentage against the university's mandatory 75% final exam rule.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-indigo-50 dark:bg-indigo-950/60 px-4 py-2 rounded-xl border border-indigo-200/60 dark:border-indigo-900/50">
          <Award className="w-4 h-4 text-indigo-600" />
          <span className="text-xs font-extrabold text-indigo-900 dark:text-indigo-200">
            Overall CGPA Eligibility: Eligible
          </span>
        </div>
      </div>

      {/* Critical Alert Banner if any course is below 75% */}
      <div className="p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 text-rose-900 dark:text-rose-100 rounded-2xl flex items-start gap-3 shadow-2xs">
        <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
            Short Attendance Penalty Warning
          </h4>
          <p className="text-xs text-rose-800 dark:text-rose-200 leading-relaxed">
            Your attendance in <span className="font-bold">CSC201 - Object Oriented Programming</span> is currently at{' '}
            <span className="font-bold text-rose-600 dark:text-rose-400">58.3%</span>. You must attend at least{' '}
            <span className="font-extrabold underline">6 consecutive lectures</span> without absence to reach the 75% exam cutoff.
          </p>
        </div>
      </div>

      {/* Overall Progress Gauge Card */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xs grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        <div className="space-y-2 text-center md:text-left">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Semester Average</span>
          <div className="text-4xl font-black text-slate-900 dark:text-slate-100">{overallRate}%</div>
          <p className="text-xs text-emerald-600 font-bold flex items-center justify-center md:justify-start gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +4.8% above 75% university requirement
          </p>
        </div>

        <div className="md:col-span-2 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-slate-600 dark:text-slate-300">Minimum Exam Cutoff Marker</span>
            <span className="text-indigo-600 dark:text-indigo-400">75.0% Required</span>
          </div>

          <div className="relative w-full bg-slate-100 dark:bg-slate-800 h-4 rounded-full overflow-hidden p-0.5 border border-slate-200 dark:border-slate-700">
            {/* 75% Threshold Vertical Marker */}
            <div className="absolute left-[75%] top-0 bottom-0 w-0.5 bg-rose-500 z-10" title="75% Minimum Threshold" />

            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full rounded-full transition-all duration-700"
              style={{ width: `${overallRate}%` }}
            />
          </div>

          <p className="text-[11px] text-slate-400">
            *Note: Falling below 75% automatically triggers an academic notice to your Department Head.
          </p>
        </div>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {COURSES_PERCENTAGE_DATA.map((cls) => (
          <div
            key={cls.code}
            className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400">{cls.code}</span>
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase ${
                    cls.status === 'Safe'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : cls.status === 'Warning'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                  }`}
                >
                  {cls.status}
                </span>
              </div>

              <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm leading-snug">{cls.name}</h3>
              <p className="text-xs text-slate-400">{cls.teacher}</p>
            </div>

            {/* Attendance Progress & Fraction */}
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs font-mono font-bold">
                <span className="text-slate-500">
                  {cls.attended} / {cls.total} Attended
                </span>
                <span
                  className={
                    cls.rate >= 75 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                  }
                >
                  {cls.rate}%
                </span>
              </div>

              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    cls.rate >= 85 ? 'bg-emerald-500' : cls.rate >= 75 ? 'bg-amber-500' : 'bg-rose-500'
                  }`}
                  style={{ width: `${cls.rate}%` }}
                />
              </div>

              {cls.classesNeededFor75 && (
                <div className="p-2 bg-rose-50 dark:bg-rose-950/30 rounded-xl text-[11px] text-rose-700 dark:text-rose-300 font-bold flex items-center gap-1.5 mt-2">
                  <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>Must attend next {cls.classesNeededFor75} classes to reach 75%</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
