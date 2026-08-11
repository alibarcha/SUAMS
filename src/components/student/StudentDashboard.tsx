import React, { useState } from 'react';
import {
  AlertTriangle,
  FileBarChart,
  BookOpen,
  Calendar,
  Bell,
  ScanLine,
  Camera,
  CheckCircle2,
  Clock,
  WifiOff,
  Zap
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useUIStore } from '../../store/useUIStore';
import { INITIAL_COURSES } from '../../data/dummyData';
import { api } from '../../services/api';

import { ScanQRView } from './views/ScanQRView';
import { StudentAttendanceHistoryView } from './views/StudentAttendanceHistoryView';
import { AttendancePercentageView } from './views/AttendancePercentageView';
import { StudentNotificationsView } from './views/StudentNotificationsView';
import { StudentProfileView } from './views/StudentProfileView';

export const StudentDashboard: React.FC = () => {
  const activeTab = useUIStore((state) => state.activeTab);
  const { user, isOffline, addOfflineScan } = useAuth();
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [scanning, setScanning] = useState(false);
  const [scanSuccess, setScanSuccess] = useState<string | null>(null);
  const [scanError, setScanError] = useState<string | null>(null);

  if (activeTab === 'scan_qr' || activeTab === 'qr_scanner') return <ScanQRView />;
  if (activeTab === 'attendance_history') return <StudentAttendanceHistoryView />;
  if (activeTab === 'attendance_percentage' || activeTab === 'my_attendance') return <AttendancePercentageView />;
  if (activeTab === 'notifications') return <StudentNotificationsView />;
  if (activeTab === 'profile') return <StudentProfileView />;

  const handleSimulateScan = async () => {
    setScanning(true);
    setScanSuccess(null);
    setScanError(null);

    setTimeout(async () => {
      setScanning(false);

      if (isOffline) {
        addOfflineScan({
          qrToken: 'suams_offline_qr_token',
          studentId: user?.id || 'u-student-1'
        });
        setScanSuccess('Scan queued in local storage! Auto-sync will run when connection restores.');
        return;
      }

      try {
        const activeRes = await api.getActiveSession();
        const res = await api.markAttendance({
          qrToken: activeRes.qrToken,
          studentId: user?.id || 'u-student-1'
        });

        if (res.success) {
          setScanSuccess(res.message);
          // Update Web Engineering attendance locally for immediate feedback
          setCourses((prev) =>
            prev.map((c) =>
              c.code === 'CSC302' ? { ...c, attendanceRate: Math.min(100, c.attendanceRate + 3) } : c
            )
          );
        } else {
          setScanError(res.message);
        }
      } catch (err: any) {
        setScanError('Failed to verify QR token with server.');
      }
    }, 1200);
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6 font-sans">
      {/* Top Red Low Attendance Warning Banner (Matches Screenshot 4) */}
      <div className="p-4 bg-rose-50 border border-rose-200 text-rose-900 rounded-3xl flex items-start gap-3 shadow-xs">
        <div className="p-2 bg-rose-500 text-white rounded-xl shrink-0 mt-0.5">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-sm text-rose-900">Low Attendance Warning</h4>
          <p className="text-xs text-rose-700 mt-0.5 leading-relaxed">
            You have dropped below the mandatory <span className="font-bold text-rose-900">75%</span> threshold in{' '}
            <span className="font-bold">Object Oriented Programming (58%)</span>. Immediate action is required to avoid examination penalties and debarment.
          </p>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1 */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-medium">Overall Attendance</span>
            <div className="text-2xl font-extrabold text-slate-900">78%</div>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              Target: 75%
            </span>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
            <FileBarChart className="w-6 h-6" />
          </div>
        </div>

        {/* Stat 2 */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-medium">Courses Enrolled</span>
            <div className="text-2xl font-extrabold text-slate-900">5</div>
            <span className="text-[11px] text-slate-400">Current semester</span>
          </div>
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        {/* Stat 3 */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-medium">Sessions Today</span>
            <div className="text-2xl font-extrabold text-slate-900">3</div>
            <span className="text-[11px] text-slate-400">1 completed, 2 remaining</span>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        {/* Stat 4 */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-medium">Low Alerts</span>
            <div className="text-2xl font-extrabold text-rose-600">2</div>
            <span className="text-[11px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
              Requires attention
            </span>
          </div>
          <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl">
            <Bell className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Grid: My Courses Table (Left) + Active Scanner Card (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: My Courses Attendance Table */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">My Courses Attendance</h3>
              <p className="text-xs text-slate-500 mt-0.5">Semester breakdown per subject roster</p>
            </div>
            <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-xl">
              Fall 2026
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 uppercase font-bold text-[10px] tracking-wider">
                  <th className="pb-3">Course</th>
                  <th className="pb-3">Teacher</th>
                  <th className="pb-3 text-center">Status</th>
                  <th className="pb-3 text-right">Attendance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {courses.map((course) => (
                  <tr key={course.id} className="hover:bg-slate-50 transition">
                    <td className="py-3.5 pr-2">
                      <div className="font-bold text-slate-800">{course.name}</div>
                      <div className="text-slate-400 font-mono text-[11px]">{course.code}</div>
                    </td>
                    <td className="py-3.5 text-slate-600">{course.teacherName}</td>
                    <td className="py-3.5 text-center">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          course.status === 'Good'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : course.status === 'Low'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}
                      >
                        {course.status}
                      </span>
                    </td>
                    <td className="py-3.5 text-right font-extrabold text-sm text-slate-900">
                      {course.attendanceRate}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Active Session QR Scanner (Matches Screenshot 4) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <h3 className="text-lg font-bold text-slate-900">Active Session</h3>
            </div>
            <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2.5 py-1 rounded-full border border-emerald-200">
              Web Engineering
            </span>
          </div>

          {/* Camera Frame Simulation */}
          <div className="relative bg-slate-950 rounded-2xl p-6 text-white text-center flex flex-col items-center justify-center min-h-[260px] border border-slate-800 overflow-hidden">
            {/* Viewfinder crosshairs */}
            <div className="absolute inset-8 border-2 border-dashed border-blue-500/50 rounded-2xl pointer-events-none flex items-center justify-center">
              <ScanLine className="w-12 h-12 text-blue-400 animate-pulse" />
            </div>

            <div className="relative z-10 space-y-3">
              <div className="p-3 bg-blue-600/20 text-blue-400 rounded-full w-12 h-12 mx-auto flex items-center justify-center border border-blue-500/30">
                <Camera className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-sm text-white">Scanner Ready</h4>
              <p className="text-xs text-slate-400 max-w-xs">
                Position the dynamic 30s QR code shown on the classroom screen inside this viewfinder.
              </p>

              <div className="flex items-center justify-center gap-2 text-xs font-mono text-emerald-400">
                <Clock className="w-3.5 h-3.5" />
                Session ends in: 04:32
              </div>
            </div>
          </div>

          {scanSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs rounded-xl flex items-start gap-2 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{scanSuccess}</span>
            </div>
          )}

          {scanError && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-start gap-2 font-medium">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{scanError}</span>
            </div>
          )}

          {isOffline && (
            <div className="p-3 bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-xl flex items-center gap-2">
              <WifiOff className="w-4 h-4 text-amber-600" />
              <span>Offline mode active. Scans will queue locally in PWA storage.</span>
            </div>
          )}

          <button
            onClick={handleSimulateScan}
            disabled={scanning}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition text-xs"
          >
            {scanning ? (
              <>
                <Zap className="w-4 h-4 animate-spin text-amber-300" />
                Validating HMAC Token & Expire Window...
              </>
            ) : (
              <>
                <ScanLine className="w-4 h-4" />
                Scan Dynamic QR Code
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
