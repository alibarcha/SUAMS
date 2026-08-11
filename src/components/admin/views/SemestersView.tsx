import React, { useState } from 'react';
import { Calendar, Plus, Search, CheckCircle2, Clock, Trash2, Edit2 } from 'lucide-react';
import { showToast } from '../../ui/toast';

interface Semester {
  id: string;
  name: string;
  code: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  status: 'Active' | 'Upcoming' | 'Completed';
  activeCourses: number;
}

const INITIAL_SEMESTERS: Semester[] = [
  {
    id: 'sem-1',
    name: 'Fall 2026',
    code: 'FALL-2026',
    startDate: '2026-09-01',
    endDate: '2027-01-15',
    isCurrent: true,
    status: 'Active',
    activeCourses: 42,
  },
  {
    id: 'sem-2',
    name: 'Spring 2026',
    code: 'SPRING-2026',
    startDate: '2026-02-01',
    endDate: '2026-06-30',
    isCurrent: false,
    status: 'Completed',
    activeCourses: 38,
  },
  {
    id: 'sem-3',
    name: 'Spring 2027',
    code: 'SPRING-2027',
    startDate: '2027-02-01',
    endDate: '2027-06-30',
    isCurrent: false,
    status: 'Upcoming',
    activeCourses: 0,
  },
];

export const SemestersView: React.FC = () => {
  const [semesters, setSemesters] = useState<Semester[]>(INITIAL_SEMESTERS);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', code: '', startDate: '', endDate: '' });

  const handleAddSemester = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.code) return;

    const created: Semester = {
      id: `sem-${Date.now()}`,
      name: form.name,
      code: form.code.toUpperCase(),
      startDate: form.startDate || '2027-09-01',
      endDate: form.endDate || '2028-01-15',
      isCurrent: false,
      status: 'Upcoming',
      activeCourses: 0,
    };

    setSemesters([...semesters, created]);
    setShowModal(false);
    setForm({ name: '', code: '', startDate: '', endDate: '' });
    showToast.success('Semester Added', `${created.name} (${created.code}) created.`);
  };

  const toggleCurrent = (id: string) => {
    setSemesters(
      semesters.map((s) => ({
        ...s,
        isCurrent: s.id === id,
        status: s.id === id ? 'Active' : s.status === 'Active' ? 'Completed' : s.status,
      }))
    );
    showToast.success('Active Semester Updated', 'Current academic term set.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>Semesters & Academic Terms</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Configure active university semesters, academic calendars, and date ranges.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-xs transition cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Semester</span>
        </button>
      </div>

      {/* List / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {semesters.map((sem) => (
          <div
            key={sem.id}
            className={`bg-white dark:bg-slate-900 border p-5 rounded-2xl shadow-2xs space-y-4 relative ${
              sem.isCurrent
                ? 'border-emerald-500/80 ring-2 ring-emerald-500/20'
                : 'border-slate-200/80 dark:border-slate-800'
            }`}
          >
            {sem.isCurrent && (
              <span className="absolute top-4 right-4 px-2.5 py-0.5 bg-emerald-100 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300 font-bold text-[10px] rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Active Term
              </span>
            )}

            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400">{sem.code}</span>
              <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base mt-0.5">
                {sem.name}
              </h3>
            </div>

            <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex justify-between">
                <span>Start Date:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{sem.startDate}</span>
              </div>
              <div className="flex justify-between">
                <span>End Date:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{sem.endDate}</span>
              </div>
              <div className="flex justify-between">
                <span>Active Courses:</span>
                <span className="font-semibold text-blue-600 dark:text-blue-400">{sem.activeCourses} Courses</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              {!sem.isCurrent ? (
                <button
                  onClick={() => toggleCurrent(sem.id)}
                  className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  Set as Active Term
                </button>
              ) : (
                <span className="text-xs text-slate-400 font-medium">Currently Selected</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Add Academic Semester</h3>
            <form onSubmit={handleAddSemester} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Semester Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Fall 2027"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Code
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. FALL-2027"
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-semibold hover:bg-emerald-700 shadow-xs cursor-pointer"
                >
                  Save Semester
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
