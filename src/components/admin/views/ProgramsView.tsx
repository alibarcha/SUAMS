import React, { useState } from 'react';
import { Layers, Plus, Search, Trash2 } from 'lucide-react';
import { showToast } from '../../ui/toast';

interface Program {
  id: string;
  name: string;
  code: string;
  department: string;
  degreeType: 'Bachelor' | 'Master' | 'PhD' | 'Diploma';
  durationYears: number;
  creditHours: number;
  enrolledStudents: number;
}

const INITIAL_PROGRAMS: Program[] = [
  {
    id: 'prog-1',
    name: 'BS Computer Science',
    code: 'BSCS',
    department: 'Computer Science',
    degreeType: 'Bachelor',
    durationYears: 4,
    creditHours: 133,
    enrolledStudents: 280,
  },
  {
    id: 'prog-2',
    name: 'BS Software Engineering',
    code: 'BSSE',
    department: 'Computer Science',
    degreeType: 'Bachelor',
    durationYears: 4,
    creditHours: 136,
    enrolledStudents: 220,
  },
  {
    id: 'prog-3',
    name: 'MS Data Science',
    code: 'MSDS',
    department: 'Computer Science',
    degreeType: 'Master',
    durationYears: 2,
    creditHours: 30,
    enrolledStudents: 65,
  },
  {
    id: 'prog-4',
    name: 'BS Electrical Engineering',
    code: 'BSEE',
    department: 'Electrical Engineering',
    degreeType: 'Bachelor',
    durationYears: 4,
    creditHours: 138,
    enrolledStudents: 190,
  },
];

export const ProgramsView: React.FC = () => {
  const [programs, setPrograms] = useState<Program[]>(INITIAL_PROGRAMS);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', code: '', department: 'Computer Science', degreeType: 'Bachelor' as Program['degreeType'] });

  const filtered = programs.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddProgram = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.code) return;

    const created: Program = {
      id: `prog-${Date.now()}`,
      name: form.name,
      code: form.code.toUpperCase(),
      department: form.department,
      degreeType: form.degreeType,
      durationYears: form.degreeType === 'Master' ? 2 : 4,
      creditHours: form.degreeType === 'Master' ? 30 : 132,
      enrolledStudents: 0,
    };

    setPrograms([created, ...programs]);
    setShowModal(false);
    setForm({ name: '', code: '', department: 'Computer Science', degreeType: 'Bachelor' });
    showToast.success('Program Added', `${created.name} (${created.code}) created successfully.`);
  };

  const handleDelete = (id: string, name: string) => {
    setPrograms(programs.filter((p) => p.id !== id));
    showToast.info('Program Deleted', `${name} removed.`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>Academic Programs</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Degree programs, curriculum tracks, credit hours, and enrollment quotas.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search programs..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Program</span>
          </button>
        </div>
      </div>

      {/* Program Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((prog) => (
          <div
            key={prog.id}
            className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-2xl shadow-2xs hover:shadow-md transition space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-bold text-[10px] rounded-md uppercase">
                  {prog.degreeType} • {prog.code}
                </span>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm mt-1">
                  {prog.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {prog.department}
                </p>
              </div>

              <button
                onClick={() => handleDelete(prog.id, prog.name)}
                className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-center">
              <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Duration</div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                  {prog.durationYears} Years
                </div>
              </div>

              <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Credits</div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                  {prog.creditHours} CH
                </div>
              </div>

              <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Enrolled</div>
                <div className="text-xs font-bold text-blue-600 dark:text-blue-400 mt-0.5">
                  {prog.enrolledStudents}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Create Academic Program</h3>

            <form onSubmit={handleAddProgram} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Program Title
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. BS Artificial Intelligence"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Program Code
                </label>
                <input
                  type="text"
                  required
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  placeholder="e.g. BSAI"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold hover:bg-indigo-700 shadow-xs"
                >
                  Create Program
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
