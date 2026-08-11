import React, { useState } from 'react';
import { Bell, AlertTriangle, CheckCircle2, Clock, Trash2, ShieldAlert, Sparkles, Check } from 'lucide-react';
import { showToast } from '../ui/toast';

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'alert' | 'info' | 'success';
  read: boolean;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'Low Attendance Warning',
    message: 'Your attendance in Object Oriented Programming is 58% (below 75% threshold).',
    time: '10m ago',
    type: 'alert',
    read: false,
  },
  {
    id: '2',
    title: 'Active QR Session Live',
    message: 'Web Engineering Section B session started by Dr. Sarah Khan.',
    time: '25m ago',
    type: 'info',
    read: false,
  },
  {
    id: '3',
    title: 'Offline Sync Successful',
    message: '3 offline scans automatically synced to backend servers.',
    time: '1h ago',
    type: 'success',
    read: false,
  },
  {
    id: '4',
    title: 'Department Audit Completed',
    message: 'Computer Science Q1 Attendance audit passed with 99.4% accuracy.',
    time: '2h ago',
    type: 'info',
    read: true,
  },
];

export const NotificationMenu: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast.success('Notifications Updated', 'All notifications marked as read.');
  };

  const handleClearAll = () => {
    setNotifications([]);
    showToast.info('Cleared', 'Notification queue cleared.');
  };

  const handleToggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  const displayed = filter === 'unread' ? notifications.filter((n) => !n.read) : notifications;

  return (
    <div className="relative">
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl relative transition cursor-pointer"
        aria-label="Open notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500 ring-2 ring-white dark:ring-slate-900"></span>
          </span>
        )}
      </button>

      {/* Overlay Dropdown */}
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 p-4 space-y-3 animate-in fade-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-slate-900 dark:text-slate-100">Notifications</span>
                {unreadCount > 0 && (
                  <span className="bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full text-[11px] font-bold">
                    {unreadCount} New
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 text-xs">
                {unreadCount > 0 && (
                  <button
                    onClick={handleMarkAllRead}
                    className="text-blue-600 dark:text-blue-400 hover:underline font-medium text-[11px] cursor-pointer"
                  >
                    Mark all read
                  </button>
                )}
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-medium">
              <button
                onClick={() => setFilter('all')}
                className={`flex-1 py-1 rounded-lg text-center transition cursor-pointer ${
                  filter === 'all'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs font-semibold'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                All ({notifications.length})
              </button>
              <button
                onClick={() => setFilter('unread')}
                className={`flex-1 py-1 rounded-lg text-center transition cursor-pointer ${
                  filter === 'unread'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs font-semibold'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Unread ({unreadCount})
              </button>
            </div>

            {/* List */}
            <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
              {displayed.length === 0 ? (
                <div className="py-8 text-center text-slate-400 dark:text-slate-500 space-y-2">
                  <Sparkles className="w-8 h-8 mx-auto text-slate-300 dark:text-slate-600" />
                  <p className="text-xs font-medium">No notifications to display</p>
                </div>
              ) : (
                displayed.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => handleToggleRead(n.id)}
                    className={`p-3 rounded-xl border text-xs transition cursor-pointer relative ${
                      !n.read
                        ? 'bg-blue-50/50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900/50'
                        : 'bg-slate-50 dark:bg-slate-800/40 border-slate-100 dark:border-slate-800/80 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {n.type === 'alert' && <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0" />}
                        {n.type === 'info' && <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />}
                        {n.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                        <span className="font-bold text-slate-800 dark:text-slate-200">{n.title}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 flex items-center gap-1 shrink-0">
                        <Clock className="w-3 h-3" /> {n.time}
                      </span>
                    </div>

                    <p className="text-slate-600 dark:text-slate-400 text-[11px] mt-1 leading-normal">
                      {n.message}
                    </p>

                    {!n.read && (
                      <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-blue-600" />
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {notifications.length > 0 && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
                <button
                  onClick={handleClearAll}
                  className="text-slate-400 hover:text-red-500 flex items-center gap-1 text-[11px] transition cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" /> Clear list
                </button>
                <span className="text-[10px] text-slate-400">SUAMS Notification Engine</span>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
