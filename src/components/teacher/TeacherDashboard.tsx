import React, { useState, useEffect } from 'react';
import {
  Activity,
  Users,
  Calendar,
  Percent,
  QrCode,
  RefreshCw,
  Pause,
  Play,
  Square,
  UserPlus,
  CheckCircle2,
  Clock,
  Search,
  UserCheck
} from 'lucide-react';
import { api } from '../../services/api';
import { INITIAL_ATTENDANCE_RECORDS, INITIAL_ACTIVE_SESSION } from '../../data/dummyData';
import { AttendanceRecord, Session } from '../../types';

import { useUIStore } from '../../store/useUIStore';

import { TodaysClassesView } from './views/TodaysClassesView';
import { AttendanceView } from './views/AttendanceView';
import { GenerateQRView } from './views/GenerateQRView';
import { AttendanceHistoryView } from './views/AttendanceHistoryView';
import { TeacherReportsView } from './views/TeacherReportsView';
import { TeacherProfileView } from './views/TeacherProfileView';

export const TeacherDashboard: React.FC = () => {
  const activeTab = useUIStore((state) => state.activeTab);
  const [session, setSession] = useState<Session>(INITIAL_ACTIVE_SESSION);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [records, setRecords] = useState<AttendanceRecord[]>(INITIAL_ATTENDANCE_RECORDS);
  const [manualModalOpen, setManualModalOpen] = useState<boolean>(false);
  const [manualName, setManualName] = useState('');
  const [manualRoll, setManualRoll] = useState('');
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  // Fetch active session & initial QR code from server
  const fetchFreshQR = async () => {
    try {
      const res = await api.generateFreshQR(session.id, session.courseId);
      if (res.qrDataUrl) {
        setQrDataUrl(res.qrDataUrl);
        setTimeLeft(30);
      }
    } catch (err) {
      console.error('Error fetching QR', err);
    }
  };

  useEffect(() => {
    if (activeTab === 'dashboard') {
      fetchFreshQR();
    }
  }, [activeTab]);

  // 30-second rotating QR code timer
  useEffect(() => {
    if (isPaused || activeTab !== 'dashboard') return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          fetchFreshQR();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPaused, activeTab]);

  if (activeTab === 'todays_classes') return <TodaysClassesView />;
  if (activeTab === 'attendance') return <AttendanceView />;
  if (activeTab === 'generate_qr') return <GenerateQRView />;
  if (activeTab === 'attendance_history') return <AttendanceHistoryView />;
  if (activeTab === 'reports') return <TeacherReportsView />;
  if (activeTab === 'profile') return <TeacherProfileView />;

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualName || !manualRoll) return;

    const res = await api.manualAttendance(manualName, manualRoll);
    if (res.success && res.record) {
      setRecords((prev) => [res.record, ...prev]);
      setSession((prev) => ({ ...prev, presentCount: prev.presentCount + 1 }));
      setManualModalOpen(false);
      setManualName('');
      setManualRoll('');
      setActionMsg(`Manual attendance recorded for ${manualName}`);
      setTimeout(() => setActionMsg(null), 3000);
    }
  };

  const presentPercentage = Math.round((session.presentCount / session.totalEnrolled) * 100);

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6 font-sans">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Dashboard — Welcome back, Dr. Fatima Khan
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Manage your active dynamic QR sessions and monitor real-time student check-ins.
          </p>
        </div>

        <button
          onClick={fetchFreshQR}
          className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-semibold hover:bg-slate-800 transition shadow-xs self-start md:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5 text-blue-400" />
          Force Refresh QR
        </button>
      </div>

      {actionMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs rounded-2xl font-semibold flex items-center justify-between">
          <span>{actionMsg}</span>
          <span className="font-mono text-[10px]">SUAMS WS SYNCED</span>
        </div>
      )}

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1 */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-medium">Active Sessions</span>
            <div className="text-2xl font-extrabold text-slate-900">1</div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Live
            </span>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
            <Activity className="w-6 h-6" />
          </div>
        </div>

        {/* Stat 2 */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-medium">Total Students</span>
            <div className="text-2xl font-extrabold text-slate-900">120</div>
            <span className="text-[11px] text-slate-400">Across 4 courses</span>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Stat 3 */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-medium">Today's Sessions</span>
            <div className="text-2xl font-extrabold text-slate-900">3</div>
            <span className="text-[11px] text-slate-400">1 active, 2 pending</span>
          </div>
          <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        {/* Stat 4 */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-medium">Avg Attendance</span>
            <div className="text-2xl font-extrabold text-slate-900">74%</div>
            <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              +3%
            </span>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
            <Percent className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Active Session Live Section (Matches Screenshot 3) */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        {/* Card Header */}
        <div className="p-6 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-600 rounded-2xl shadow-lg shadow-blue-500/20">
              <QrCode className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                  Active Session
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight mt-0.5">
                {session.courseName} — {session.section} ({session.courseCode})
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold border border-slate-700 transition"
            >
              {isPaused ? <Play className="w-3.5 h-3.5 text-emerald-400" /> : <Pause className="w-3.5 h-3.5 text-amber-400" />}
              {isPaused ? 'Resume QR' : 'Pause QR'}
            </button>

            <button
              onClick={() => alert('Session ended and logged into audit records.')}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold shadow-xs transition"
            >
              <Square className="w-3.5 h-3.5" />
              End Session
            </button>
          </div>
        </div>

        {/* Split Content: QR Display Left vs Attendance Live Stream Right */}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Dynamic QR Generator */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center bg-slate-50 border border-slate-200/80 p-6 rounded-3xl text-center space-y-4">
            <div className="relative p-4 bg-white rounded-2xl shadow-md border border-slate-200">
              {qrDataUrl ? (
                <img src={qrDataUrl} alt="Dynamic QR Code" className="w-60 h-60 object-contain mx-auto" />
              ) : (
                <div className="w-60 h-60 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                  Generating QR...
                </div>
              )}

              {isPaused && (
                <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-xs rounded-2xl flex flex-col items-center justify-center text-white">
                  <Pause className="w-10 h-10 text-amber-400 mb-2" />
                  <span className="font-bold text-sm">QR Code Paused</span>
                </div>
              )}
            </div>

            {/* Countdown timer bar */}
            <div className="w-full max-w-xs space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1 text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-blue-600" /> Next refresh in:
                </span>
                <span className="font-mono text-blue-600">{timeLeft}s / 30s</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-blue-600 h-full rounded-full transition-all duration-1000 ease-linear"
                  style={{ width: `${(timeLeft / 30) * 100}%` }}
                />
              </div>
            </div>

            <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
              Cryptographically signed dynamic token with 30-second HMAC expiration window to eliminate proxy attendance.
            </p>
          </div>

          {/* Right Column: Attendance Status & Live Stream */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status Header */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-lg font-bold text-slate-900">Attendance Status</h4>
                <button
                  onClick={() => setManualModalOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-xl text-xs font-bold transition"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  Manual Entry
                </button>
              </div>

              {/* Progress counter */}
              <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-2xl space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-600">Present Students</span>
                  <span className="text-slate-900">
                    {session.presentCount} / {session.totalEnrolled} ({presentPercentage}%)
                  </span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${presentPercentage}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Live Check-in Stream List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Real-time Check-in Stream
                </span>
                <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span> Live Socket Sync
                </span>
              </div>

              <div className="divide-y divide-slate-100 border border-slate-200/80 rounded-2xl overflow-hidden bg-white">
                {records.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-3.5 flex items-center justify-between hover:bg-slate-50 transition text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 font-bold flex items-center justify-center text-xs">
                        {rec.studentName[0]}
                      </div>
                      <div>
                        <div className="font-bold text-slate-800">{rec.studentName}</div>
                        <div className="text-slate-400 text-[11px]">{rec.rollNumber}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                        {rec.method === 'qr_scan' ? 'QR Scan' : rec.method === 'offline_sync' ? 'Offline Sync' : 'Manual'}
                      </span>
                      <span className="font-mono text-slate-500 text-[11px]">{rec.markedAt}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Manual Entry Modal */}
      {manualModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl space-y-4 font-sans">
            <h3 className="text-lg font-bold text-slate-900">Manual Attendance Override</h3>
            <p className="text-xs text-slate-500">
              Override attendance record for students unable to scan QR code due to camera hardware failure.
            </p>

            <form onSubmit={handleManualSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Student Name</label>
                <input
                  type="text"
                  required
                  value={manualName}
                  onChange={(e) => setManualName(e.target.value)}
                  placeholder="e.g. Usman Ali"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Roll Number</label>
                <input
                  type="text"
                  required
                  value={manualRoll}
                  onChange={(e) => setManualRoll(e.target.value)}
                  placeholder="e.g. FA21-BCS-099"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setManualModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl text-xs font-medium hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-medium hover:bg-blue-700 shadow-sm"
                >
                  Confirm Override
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
