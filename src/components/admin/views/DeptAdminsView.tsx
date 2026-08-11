import React, { useState, useEffect } from 'react';
import { UserCheck, Plus, Search, Shield, KeyRound, CheckCircle2, XCircle, AlertTriangle, Building, Clock, Calendar, Mail } from 'lucide-react';
import { User, UserStatus } from '../../../types';
import { api } from '../../../services/api';
import { showToast } from '../../ui/toast';
import { useAuth } from '../../../context/AuthContext';

export const DeptAdminsView: React.FC = () => {
  const { user: currentUser } = useAuth();
  const [admins, setAdmins] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [resetModalUser, setResetModalUser] = useState<User | null>(null);

  // Form states
  const [form, setForm] = useState({
    name: '',
    email: '',
    departmentId: 'dept-1',
    departmentName: 'Computer Science'
  });

  const [tempPassAlert, setTempPassAlert] = useState<{ user: string; tempPass: string } | null>(null);

  const fetchAdmins = async () => {
    setLoading(true);
    try {
      const res = await api.getUsers('dept_admin');
      if (res.success && res.users) {
        setAdmins(res.users);
      }
    } catch (err) {
      console.error('Failed to fetch admins', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  const handleCreateDeptAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;

    try {
      const res = await api.createUser({
        name: form.name,
        email: form.email,
        role: 'dept_admin',
        departmentId: form.departmentId,
        departmentName: form.departmentName,
        creatorId: currentUser?.id,
        creatorName: currentUser?.name || 'Super Admin'
      });

      if (res.success && res.user) {
        setAdmins([res.user, ...admins]);
        setShowCreateModal(false);
        setForm({ name: '', email: '', departmentId: 'dept-1', departmentName: 'Computer Science' });
        setTempPassAlert({ user: res.user.name, tempPass: res.tempPassword || 'TempPass@2026' });
        showToast.success('Dept Admin Created', `${res.user.name} provisioned with temporary password.`);
      } else {
        showToast.error('Creation Failed', res.message || 'Error creating account.');
      }
    } catch (err: any) {
      showToast.error('Error', err.message || 'Failed to create account.');
    }
  };

  const handleStatusChange = async (targetUserId: string, newStatus: UserStatus) => {
    try {
      const res = await api.updateUserStatus(targetUserId, newStatus, currentUser?.id);
      if (res.success && res.user) {
        setAdmins(admins.map((a) => (a.id === targetUserId ? { ...a, status: newStatus, isActive: newStatus === 'active' } : a)));
        showToast.info('Status Updated', `Account status changed to ${newStatus.toUpperCase()}`);
      }
    } catch (err) {
      showToast.error('Failed', 'Could not update status');
    }
  };

  const handleResetPassword = async (targetUser: User) => {
    try {
      const res = await api.resetUserPassword(targetUser.id, 'TempPass@2026', currentUser?.id);
      if (res.success) {
        setAdmins(admins.map((a) => (a.id === targetUser.id ? { ...a, mustChangePassword: true } : a)));
        setResetModalUser(null);
        setTempPassAlert({ user: targetUser.name, tempPass: res.tempPassword || 'TempPass@2026' });
        showToast.success('Password Reset', `Temporary password generated for ${targetUser.name}`);
      }
    } catch (err) {
      showToast.error('Reset Failed', 'Unable to reset user password');
    }
  };

  const filteredAdmins = admins.filter(
    (a) =>
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (a.departmentName && a.departmentName.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Top Banner & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <span>Department Administrators Provisioning</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Super Admin Portal: Provision and manage Department Heads and Administrators.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Dept Admins..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100"
            />
          </div>

          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-semibold shadow-xs transition cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Create Dept Admin</span>
          </button>
        </div>
      </div>

      {/* Temporary Password Notification Banner */}
      {tempPassAlert && (
        <div className="p-4 bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800/80 rounded-2xl text-xs text-purple-900 dark:text-purple-200 flex items-center justify-between shadow-xs animate-fade-in">
          <div className="flex items-center gap-3">
            <KeyRound className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0" />
            <div>
              <p className="font-bold">Temporary Password Issued for {tempPassAlert.user}:</p>
              <p className="font-mono text-sm bg-purple-100 dark:bg-purple-900/80 px-2.5 py-0.5 rounded-lg inline-block my-1 text-purple-800 dark:text-purple-200 font-extrabold">
                {tempPassAlert.tempPass}
              </p>
              <p className="text-[11px] text-purple-700 dark:text-purple-300">
                The user will be required to change this temporary password on their first login.
              </p>
            </div>
          </div>
          <button
            onClick={() => setTempPassAlert(null)}
            className="px-3 py-1 bg-purple-200 dark:bg-purple-800 hover:bg-purple-300 rounded-lg text-xs font-semibold cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredAdmins.map((admin) => {
          const status = admin.status || (admin.isActive ? 'active' : 'inactive');
          return (
            <div
              key={admin.id}
              className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-2xl shadow-2xs hover:shadow-md transition space-y-4 relative"
            >
              {/* Card Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={
                      admin.avatarUrl ||
                      `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(admin.name)}`
                    }
                    alt={admin.name}
                    className="w-11 h-11 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                  />
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                      {admin.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                      <Mail className="w-3 h-3 text-slate-400" />
                      {admin.email}
                    </p>
                  </div>
                </div>

                {/* Status Badge */}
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

              {/* Department & Role Info */}
              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl space-y-1.5 text-xs">
                <div className="flex justify-between items-center text-slate-600 dark:text-slate-300">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Department</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                    <Building className="w-3 h-3 text-purple-500" />
                    {admin.departmentName || 'Computer Science'}
                  </span>
                </div>

                <div className="flex justify-between items-center text-slate-600 dark:text-slate-300 pt-1 border-t border-slate-200 dark:border-slate-700/60">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">First Login Status</span>
                  <span className={`font-semibold ${admin.mustChangePassword ? 'text-amber-600' : 'text-emerald-600'}`}>
                    {admin.mustChangePassword ? 'Temp Password Pending' : 'Password Configured'}
                  </span>
                </div>
              </div>

              {/* ERP Metadata */}
              <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-1 bg-slate-50/50 dark:bg-slate-800/30 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="flex justify-between">
                  <span>Created By:</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{admin.createdBy || 'Super Admin'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Created Date:</span>
                  <span className="font-mono text-[10px]">{admin.createdAt?.substring(0, 10) || '2026-01-01'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Last Login:</span>
                  <span className="font-mono text-[10px]">{admin.lastLoginAt ? `${admin.lastLoginAt} (${admin.lastLoginTime || ''})` : 'Never'}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setResetModalUser(admin)}
                  className="flex-1 py-1.5 px-2 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-900/60 text-amber-700 dark:text-amber-300 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition cursor-pointer"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Reset Pass</span>
                </button>

                <select
                  value={status}
                  onChange={(e) => handleStatusChange(admin.id, e.target.value as UserStatus)}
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

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Shield className="w-5 h-5 text-purple-600" />
              <span>Provision Department Administrator</span>
            </h3>

            <form onSubmit={handleCreateDeptAdmin} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Prof. Tariq Mahmood"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  University Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. tariq@cs.suams.edu.pk"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Assigned Department
                </label>
                <select
                  value={form.departmentName}
                  onChange={(e) => setForm({ ...form, departmentName: e.target.value, departmentId: `dept-${e.target.value.toLowerCase().replace(/\s+/g, '-')}` })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                >
                  <option value="Computer Science">Computer Science (CS)</option>
                  <option value="Electrical Engineering">Electrical Engineering (EE)</option>
                  <option value="Management Sciences">Management Sciences (MS)</option>
                  <option value="Software Engineering">Software Engineering (SE)</option>
                </select>
              </div>

              <div className="p-3 bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-purple-800 dark:text-purple-300 text-[11px] rounded-xl space-y-1">
                <p className="font-bold flex items-center gap-1">
                  <KeyRound className="w-3.5 h-3.5" /> Mandatory First Login Policy
                </p>
                <p>
                  A temporary password <strong>TempPass@2026</strong> will be assigned. The Department Admin will be forced to change it on their first sign-in.
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-semibold shadow-xs"
                >
                  Provision Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Password Reset Confirmation Modal */}
      {resetModalUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-sm rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-amber-600">
              <KeyRound className="w-6 h-6" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Reset Temporary Password?
              </h3>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300">
              This will generate a new temporary password for <strong>{resetModalUser.name}</strong> ({resetModalUser.email}) and require them to change it on their next login.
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
