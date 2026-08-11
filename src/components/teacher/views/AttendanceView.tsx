import React, { useState } from 'react';
import { UserCheck, Search, Filter, CheckCircle2, XCircle, Clock, Save, UserPlus, FileSpreadsheet } from 'lucide-react';
import { showToast } from '../../ui/toast';
import { INITIAL_USERS } from '../../../data/dummyData';

interface StudentRosterItem {
  id: string;
  name: string;
  rollNumber: string;
  avatarUrl?: string;
  status: 'Present' | 'Absent' | 'Late';
  method: 'QR Scan' | 'Manual Override' | 'Pending';
  markedTime?: string;
}

const INITIAL_ROSTER: StudentRosterItem[] = [
  {
    id: 'st-1',
    name: 'Hamza Iqbal',
    rollNumber: 'CS-2021-145',
    status: 'Present',
    method: 'QR Scan',
    markedTime: '09:02 AM',
  },
  {
    id: 'st-2',
    name: 'Ahmad Raza',
    rollNumber: 'FA21-BSE-089',
    status: 'Present',
    method: 'QR Scan',
    markedTime: '09:05 AM',
  },
  {
    id: 'st-3',
    name: 'Ayesha Malik',
    rollNumber: 'CS-2021-042',
    status: 'Present',
    method: 'QR Scan',
    markedTime: '09:08 AM',
  },
  {
    id: 'st-4',
    name: 'Usman Ali',
    rollNumber: 'CS-2021-112',
    status: 'Absent',
    method: 'Pending',
  },
  {
    id: 'st-5',
    name: 'Bilal Hassan',
    rollNumber: 'CS-2021-078',
    status: 'Late',
    method: 'Manual Override',
    markedTime: '09:22 AM',
  },
  {
    id: 'st-6',
    name: 'Zainab Fatima',
    rollNumber: 'CS-2021-201',
    status: 'Present',
    method: 'QR Scan',
    markedTime: '09:01 AM',
  },
];

