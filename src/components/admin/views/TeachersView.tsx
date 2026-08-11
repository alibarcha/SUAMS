import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Plus,
  Search,
  KeyRound,
  Shield,
  Building,
  Mail,
  CheckCircle2,
  Calendar,
  Layers,
  Award
} from 'lucide-react';
import { User, UserStatus } from '../../../types';
import { api } from '../../../services/api';
import { showToast } from '../../ui/toast';
import { useAuth } from '../../../context/AuthContext';

export const TeachersView: React.FC = () => {
  const { user: currentUser } = useAuth();
  const isDeptAdmin = currentUser?.role === 'dept_admin';
  const userDept = isDeptAdmin ? (currentUser.departmentName || 'Computer Science') : null;

  const [teachers, setTeachers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [resetModalUser, setResetModalUser] = useState<User | null>(null);

  // Form state
  const [form, setForm] = useState({
    name: '',
    email: '',
    departmentId: currentUser?.departmentId || 'dept-1',
    departmentName: userDept || 'Computer Science'
  });

  const [tempPassAlert, setTempPassAlert] = useState<{ name: string; tempPass: string } | null>(null);

  const fetchTeachers = async () => {
    setLoading(true);
    try {
      const res = await api.getUsers('teacher');
      if (res.success && res.users) {
        setTeachers(res.users);
      }
    } catch (err) {
      console.error('Failed to load teachers', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const handleCreateTeacher = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;

    try {
      const res = await api.createUser({
        name: form.name,
        email: form.email,
        role: 'teacher',
        departmentId: isDeptAdmin ? (currentUser.departmentId || 'dept-1') : form.departmentId,
        departmentName: isDeptAdmin ? userDept! : form.departmentName,
        creatorId: currentUser?.id,
        creatorName: currentUser?.name || 'Department Admin'
      });

      if (res.success && res.user) {
        setTeachers([res.user, ...teachers]);
        setShowAddModal(false);
        setForm({ name: '', email: '', departmentId: currentUser?.departmentId || 'dept-1', departmentName: userDept || 'Computer Science' });
        setTempPassAlert({ name: res.user.name, tempPass: res.tempPassword || 'TempPass@2026' });
        showToast.success('Teacher Account Created', `${res.user.name} created with temporary password.`);
      } else {
        showToast.error('Creation Failed', res.message || 'Could not create teacher account.');
      }
    } catch (err: any) {
      showToast.error('Error', err.message || 'Server error creating teacher account.');
    }
  };

  const handleStatusChange = async (targetUserId: string, newStatus: UserStatus) => {
    try {
      const res = await api.updateUserStatus(targetUserId, newStatus, currentUser?.id, currentUser?.name);
      if (res.success && res.user) {
        setTeachers(teachers.map((t) => (t.id === targetUserId ? { ...t, status: newStatus, isActive: newStatus === 'active' } : t)));
        showToast.info('Status Updated', `Faculty account status set to ${newStatus.toUpperCase()}`);
      }
    } catch (err) {
      showToast.error('Status Error', 'Failed to update account status.');
    }
  };

  const handleResetPassword = async (targetUser: User) => {
    try {
      const res = await api.resetUserPassword(targetUser.id, 'TempPass@2026', currentUser?.id, currentUser?.name);
      if (res.success) {
        setTeachers(teachers.map((t) => (t.id === targetUser.id ? { ...t, mustChangePassword: true } : t)));
        setResetModalUser(null);
        setTempPassAlert({ name: targetUser.name, tempPass: res.tempPassword || 'TempPass@2026' });
        showToast.success('Password Reset', `Temporary password generated for ${targetUser.name}`);
      }
    } catch (err) {
      showToast.error('Reset Error', 'Could not reset teacher password.');
    }
  };

  const filteredTeachers = teachers.filter((t) => {
    const matchesDept = !userDept || (t.departmentName && t.departmentName.toLowerCase().includes(userDept.toLowerCase())) || (!t.departmentName && userDept.toLowerCase().includes('computer'));
    const matchesSearch =
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.departmentName && t.departmentName.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDept && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>Faculty & Teachers Provisioning Directory</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Department Admin Portal: Provision faculty accounts, assign temporary credentials, and manage access status.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search faculty..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
            />
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Teacher</span>
          </button>
        </div>
      </div>

      {/* Temp Password Alert Banner */}
      {tempPassAlert && (
        <div className="p-4 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/80 rounded-2xl text-xs text-indigo-900 dark:text-indigo-200 flex items-center justify-between shadow-xs animate-fade-in">
          <div className="flex items-center gap-3">
            <KeyRound className="w-5 h-5 text-indigo-600 shrink-0" />
            <div>
              <p className="font-bold">Temporary Password Issued for {tempPassAlert.name}:</p>
              <p className="font-mono text-sm bg-indigo-100 dark:bg-indigo-900 px-2.5 py-0.5 rounded-lg inline-block my-1 font-extrabold text-indigo-900 dark:text-indigo-100">
                {tempPassAlert.tempPass}
              </p>
              <p className="text-[11px] text-indigo-700 dark:text-indigo-300">
                The faculty member must log in with this temporary password and will be prompted to change it immediately.
              </p>
            </div>
          </div>
          <button
            onClick={() => setTempPassAlert(null)}
            className="px-3 py-1 bg-indigo-200 dark:bg-indigo-800 hover:bg-indigo-300 rounded-lg text-xs font-semibold cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Grid of Teacher Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTeachers.map((t) => {
          const status = t.status || (t.isActive ? 'active' : 'inactive');
          return (
            <div
              key={t.id}
              className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-2xl shadow-2xs hover:shadow-md transition space-y-3"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={
                      t.avatarUrl ||
                      `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(t.name)}`
                    }
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                  />
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-1.5">
                      {t.name}
                      {t.role === 'dept_admin' && (
                        <span className="p-0.5 bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 rounded-md text-[10px] font-bold">
                          HOD
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                      <Mail className="w-3 h-3 text-slate-400" />
                      {t.email}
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

              {/* Department Info */}
              <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl text-xs flex justify-between items-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Department</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                  <Building className="w-3 h-3 text-indigo-500" />
                  {t.departmentName || 'Computer Science'}
                </span>
              </div>

              {/* ERP Metadata */}
              <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-1 bg-slate-50/50 dark:bg-slate-800/30 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="flex justify-between">
                  <span>Created By:</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{t.createdBy || 'Dept Admin'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Last Sign-In:</span>
                  <span className="font-mono text-[10px]">{t.lastLoginAt ? `${t.lastLoginAt} ${t.lastLoginTime || ''}` : 'Never'}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setResetModalUser(t)}
                  className="flex-1 py-1.5 px-2 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition cursor-pointer"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Reset Pass</span>
                </button>

                <select
                  value={status}
                  onChange={(e) => handleStatusChange(t.id, e.target.value as UserStatus)}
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

      {/* Add Teacher Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-indigo-600" />
              <span>Provision Teacher Account</span>
            </h3>

            <form onSubmit={handleCreateTeacher} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Hassan Raza"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Official Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. hassan.raza@suams.edu.pk"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Department
                </label>
                <select
                  value={form.departmentName}
                  onChange={(e) => setForm({ ...form, departmentName: e.target.value, departmentId: `dept-${e.target.value.toLowerCase().replace(/\s+/g, '-')}` })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                >
                  <option value="Computer Science">Computer Science</option>
                  <option value="Electrical Engineering">Electrical Engineering</option>
                  <option value="Software Engineering">Software Engineering</option>
                  <option value="Management Sciences">Management Sciences</option>
                </select>
              </div>

              <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-indigo-900 dark:text-indigo-200 text-[11px] rounded-xl space-y-1">
                <p className="font-bold flex items-center gap-1">
                  <KeyRound className="w-3.5 h-3.5 text-indigo-600" /> Temporary Password Assigned
                </p>
                <p>
                  A temporary password <strong>TempPass@2026</strong> will be assigned. The teacher will be forced to change it on their first login.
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
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs cursor-pointer"
                >
                  Provision Account
                </button>
              </div>
            </form>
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
                Reset Teacher Password?
              </h3>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300">
              This will assign a temporary password to <strong>{resetModalUser.name}</strong> ({resetModalUser.email}) and require them to change it on their next login.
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
