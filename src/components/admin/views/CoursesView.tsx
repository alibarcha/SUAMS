import React, { useState } from 'react';
import { BookOpen, Plus, Search, Trash2, Users } from 'lucide-react';
import { INITIAL_COURSES } from '../../../data/dummyData';
import { showToast } from '../../ui/toast';
import { Course } from '../../../types';
import { useAuth } from '../../../context/AuthContext';

export const CoursesView: React.FC = () => {
  const { user: currentUser } = useAuth();
  const isDeptAdmin = currentUser?.role === 'dept_admin';
  const userDept = isDeptAdmin ? (currentUser?.departmentName || 'Computer Science') : null;

  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', code: '', teacherName: 'Dr. Fatima Khan', creditHours: 3 });

  const filtered = courses.filter((c) => {
    const matchesDept = !userDept || (c.departmentName && c.departmentName.toLowerCase().includes(userDept.toLowerCase())) || (!c.departmentName && userDept.toLowerCase().includes('computer'));
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.teacherName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.code) return;

    const newCourse: Course = {
      id: `crs-${Date.now()}`,
      code: form.code.toUpperCase(),
      name: form.name,
      teacherId: 'u-teacher-1',
      teacherName: form.teacherName,
      departmentId: isDeptAdmin ? (currentUser?.departmentId || 'dept-1') : 'dept-1',
      departmentName: isDeptAdmin ? userDept! : 'Computer Science',
      enrolledStudentsCount: 35,
      studentIds: [],
      attendanceRate: 85.0,
      status: 'Good',
    };

    setCourses([newCourse, ...courses]);
    setShowModal(false);
    setForm({ name: '', code: '', teacherName: 'Dr. Fatima Khan', creditHours: 3 });
    showToast.success('Course Added', `${newCourse.name} (${newCourse.code}) created successfully.`);
  };

  const handleDelete = (id: string, name: string) => {
    setCourses(courses.filter((c) => c.id !== id));
    showToast.info('Course Deleted', `${name} removed from catalog.`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <span>Course Catalog</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Browse and manage all registered academic courses, instructor assignments, and enrollments.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-semibold shadow-xs transition cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Course</span>
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((crs) => (
          <div
            key={crs.id}
            className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-2xl shadow-2xs hover:shadow-md transition space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="px-2 py-0.5 bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 font-black text-xs rounded-md uppercase">
                  {crs.code}
                </span>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm mt-1.5">
                  {crs.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {crs.departmentName}
                </p>
              </div>

              <button
                onClick={() => handleDelete(crs.id, crs.name)}
                className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-slate-400" />
                <span className="text-slate-600 dark:text-slate-300 font-medium">
                  {crs.teacherName}
                </span>
              </div>
              <span className="font-semibold text-purple-600 dark:text-purple-400">
                {crs.enrolledStudentsCount} Enrolled
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Add New Course</h3>
            <form onSubmit={handleAddCourse} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Course Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Artificial Intelligence"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Course Code
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. CS-401"
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Instructor Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Fatima Khan"
                  value={form.teacherName}
                  onChange={(e) => setForm({ ...form, teacherName: e.target.value })}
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
                  className="px-4 py-2 bg-purple-600 text-white rounded-xl text-xs font-semibold hover:bg-purple-700 shadow-xs cursor-pointer"
                >
                  Save Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
