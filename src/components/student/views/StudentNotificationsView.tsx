import React, { useState } from 'react';
import { Bell, Check, Trash2, AlertTriangle, ScanLine, Clock, Calendar, ShieldCheck } from 'lucide-react';
import { showToast } from '../../ui/toast';

interface StudentNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'warning' | 'info' | 'success' | 'alert';
  read: boolean;
}

const INITIAL_NOTIFICATIONS: StudentNotification[] = [
  {
    id: 'notif-1',
    title: 'Low Attendance Alert (CSC201)',
    message: 'Your attendance in Object Oriented Programming has dropped to 58.3%. Please consult your course instructor.',
    timestamp: '10 minutes ago',
    type: 'warning',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'Lecture Live QR Session Started',
    message: 'Dr. Fatima Khan has opened a live dynamic QR session for CS301 (Data Structures) in CS Lab 01.',
    timestamp: '1 hour ago',
    type: 'info',
    read: false,
  },
  {
    id: 'notif-3',
    title: 'Offline Attendance Synced',
    message: 'Your 2 queued local attendance scans were successfully synced with the server.',
    timestamp: 'Yesterday at 04:15 PM',
    type: 'success',
    read: true,
  },
  {
    id: 'notif-4',
    title: 'Room Location Changed',
    message: 'CS101 (Intro to Programming) next lecture relocated to CS Lab 03 Academic Block B.',
    timestamp: '2 days ago',
    type: 'alert',
    read: true,
  },
];

export const StudentNotificationsView: React.FC = () => {
  const [notifications, setNotifications] = useState<StudentNotification[]>(INITIAL_NOTIFICATIONS);

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
    showToast.success('Updated', 'All notifications marked as read.');
  };

  const clearNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
    showToast.info('Cleared', 'Notification removed.');
  };

  const markSingleRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span>Student Notifications & System Alerts</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time session alerts, low attendance warnings, and automated server sync receipts.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-semibold transition cursor-pointer"
            >
              <Check className="w-4 h-4 text-emerald-500" />
              <span>Mark All Read</span>
            </button>
          )}
        </div>
      </div>

      {/* List Container */}
      <div className="space-y-3">
        {notifications.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 p-12 text-center rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-2">
            <Bell className="w-8 h-8 text-slate-300 mx-auto" />
            <h3 className="font-bold text-slate-700 dark:text-slate-300 text-sm">No Notifications</h3>
            <p className="text-xs text-slate-400">You're all caught up!</p>
          </div>
        ) : (
          notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => markSingleRead(n.id)}
              className={`p-5 rounded-2xl border transition-all flex items-start justify-between gap-4 cursor-pointer ${
                !n.read
                  ? 'bg-blue-50/40 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900/40 shadow-2xs'
                  : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 opacity-80'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`p-2.5 rounded-xl shrink-0 mt-0.5 ${
                    n.type === 'warning'
                      ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                      : n.type === 'success'
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                  }`}
                >
                  {n.type === 'warning' ? (
                    <AlertTriangle className="w-5 h-5" />
                  ) : n.type === 'success' ? (
                    <ShieldCheck className="w-5 h-5" />
                  ) : (
                    <ScanLine className="w-5 h-5" />
                  )}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">{n.title}</h4>
                    {!n.read && <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{n.message}</p>
                  <span className="text-[10px] font-mono text-slate-400 block pt-1">{n.timestamp}</span>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  clearNotification(n.id);
                }}
                className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition cursor-pointer"
                title="Dismiss"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
