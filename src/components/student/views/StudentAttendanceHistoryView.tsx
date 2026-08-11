import React, { useState } from 'react';
import { History, Search, Calendar, Download, CheckCircle2, Clock, MapPin, Filter, FileSpreadsheet } from 'lucide-react';
import { showToast } from '../../ui/toast';

interface StudentHistoryRecord {
  id: string;
  courseCode: string;
  courseName: string;
  sessionDate: string;
  timeSlot: string;
  roomNumber: string;
  teacherName: string;
  status: 'Present' | 'Late' | 'Absent';
  verificationMethod: 'Dynamic QR (GPS)' | 'Offline Sync' | 'Teacher Override';
}

const HISTORIC_STUDENT_LOGS: StudentHistoryRecord[] = [
  {
    id: 'slog-1',
    courseCode: 'CS301',
    courseName: 'Data Structures & Algorithms',
    sessionDate: '2026-07-23',
    timeSlot: '09:00 AM - 10:30 AM',
    roomNumber: 'CS Lab 01',
    teacherName: 'Dr. Fatima Khan',
    status: 'Present',
    verificationMethod: 'Dynamic QR (GPS)',
  },
  {
    id: 'slog-2',
    courseCode: 'CS101',
    courseName: 'Introduction to Programming',
    sessionDate: '2026-07-23',
    timeSlot: '08:00 AM - 09:00 AM',
    roomNumber: 'CS Lab 03',
    teacherName: 'Prof. Tariq Mahmood',
    status: 'Present',
    verificationMethod: 'Dynamic QR (GPS)',
  },
  {
    id: 'slog-3',
    courseCode: 'CS402',
    courseName: 'Artificial Intelligence & ML',
    sessionDate: '2026-07-22',
    timeSlot: '11:00 AM - 12:30 PM',
    roomNumber: 'AI Innovation Lab',
    teacherName: 'Dr. Fatima Khan',
    status: 'Present',
    verificationMethod: 'Offline Sync',
  },
  {
    id: 'slog-4',
    courseCode: 'SE201',
    courseName: 'Software Architecture & Design',
    sessionDate: '2026-07-21',
    timeSlot: '02:00 PM - 03:30 PM',
    roomNumber: 'CS Hall 102',
    teacherName: 'Engr. Sarah Ahmed',
    status: 'Absent',
    verificationMethod: 'Teacher Override',
  },
  {
    id: 'slog-5',
    courseCode: 'CS301',
    courseName: 'Data Structures & Algorithms',
    sessionDate: '2026-07-20',
    timeSlot: '09:00 AM - 10:30 AM',
    roomNumber: 'CS Lab 01',
    teacherName: 'Dr. Fatima Khan',
    status: 'Late',
    verificationMethod: 'Dynamic QR (GPS)',
  },
];

export const StudentAttendanceHistoryView: React.FC = () => {
  const [logs] = useState<StudentHistoryRecord[]>(HISTORIC_STUDENT_LOGS);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCourse, setFilterCourse] = useState('All');

  const filtered = logs.filter((record) => {
    const matchesSearch =
      record.courseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.courseCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.sessionDate.includes(searchQuery) ||
      record.teacherName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCourse = filterCourse === 'All' || record.courseCode === filterCourse;
    return matchesSearch && matchesCourse;
  });

  const handleExportCSV = () => {
    showToast.success('Exporting History', 'Downloading student attendance log CSV file...');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <History className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span>My Attendance Scan History</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Complete verifiable log of every class session checked into with dynamic QR tokens.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-xs transition cursor-pointer shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Export My History</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search date, subject or teacher..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={filterCourse}
            onChange={(e) => setFilterCourse(e.target.value)}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold rounded-xl text-slate-900 dark:text-slate-100"
          >
            <option value="All">All Courses</option>
            <option value="CS301">CS301 - Data Structures</option>
            <option value="CS101">CS101 - Intro to Programming</option>
            <option value="CS402">CS402 - Artificial Intelligence</option>
            <option value="SE201">SE201 - Software Architecture</option>
          </select>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-bold border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="p-3.5">Date & Time</th>
                <th className="p-3.5">Course / Instructor</th>
                <th className="p-3.5">Venue</th>
                <th className="p-3.5">Verification</th>
                <th className="p-3.5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200">
              {filtered.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition">
                  <td className="p-3.5 font-mono">
                    <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-blue-500" />
                      {record.sessionDate}
                    </div>
                    <span className="text-[11px] text-slate-400 block mt-0.5">{record.timeSlot}</span>
                  </td>

                  <td className="p-3.5">
                    <span className="font-bold text-blue-600 dark:text-blue-400 block">
                      {record.courseCode} • {record.courseName}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">{record.teacherName}</span>
                  </td>

                  <td className="p-3.5 font-medium text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-amber-500" />
                      {record.roomNumber}
                    </span>
                  </td>

                  <td className="p-3.5">
                    <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md font-semibold text-[10px]">
                      {record.verificationMethod}
                    </span>
                  </td>

                  <td className="p-3.5 text-right">
                    <span
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase ${
                        record.status === 'Present'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : record.status === 'Absent'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {record.status}
                    </span>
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