export const AttendanceView: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState('CS301 - Data Structures (BSCS-6A)');
  const [roster, setRoster] = useState<StudentRosterItem[]>(INITIAL_ROSTER);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [showManualModal, setShowManualModal] = useState(false);
  const [manualForm, setManualForm] = useState({ name: '', rollNumber: '', status: 'Present' as const });

  const filtered = roster.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.rollNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'All' || item.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const toggleStatus = (id: string, newStatus: 'Present' | 'Absent' | 'Late') => {
    setRoster(
      roster.map((r) =>
        r.id === id
          ? {
              ...r,
              status: newStatus,
              method: 'Manual Override',
              markedTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            }
          : r
      )
    );
    showToast.info('Attendance Updated', `Student status changed to ${newStatus}.`);
  };

  const handleBulkMarkPresent = () => {
    setRoster(
      roster.map((r) => ({
        ...r,
        status: 'Present',
        method: r.status === 'Present' ? r.method : 'Manual Override',
        markedTime: r.markedTime || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }))
    );
    showToast.success('Bulk Updated', 'All students marked Present.');
  };

  const handleAddManualStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualForm.name || !manualForm.rollNumber) return;

    const newStudent: StudentRosterItem = {
      id: `st-${Date.now()}`,
      name: manualForm.name,
      rollNumber: manualForm.rollNumber,
      status: manualForm.status,
      method: 'Manual Override',
      markedTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setRoster([newStudent, ...roster]);
    setShowManualModal(false);
    setManualForm({ name: '', rollNumber: '', status: 'Present' });
    showToast.success('Student Added', `${newStudent.name} attendance recorded.`);
  };

  const presentCount = roster.filter((r) => r.status === 'Present').length;
  const absentCount = roster.filter((r) => r.status === 'Absent').length;
  const lateCount = roster.filter((r) => r.status === 'Late').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>Class Attendance Roster</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time verification, manual status toggle, and attendance register.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold rounded-xl text-slate-900 dark:text-slate-100"
          >
            <option value="CS301 - Data Structures (BSCS-6A)">CS301 - Data Structures (BSCS-6A)</option>
            <option value="CS402 - Artificial Intelligence (BSCS-8B)">CS402 - Artificial Intelligence (BSCS-8B)</option>
            <option value="SE201 - Software Architecture (BSSE-4A)">SE201 - Software Architecture (BSSE-4A)</option>
          </select>

          <button
            onClick={() => setShowManualModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-xs transition cursor-pointer shrink-0"
          >
            <UserPlus className="w-4 h-4" />
            <span>Manual Override</span>
          </button>
        </div>
      </div>

      {/* Roster Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <span className="text-xs font-semibold text-slate-400">Total Enrolled</span>
          <div className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">{roster.length}</div>
        </div>

        <div className="bg-emerald-50/60 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-200/60 dark:border-emerald-900/40 shadow-2xs">
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Present</span>
          <div className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300 mt-0.5">{presentCount}</div>
        </div>

        <div className="bg-rose-50/60 dark:bg-rose-950/40 p-4 rounded-2xl border border-rose-200/60 dark:border-rose-900/40 shadow-2xs">
          <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">Absent</span>
          <div className="text-xl font-extrabold text-rose-700 dark:text-rose-300 mt-0.5">{absentCount}</div>
        </div>

        <div className="bg-amber-50/60 dark:bg-amber-950/40 p-4 rounded-2xl border border-amber-200/60 dark:border-amber-900/40 shadow-2xs">
          <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">Late</span>
          <div className="text-xl font-extrabold text-amber-700 dark:text-amber-300 mt-0.5">{lateCount}</div>
        </div>
      </div>

      {/* Search & Bulk Action Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search student or roll number..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
            {['All', 'Present', 'Absent', 'Late'].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                  filterStatus === st
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleBulkMarkPresent}
          className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-xl transition cursor-pointer"
        >
          Mark All Present
        </button>
      </div>

      {/* Roster Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-bold border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="p-3.5">Student Name</th>
                <th className="p-3.5">Roll Number</th>
                <th className="p-3.5">Method</th>
                <th className="p-3.5">Check-in Time</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Quick Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition">
                  <td className="p-3.5 font-bold flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-bold flex items-center justify-center text-xs">
                      {item.name[0]}
                    </div>
                    <span>{item.name}</span>
                  </td>
                  <td className="p-3.5 font-mono text-slate-500">{item.rollNumber}</td>
                  <td className="p-3.5">
                    <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md font-semibold text-[10px]">
                      {item.method}
                    </span>
                  </td>
                  <td className="p-3.5 font-mono text-slate-500">{item.markedTime || '—'}</td>
                  <td className="p-3.5">
                    <span
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase ${
                        item.status === 'Present'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : item.status === 'Absent'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => toggleStatus(item.id, 'Present')}
                        className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 rounded-lg text-[11px] font-bold transition cursor-pointer"
                      >
                        Present
                      </button>
                      <button
                        onClick={() => toggleStatus(item.id, 'Late')}
                        className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 rounded-lg text-[11px] font-bold transition cursor-pointer"
                      >
                        Late
                      </button>
                      <button
                        onClick={() => toggleStatus(item.id, 'Absent')}
                        className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 rounded-lg text-[11px] font-bold transition cursor-pointer"
                      >
                        Absent
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manual Entry Modal */}
      {showManualModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Record Student Attendance</h3>
            <form onSubmit={handleAddManualStudent} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Student Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ali Raza"
                  value={manualForm.name}
                  onChange={(e) => setManualForm({ ...manualForm, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Roll Number
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. CS-2021-099"
                  value={manualForm.rollNumber}
                  onChange={(e) => setManualForm({ ...manualForm, rollNumber: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Status</label>
                <select
                  value={manualForm.status}
                  onChange={(e) => setManualForm({ ...manualForm, status: e.target.value as any })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                >
                  <option value="Present">Present</option>
                  <option value="Late">Late</option>
                  <option value="Absent">Absent</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowManualModal(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-semibold hover:bg-emerald-700 shadow-xs cursor-pointer"
                >
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
