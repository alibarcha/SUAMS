import React, { useState } from 'react';
import { Building2, Plus, Search, Trash2 } from 'lucide-react';
import { INITIAL_DEPARTMENTS } from '../../../data/dummyData';
import { showToast } from '../../ui/toast';

export const DepartmentsView: React.FC = () => {
  const [departments, setDepartments] = useState(INITIAL_DEPARTMENTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newDept, setNewDept] = useState({ name: '', code: '', adminName: '' });

  const filteredDepts = departments.filter(
    (d) =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.adminName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddDepartment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDept.name || !newDept.code) {
      showToast.error('Missing Fields', 'Please fill in Department Name and Code.');
      return;
    }

    const created = {
      id: `dept-${Date.now()}`,
      name: newDept.name,
      code: newDept.code.toUpperCase(),
      adminId: 'u-admin-new',
      adminName: newDept.adminName || 'Prof. Unassigned',
      universityId: 'uni-1',
      totalStudents: 0,
      totalTeachers: 0,
      attendanceRate: 85.0,
    };

    setDepartments([created, ...departments]);
    setNewDept({ name: '', code: '', adminName: '' });
    setShowModal(false);
    showToast.success('Department Created', `${created.name} (${created.code}) has been added successfully.`);
  };

  const handleDelete = (id: string, name: string) => {
    setDepartments(departments.filter((d) => d.id !== id));
    showToast.info('Department Removed', `${name} has been removed.`);
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span>Departments Management</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manage university departments, faculty allocations, and overall attendance stats.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search departments..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-xs transition cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Dept</span>
          </button>
        </div>
      </div>

      {/* Grid of Departments */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredDepts.map((dept) => (
          <div
            key={dept.id}
            className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-2xl shadow-2xs hover:shadow-md transition space-y-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 rounded-xl font-black text-sm">
                  {dept.code}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                    {dept.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Head: {dept.adminName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleDelete(dept.id, dept.name)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition cursor-pointer"
                  title="Delete Department"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-center">
              <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Students</div>
                <div className="text-sm font-extrabold text-slate-800 dark:text-slate-200 mt-0.5">
                  {dept.totalStudents}
                </div>
              </div>

              <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Faculty</div>
                <div className="text-sm font-extrabold text-slate-800 dark:text-slate-200 mt-0.5">
                  {dept.totalTeachers}
                </div>
              </div>

              <div className="p-2 bg-emerald-50/60 dark:bg-emerald-950/30 rounded-xl">
                <div className="text-[10px] text-emerald-600 dark:text-emerald-400 uppercase font-semibold">Attendance</div>
                <div className="text-sm font-extrabold text-emerald-700 dark:text-emerald-300 mt-0.5">
                  {dept.attendanceRate}%
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Department Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Add New Department</h3>

            <form onSubmit={handleAddDepartment} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Department Name
                </label>
                <input
                  type="text"
                  required
                  value={newDept.name}
                  onChange={(e) => setNewDept({ ...newDept, name: e.target.value })}
                  placeholder="e.g. Cyber Security & AI"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Department Code
                </label>
                <input
                  type="text"
                  required
                  value={newDept.code}
                  onChange={(e) => setNewDept({ ...newDept, code: e.target.value })}
                  placeholder="e.g. CY"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Head of Department (HOD)
                </label>
                <input
                  type="text"
                  value={newDept.adminName}
                  onChange={(e) => setNewDept({ ...newDept, adminName: e.target.value })}
                  placeholder="e.g. Dr. Arshad Malik"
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
                  Save Department
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
