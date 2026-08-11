import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useUIStore } from '../../store/useUIStore';
import { UserAvatar } from './UserAvatar';
import { RoleBadge } from './RoleBadge';
import {
  ChevronDown,
  User,
  Settings,
  LogOut,
  FileText,
  Moon,
  Sun,
} from 'lucide-react';
import { showToast } from '../ui/toast';

export const ProfileMenu: React.FC = () => {
  const { user, role, logout } = useAuth();
  const { theme, toggleTheme, setActiveTab } = useUIStore();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    setOpen(false);
    showToast.success('Signed Out', 'You have been signed out successfully.');
    logout();
  };

  return (
    <div className="relative">
      {/* Trigger Pill */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
        aria-label="User profile menu"
      >
        <UserAvatar
          src={user?.avatarUrl}
          name={user?.name || 'User'}
          size="sm"
          status="online"
        />

        <div className="hidden md:block text-left">
          <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate max-w-[120px]">
            {user?.name || 'Ahmad Raza'}
          </div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 capitalize truncate">
            {role === 'dept_admin' ? 'Dept Admin' : role}
          </div>
        </div>

        <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
      </button>

      {/* Profile Dropdown */}
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 p-3 space-y-3 animate-in fade-in zoom-in-95 duration-150">
            {/* User Info Card */}
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-3">
              <UserAvatar
                src={user?.avatarUrl}
                name={user?.name || 'User'}
                size="md"
                status="online"
              />
              <div className="overflow-hidden">
                <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100 truncate">
                  {user?.name || 'Ahmad Raza'}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {user?.email || 'student@suams.edu.pk'}
                </div>
                <div className="mt-1">
                  <RoleBadge role={role} />
                </div>
              </div>
            </div>

            {/* Nav Shortcuts */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-2 space-y-0.5 text-xs font-medium">
              <button
                onClick={() => {
                  setActiveTab('profile');
                  setOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                <User className="w-4 h-4 text-blue-500" />
                <span>My Profile</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('settings');
                  setOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                <Settings className="w-4 h-4 text-emerald-500" />
                <span>Account Settings</span>
              </button>

              <button
                onClick={() => {
                  toggleTheme();
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-500" />}
                  <span>{theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>
                </div>
                <span className="text-[10px] text-slate-400 uppercase font-bold">{theme}</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('docs');
                  setOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                <FileText className="w-4 h-4 text-purple-500" />
                <span>FYP Architecture Specs</span>
              </button>
            </div>

            {/* Logout */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-2">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 font-semibold transition cursor-pointer text-xs"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
