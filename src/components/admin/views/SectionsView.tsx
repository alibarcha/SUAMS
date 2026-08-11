import React, { useState } from 'react';
import { Layers, Plus, Search, Trash2, Users, GraduationCap, CheckCircle2 } from 'lucide-react';
import { showToast } from '../../ui/toast';
import { useAuth } from '../../../context/AuthContext';

interface Section {
  id: string;
  name: string; // e.g. "BSCS-6A"
  program: string; // e.g. "BS Computer Science"
  semester: string; // e.g. "6th Semester"
  classAdvisor: string; // e.g. "Dr. Fatima Khan"
  totalStudents: number;
  attendanceRate: number;
  assignedRoom: string; // e.g. "CS Lab 01"
}

const INITIAL_SECTIONS: Section[] = [
  {
    id: 'sec-1',
    name: 'BSCS-6A',
    program: 'BS Computer Science',
    semester: '6th Semester',
    classAdvisor: 'Dr. Fatima Khan',
    totalStudents: 45,
    attendanceRate: 88.5,
    assignedRoom: 'CS Lab 01',
  },
  {
    id: 'sec-2',
    name: 'BSCS-6B',
    program: 'BS Computer Science',
    semester: '6th Semester',
    classAdvisor: 'Prof. Muhammad Ali',
    totalStudents: 42,
    attendanceRate: 82.0,
    assignedRoom: 'CS Hall 102',
  },
  {
    id: 'sec-3',
    name: 'BSSE-4A',
    program: 'BS Software Engineering',
    semester: '4th Semester',
    classAdvisor: 'Dr. Hassan Raza',
    totalStudents: 38,
    attendanceRate: 79.4,
    assignedRoom: 'AI Innovation Lab',
  },
  {
    id: 'sec-4',
    name: 'BSEE-8A',
    program: 'BS Electrical Engineering',
    semester: '8th Semester',
    classAdvisor: 'Dr. Tariq Mahmood',
    totalStudents: 32,
    attendanceRate: 91.2,
    assignedRoom: 'EE Room 204',
  },
];

export const SectionsView: React.FC = () => {
  const { user: currentUser } = useAuth();
  const isDeptAdmin = currentUser?.role === 'dept_admin';
  const userDept = isDeptAdmin ? (currentUser?.departmentName || 'Computer Science') : null;

  const [sections, setSections] = useState<Section[]>(INITIAL_SECTIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: '',
    program: userDept ? `BS ${userDept}` : 'BS Computer Science',
    semester: '6th Semester',
    classAdvisor: 'Dr. Fatima Khan',
    assignedRoom: 'CS Lab 01',
  });

  const filtered = sections.filter((s) => {
    const matchesDept = !userDept || s.program.toLowerCase().includes(userDept.toLowerCase()) || (userDept.toLowerCase().includes('computer') && s.program.toLowerCase().includes('computer'));
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.program.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.classAdvisor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  const handleAddSection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name) {
      showToast.error('Missing Section Name', 'Please fill in section code/name.');
      return;
    }

    const created: Section = {
      id: `sec-${Date.now()}`,
      name: form.name.toUpperCase(),
      program: form.program,
      semester: form.semester,
      classAdvisor: form.classAdvisor,
      totalStudents: 35,
      attendanceRate: 85.0,
      assignedRoom: form.assignedRoom,
    };

    setSections([created, ...sections]);
    setShowModal(false);
    setForm({
      name: '',
      program: 'BS Computer Science',
      semester: '6th Semester',
      classAdvisor: 'Dr. Fatima Khan',
      assignedRoom: 'CS Lab 01',
    });
    showToast.success('Section Created', `Section ${created.name} added successfully.`);
  };

  const handleDelete = (id: string, name: string) => {
    setSections(sections.filter((s) => s.id !== id));
    showToast.info('Section Removed', `Section ${name} deleted.`);
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span>Class Sections Management</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Organize student batches, assign class advisors, room venues, and monitor section attendance.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sections or advisors..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-xs transition cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Section</span>
          </button>
        </div>
      </div>

      {/* Grid of Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((sec) => (
          <div
            key={sec.id}
            className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-2xl shadow-2xs hover:shadow-md transition space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="px-2.5 py-1 bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 font-black text-xs rounded-lg uppercase tracking-wider">
                  {sec.name}
                </span>
                <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm mt-2">
                  {sec.program}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {sec.semester} • Venue: {sec.assignedRoom}
                </p>
              </div>

              <button
                onClick={() => handleDelete(sec.id, sec.name)}
                className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition cursor-pointer"
                title="Delete Section"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span className="text-slate-700 dark:text-slate-300 font-semibold truncate">
                  {sec.classAdvisor}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-center">
              <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Enrolled</div>
                <div className="text-sm font-extrabold text-slate-800 dark:text-slate-200 mt-0.5 flex items-center justify-center gap-1">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  {sec.totalStudents}
                </div>
              </div>

              <div className="p-2 bg-emerald-50/60 dark:bg-emerald-950/30 rounded-xl">
                <div className="text-[10px] text-emerald-600 dark:text-emerald-400 uppercase font-semibold">Attendance</div>
                <div className="text-sm font-extrabold text-emerald-700 dark:text-emerald-300 mt-0.5">
                  {sec.attendanceRate}%
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Section Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Add New Class Section</h3>

            <form onSubmit={handleAddSection} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Section Code / Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. BSCS-6A or CY-2B"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Program
                </label>
                <select
                  value={form.program}
                  onChange={(e) => setForm({ ...form, program: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
                >
                  <option value="BS Computer Science">BS Computer Science</option>
                  <option value="BS Software Engineering">BS Software Engineering</option>
                  <option value="BS Electrical Engineering">BS Electrical Engineering</option>
                  <option value="BS Data Science">BS Data Science</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Semester
                </label>
                <input
                  type="text"
                  value={form.semester}
                  onChange={(e) => setForm({ ...form, semester: e.target.value })}
                  placeholder="e.g. 6th Semester"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Class Advisor / Teacher
                </label>
                <input
                  type="text"
                  value={form.classAdvisor}
                  onChange={(e) => setForm({ ...form, classAdvisor: e.target.value })}
                  placeholder="e.g. Dr. Fatima Khan"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Assigned Venue / Room
                </label>
                <input
                  type="text"
                  value={form.assignedRoom}
                  onChange={(e) => setForm({ ...form, assignedRoom: e.target.value })}
                  placeholder="e.g. CS Lab 01"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold hover:bg-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-semibold hover:bg-blue-700 shadow-xs cursor-pointer"
                >
                  Save Section
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
