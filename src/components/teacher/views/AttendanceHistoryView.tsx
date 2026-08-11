import React, { useState } from 'react';
import { History, Search, Download, Calendar, Filter, CheckCircle2, FileText } from 'lucide-react';
import { showToast } from '../../ui/toast';

interface HistoricLog {
  id: string;
  courseName: string;
  courseCode: string;
  section: string;
  sessionDate: string;
  timeSlot: string;
  totalStudents: number;
  presentCount: number;
  absentCount: number;
  lateCount: number;
  attendanceRate: number;
}

const HISTORIC_LOGS: HistoricLog[] = [
  {
    id: 'log-1',
    courseName: 'Data Structures & Algorithms',
    courseCode: 'CS301',
    section: 'BSCS-6A',
    sessionDate: '2026-07-22',
    timeSlot: '09:00 AM - 10:30 AM',
    totalStudents: 45,
    presentCount: 40,
    absentCount: 3,
    lateCount: 2,
    attendanceRate: 88.8,
  },
  {
    id: 'log-2',
    courseName: 'Artificial Intelligence & ML',
    courseCode: 'CS402',
    section: 'BSCS-8B',
    sessionDate: '2026-07-21',
    timeSlot: '11:00 AM - 12:30 PM',
    totalStudents: 38,
    presentCount: 34,
    absentCount: 3,
    lateCount: 1,
    attendanceRate: 89.4,
  },
  {
    id: 'log-3',
    courseName: 'Software Architecture & Design',
    courseCode: 'SE201',
    section: 'BSSE-4A',
    sessionDate: '2026-07-20',
    timeSlot: '02:00 PM - 03:30 PM',
    totalStudents: 42,
    presentCount: 33,
    absentCount: 7,
    lateCount: 2,
    attendanceRate: 78.5,
  },
  {
    id: 'log-4',
    courseName: 'Data Structures & Algorithms',
    courseCode: 'CS301',
    section: 'BSCS-6A',
    sessionDate: '2026-07-19',
    timeSlot: '09:00 AM - 10:30 AM',
    totalStudents: 45,
    presentCount: 42,
    absentCount: 2,
    lateCount: 1,
    attendanceRate: 93.3,
  },
];

export const AttendanceHistoryView: React.FC = () => {
  const [logs] = useState<HistoricLog[]>(HISTORIC_LOGS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('All Courses');

  const filtered = logs.filter((log) => {
    const matchesSearch =
      log.courseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.courseCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.section.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.sessionDate.includes(searchQuery);

    const matchesCourse = selectedCourse === 'All Courses' || log.courseCode === selectedCourse;
    return matchesSearch && matchesCourse;
  });

  const handleExportCSV = (log: HistoricLog) => {
    showToast.success('Exporting Log', `Downloading CSV record for ${log.courseCode} (${log.sessionDate})`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <History className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>Attendance Session History</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Historical logs of all past dynamic QR sessions, attendance counts, and exportable registers.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-slate-100"
          >
            <option value="All Courses">All Courses</option>
            <option value="CS301">CS301 - Data Structures</option>
            <option value="CS402">CS402 - Artificial Intelligence</option>
            <option value="SE201">SE201 - Software Architecture</option>
          </select>

          <div className="relative w-full sm:w-56">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search date or section..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
            Past Class Sessions ({filtered.length} Recorded)
          </h3>
          <span className="text-xs text-slate-400 font-mono">Synced with SUAMS Server</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-bold border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="p-3.5">Session Date</th>
                <th className="p-3.5">Course / Section</th>
                <th className="p-3.5">Time Slot</th>
                <th className="p-3.5">Present / Total</th>
                <th className="p-3.5">Attendance %</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200">
              {filtered.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition">
                  <td className="p-3.5 font-mono font-bold flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-indigo-500" />
                    <span>{log.sessionDate}</span>
                  </td>
                  <td className="p-3.5">
                    <span className="font-bold text-slate-900 dark:text-slate-100 block">
                      {log.courseName} ({log.courseCode})
                    </span>
                    <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold">
                      Section {log.section}
                    </span>
                  </td>
                  <td className="p-3.5 font-mono text-slate-500">{log.timeSlot}</td>
                  <td className="p-3.5 font-bold font-mono">
                    <span className="text-emerald-600">{log.presentCount}</span> / {log.totalStudents}
                  </td>
                  <td className="p-3.5">
                    <span
                      className={`px-2 py-0.5 rounded-md font-extrabold text-[11px] ${
                        log.attendanceRate >= 85
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {log.attendanceRate}%
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => handleExportCSV(log)}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl font-semibold transition cursor-pointer inline-flex items-center gap-1 text-[11px]"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export CSV
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
