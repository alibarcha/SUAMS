import React, { useState } from 'react';
import { FileBarChart, Download, AlertTriangle, FileText, TrendingUp, CheckCircle2 } from 'lucide-react';
import { showToast } from '../../ui/toast';

export const TeacherReportsView: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState('CS301');

  const handleExportCSV = () => {
    showToast.success('Export Started', 'Course attendance CSV file downloading...');
  };

  const handleExportPDF = () => {
    showToast.success('PDF Generated', 'Official course attendance report generated.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <FileBarChart className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <span>Teacher Course Reports & Analytics</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Student attendance averages, exam eligibility shortfalls (&lt;75%), and official grade sheets.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-semibold transition cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={handleExportPDF}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-semibold shadow-xs transition cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>Generate PDF</span>
          </button>
        </div>
      </div>

      {/* Course Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-2">
          <span className="text-xs font-semibold text-slate-400">Class Attendance Average</span>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">86.4%</div>
          <p className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +2.1% higher than department benchmark
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-2">
          <span className="text-xs font-semibold text-slate-400">Students At Risk (&lt;75%)</span>
          <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">3 Students</div>
          <p className="text-[10px] text-slate-400">Warning notifications dispatched</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-2">
          <span className="text-xs font-semibold text-slate-400">Total Lectures Held</span>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">28 / 32</div>
          <p className="text-[10px] text-slate-400">Semester 87.5% progress</p>
        </div>
      </div>

      {/* Defaulter / At Risk Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs overflow-hidden space-y-3 p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span>Short Attendance Alert List (&lt;75% Threshold)</span>
          </h3>
          <span className="text-xs text-rose-600 dark:text-rose-400 font-bold">
            Needs Academic Warning
          </span>
        </div>

        <div className="overflow-x-auto border border-slate-100 dark:border-slate-800 rounded-xl">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-bold border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="p-3">Student Name</th>
                <th className="p-3">Roll Number</th>
                <th className="p-3">Attended / Total</th>
                <th className="p-3">Current %</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200">
              <tr>
                <td className="p-3 font-bold">Usman Ali</td>
                <td className="p-3 font-mono text-slate-500">CS-2021-112</td>
                <td className="p-3 font-mono">19 / 28</td>
                <td className="p-3 font-extrabold text-rose-600">67.8%</td>
                <td className="p-3">
                  <span className="px-2 py-0.5 bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 font-bold text-[10px] rounded-md">
                    Ineligible For Final Exam
                  </span>
                </td>
              </tr>
              <tr>
                <td className="p-3 font-bold">Bilal Hassan</td>
                <td className="p-3 font-mono text-slate-500">CS-2021-078</td>
                <td className="p-3 font-mono">20 / 28</td>
                <td className="p-3 font-extrabold text-amber-600">71.4%</td>
                <td className="p-3">
                  <span className="px-2 py-0.5 bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-bold text-[10px] rounded-md">
                    Borderline Warning
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
