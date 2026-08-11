import React, { useState, useEffect } from 'react';
import {
  Users,
  Plus,
  Search,
  FileSpreadsheet,
  Download,
  Upload,
  KeyRound,
  Shield,
  Building,
  Mail,
  GraduationCap,
  Calendar,
  Layers,
  FileCheck,
  CheckCircle2
} from 'lucide-react';
import { User, UserStatus } from '../../../types';
import { api } from '../../../services/api';
import { showToast } from '../../ui/toast';
import { useAuth } from '../../../context/AuthContext';

export const StudentsView: React.FC = () => {
  const { user: currentUser } = useAuth();
  const isDeptAdmin = currentUser?.role === 'dept_admin';
  const userDept = isDeptAdmin ? (currentUser?.departmentName || 'Computer Science') : null;

  const [students, setStudents] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showCsvModal, setShowCsvModal] = useState(false);
  const [resetModalUser, setResetModalUser] = useState<User | null>(null);

  // Form state
  const [form, setForm] = useState({
    name: '',
    email: '',
    rollNumber: '',
    programName: 'BS Computer Science',
    semesterName: 'Fall 2026',
    section: 'Section A',
    yearOfStudy: '1st Year'
  });

  // CSV paste or raw text
  const [csvText, setCsvText] = useState('');
  const [tempPassAlert, setTempPassAlert] = useState<{ name: string; tempPass: string } | null>(null);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await api.getUsers('student');
      if (res.success && res.users) {
        setStudents(res.users);
      }
    } catch (err) {
      console.error('Failed to load students', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleCreateStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;

    try {
      const res = await api.createUser({
        name: form.name,
        email: form.email,
        role: 'student',
        departmentId: isDeptAdmin ? (currentUser?.departmentId || 'dept-1') : 'dept-1',
        departmentName: isDeptAdmin ? userDept! : 'Computer Science',
        rollNumber: form.rollNumber || `CS-2026-${Math.floor(100 + Math.random() * 900)}`,
        programName: form.programName,
        semesterName: form.semesterName,
        section: form.section,
        yearOfStudy: form.yearOfStudy,
        creatorId: currentUser?.id,
        creatorName: currentUser?.name || 'Department Admin'
      });

      if (res.success && res.user) {
        setStudents([res.user, ...students]);
        setShowAddModal(false);
        setForm({
          name: '',
          email: '',
          rollNumber: '',
          programName: 'BS Computer Science',
          semesterName: 'Fall 2026',
          section: 'Section A',
          yearOfStudy: '1st Year'
        });
        setTempPassAlert({ name: res.user.name, tempPass: res.tempPassword || 'TempPass@2026' });
        showToast.success('Student Provisioned', `${res.user.name} created with temporary password.`);
      } else {
        showToast.error('Provisioning Failed', res.message || 'Could not create account.');
      }
    } catch (err: any) {
      showToast.error('Error', err.message || 'Server error creating student account.');
    }
  };

  const handleBulkCsvImport = async () => {
    if (!csvText.trim()) {
      showToast.error('Empty Data', 'Please paste CSV content or upload a file.');
      return;
    }

    const lines = csvText.trim().split('\n');
    const parsedStudents: any[] = [];

    lines.forEach((line) => {
      const parts = line.split(',').map((p) => p.trim());
      if (parts.length >= 2 && parts[0] && parts[1] && parts[1].includes('@')) {
        parsedStudents.push({
          name: parts[0],
          email: parts[1],
          rollNumber: parts[2] || `CS-2026-${Math.floor(100 + Math.random() * 900)}`,
          programName: parts[3] || 'BS Computer Science',
          semesterName: parts[4] || 'Fall 2026',
          section: parts[5] || 'Section A'
        });
      }
    });

    if (parsedStudents.length === 0) {
      showToast.error('Parse Error', 'No valid student rows found in CSV format (Name, Email, RollNumber, Program, Semester, Section)');
      return;
    }

    try {
      const res = await api.importStudentsCSV(parsedStudents, currentUser?.id, currentUser?.name);
      if (res.success && res.users) {
        setStudents([...res.users, ...students]);
        setShowCsvModal(false);
        setCsvText('');
        showToast.success('Bulk Import Complete', `Successfully provisioned ${res.importedCount} student accounts with temporary passwords.`);
      }
    } catch (err: any) {
      showToast.error('Import Error', err.message || 'Failed to process CSV file.');
    }
  };

  const handleDownloadTemplate = () => {
    const template = `Name,Email,RollNumber,Program,Semester,Section\nAli Ahmed,ali.ahmed@student.suams.edu.pk,CS-2026-101,BS Computer Science,Fall 2026,Section A\nFatima Khan,fatima.khan@student.suams.edu.pk,CS-2026-102,BS Computer Science,Fall 2026,Section B`;
    const blob = new Blob([template], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'SUAMS_Student_Import_Template.csv';
    a.click();
    showToast.info('Template Downloaded', 'Sample CSV template saved to your downloads.');
  };

  const handleStatusChange = async (targetUserId: string, newStatus: UserStatus) => {
    try {
      const res = await api.updateUserStatus(targetUserId, newStatus, currentUser?.id, currentUser?.name);
      if (res.success && res.user) {
        setStudents(students.map((s) => (s.id === targetUserId ? { ...s, status: newStatus, isActive: newStatus === 'active' } : s)));
        showToast.info('Status Updated', `Student account status set to ${newStatus.toUpperCase()}`);
      }
    } catch (err) {
      showToast.error('Status Error', 'Failed to update account status.');
    }
  };

  const handleResetPassword = async (targetUser: User) => {
    try {
      const res = await api.resetUserPassword(targetUser.id, 'TempPass@2026', currentUser?.id, currentUser?.name);
      if (res.success) {
        setStudents(students.map((s) => (s.id === targetUser.id ? { ...s, mustChangePassword: true } : s)));
        setResetModalUser(null);
        setTempPassAlert({ name: targetUser.name, tempPass: res.tempPassword || 'TempPass@2026' });
        showToast.success('Password Reset', `Temporary password generated for ${targetUser.name}`);
      }
    } catch (err) {
      showToast.error('Reset Error', 'Could not reset student password.');
    }
  };

  const filteredStudents = students.filter((s) => {
    const matchesDept = !userDept || (s.departmentName && s.departmentName.toLowerCase().includes(userDept.toLowerCase())) || (!s.departmentName && userDept.toLowerCase().includes('computer'));
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.rollNumber && s.rollNumber.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (s.programName && s.programName.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDept && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Directory Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span>Student Accounts & Enrollment Directory</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Department Admin Provisioning Portal: Create individual student accounts or bulk import via CSV/Excel.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative w-full sm:w-56">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search students..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
            />
          </div>

          <button
            onClick={() => setShowCsvModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-xs transition cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Import CSV</span>
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-xs transition cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Student</span>
          </button>
        </div>
      </div>

      {/* Temp Password Alert Banner */}
      {tempPassAlert && (
        <div className="p-4 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/80 rounded-2xl text-xs text-blue-900 dark:text-blue-200 flex items-center justify-between shadow-xs animate-fade-in">
          <div className="flex items-center gap-3">
            <KeyRound className="w-5 h-5 text-blue-600 shrink-0" />
            <div>
              <p className="font-bold">Temporary Password Issued for {tempPassAlert.name}:</p>
              <p className="font-mono text-sm bg-blue-100 dark:bg-blue-900 px-2.5 py-0.5 rounded-lg inline-block my-1 font-extrabold text-blue-900 dark:text-blue-100">
                {tempPassAlert.tempPass}
              </p>
              <p className="text-[11px] text-blue-700 dark:text-blue-300">
                The student must log in with this temporary password and will be prompted to change it immediately.
              </p>
            </div>
          </div>
          <button
            onClick={() => setTempPassAlert(null)}
            className="px-3 py-1 bg-blue-200 dark:bg-blue-800 hover:bg-blue-300 rounded-lg text-xs font-semibold cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Grid of Student Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredStudents.map((s) => {
          const status = s.status || (s.isActive ? 'active' : 'inactive');
          return (
            <div
              key={s.id}
              className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-2xl shadow-2xs hover:shadow-md transition space-y-3"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={
                      s.avatarUrl ||
                      `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(s.name)}`
                    }
                    alt={s.name}
                    className="w-11 h-11 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                  />
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{s.name}</h3>
                    <p className="text-xs text-blue-600 dark:text-blue-400 font-mono font-bold">
                      {s.rollNumber || 'CS-2026-000'}
                    </p>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                    status === 'active'
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200'
                      : status === 'suspended'
                      ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-200'
                      : 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400 border border-amber-200'
                  }`}
                >
                  {status}
                </span>
              </div>

              {/* Enrollment Info */}
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                  <span className="text-[9px] text-slate-400 uppercase font-bold">Program</span>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                    {s.programName || 'BS CS'}
                  </p>
                </div>
                <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                  <span className="text-[9px] text-slate-400 uppercase font-bold">Semester</span>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                    {s.semesterName || 'Fall 26'}
                  </p>
                </div>
                <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                  <span className="text-[9px] text-slate-400 uppercase font-bold">Section</span>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                    {s.section || 'Sec A'}
                  </p>
                </div>
              </div>

              {/* ERP Metadata */}
              <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-1 bg-slate-50/50 dark:bg-slate-800/30 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="flex justify-between">
                  <span>Created By:</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{s.createdBy || 'Dept Admin'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Last Sign-In:</span>
                  <span className="font-mono text-[10px]">{s.lastLoginAt ? `${s.lastLoginAt} ${s.lastLoginTime || ''}` : 'Never'}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setResetModalUser(s)}
                  className="flex-1 py-1.5 px-2 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition cursor-pointer"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Reset Pass</span>
                </button>

                <select
                  value={status}
                  onChange={(e) => handleStatusChange(s.id, e.target.value as UserStatus)}
                  className="py-1.5 px-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 cursor-pointer"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-lg rounded-2xl p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              <span>Provision New Student Account</span>
            </h3>

            <form onSubmit={handleCreateStudent} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Hammad Ali"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Registration Number (e.g. 2022-KIU-BS2281)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 2022-KIU-BS2281"
                    value={form.rollNumber}
                    onChange={(e) => {
                      const val = e.target.value;
                      const autoEmail = val ? `${val.toLowerCase().trim()}@students.kiu.edu.pk` : form.email;
                      setForm({ ...form, rollNumber: val, email: autoEmail });
                    }}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Auto-Generated University Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. 2022-kiu-bs2281@students.kiu.edu.pk"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Program
                  </label>
                  <select
                    value={form.programName}
                    onChange={(e) => setForm({ ...form, programName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                  >
                    <option value="BS Computer Science">BS Computer Science</option>
                    <option value="BS Software Engineering">BS Software Eng.</option>
                    <option value="BS Artificial Intelligence">BS AI</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Semester
                  </label>
                  <select
                    value={form.semesterName}
                    onChange={(e) => setForm({ ...form, semesterName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                  >
                    <option value="Fall 2026">Fall 2026</option>
                    <option value="Spring 2026">Spring 2026</option>
                    <option value="Fall 2025">Fall 2025</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Section
                  </label>
                  <select
                    value={form.section}
                    onChange={(e) => setForm({ ...form, section: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                  >
                    <option value="Section A">Section A</option>
                    <option value="Section B">Section B</option>
                    <option value="Section C">Section C</option>
                  </select>
                </div>
              </div>

              <div className="p-3 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-200 text-[11px] rounded-xl space-y-1">
                <p className="font-bold flex items-center gap-1">
                  <KeyRound className="w-3.5 h-3.5 text-blue-600" /> Temporary Password Assigned
                </p>
                <p>
                  A temporary password <strong>TempPass@2026</strong> will be assigned. The student will be forced to change it on their first login.
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-xs cursor-pointer"
                >
                  Provision Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CSV Bulk Import Modal */}
      {showCsvModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-xl rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
                <span>Bulk Import Students via CSV / Excel</span>
              </h3>

              <button
                onClick={handleDownloadTemplate}
                className="flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 hover:underline font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Sample Template</span>
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Paste CSV data or upload a file containing student records. Format required per row:
              <br />
              <code className="font-mono bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-[11px] text-emerald-600 mt-1 inline-block">
                Name, Email, RollNumber, Program, Semester, Section
              </code>
            </p>

            <textarea
              rows={7}
              value={csvText}
              onChange={(e) => setCsvText(e.target.value)}
              placeholder="Ali Ahmed, ali.ahmed@student.suams.edu.pk, CS-2026-101, BS Computer Science, Fall 2026, Section A&#10;Fatima Khan, fatima.khan@student.suams.edu.pk, CS-2026-102, BS Computer Science, Fall 2026, Section B"
              className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono text-slate-800 dark:text-slate-200"
            />

            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-slate-400">
                All imported students receive a temporary password and must change it on first login.
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowCsvModal(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleBulkCsvImport}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-xs cursor-pointer"
                >
                  Process Import
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Password Reset Modal */}
      {resetModalUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-sm rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-amber-600">
              <KeyRound className="w-6 h-6" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Reset Student Password?
              </h3>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300">
              This will assign a temporary password to <strong>{resetModalUser.name}</strong> ({resetModalUser.rollNumber}) and force them to change it on their next login.
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setResetModalUser(null)}
                className="px-3.5 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleResetPassword(resetModalUser)}
                className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
