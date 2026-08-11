import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Users, Play, CheckCircle2, QrCode, Lock, Eye, AlertCircle } from 'lucide-react';
import { showToast } from '../../ui/toast';
import { useUIStore } from '../../../store/useUIStore';
import { api } from '../../../services/api';

export interface TimetableLecture {
  id: string;
  courseCode: string;
  courseName: string;
  teacherId: string;
  teacherName: string;
  program: string;
  semester: string;
  section: string;
  classroom: string;
  building: string;
  day: string;
  startTime: string;
  endTime: string;
  startMinutes: number;
  endMinutes: number;
  totalStudents: number;
  sessionId?: string;
  status: 'Scheduled' | 'Current Class' | 'Attendance Open' | 'Attendance Closed' | 'Completed';
  presentCount: number;
}

export const TodaysClassesView: React.FC = () => {
  const [lectures, setLectures] = useState<TimetableLecture[]>([]);
  const [loading, setLoading] = useState(true);
  const setActiveTab = useUIStore((state) => state.setActiveTab);

  const fetchTimetable = async () => {
    try {
      const res = await api.getTodaysTimetable();
      if (res.success && res.lectures) {
        setLectures(res.lectures);
      }
    } catch (err) {
      console.error('Failed to load timetable:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTimetable();
    const timer = setInterval(fetchTimetable, 10000); // refresh status every 10s
    return () => clearInterval(timer);
  }, []);

  const handleStartAttendance = async (lec: TimetableLecture) => {
    try {
      const res = await api.startAttendanceSession(lec.id, lec.teacherId, lec.teacherName);
      if (res.success) {
        showToast.success('Attendance Session Started', `Session ${res.session.id} launched for ${lec.courseCode} (${lec.section}). Dynamic QR is now active.`);
        fetchTimetable();
        setActiveTab('generate_qr');
      } else {
        showToast.error('Start Failed', res.message || 'Could not start attendance session.');
      }
    } catch {
      showToast.error('Server Error', 'Failed to communicate with session service.');
    }
  };

  const handleCloseAttendance = async (sessionId?: string) => {
    if (!sessionId) return;
    try {
      const res = await api.closeAttendanceSession(sessionId);
      if (res.success) {
        showToast.info('Attendance Closed', `Session ${sessionId} has been closed. Dynamic QR invalidated.`);
        fetchTimetable();
      }
    } catch {
      showToast.error('Server Error', 'Failed to close attendance session.');
    }
  };

  const handleProjectQR = () => {
    setActiveTab('generate_qr');
  };

  const handleViewRoster = () => {
    setActiveTab('attendance');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span>Today's Lecture Schedule</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Independent Lecture Attendance Sessions • KIU Timetable Integrated
          </p>
        </div>

        <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 px-3.5 py-1.5 rounded-xl text-xs font-bold border border-blue-200/60 dark:border-blue-900/50">
          <Clock className="w-4 h-4 text-blue-600" />
          <span>Teacher Manual Control • On-Demand Session</span>
        </div>
      </div>

      {/* Schedule Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {lectures.map((lec) => {
          const isCurrentClass = lec.status === 'Current Class';
          const isOpen = lec.status === 'Attendance Open';
          const isClosed = lec.status === 'Attendance Closed' || lec.status === 'Completed';

          return (
            <div
              key={lec.id}
              className={`p-6 rounded-2xl border shadow-2xs transition-all space-y-4 ${
                isOpen
                  ? 'bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 text-white border-emerald-500/50 ring-2 ring-emerald-500/30'
                  : isCurrentClass
                  ? 'bg-gradient-to-br from-blue-950 via-slate-900 to-slate-950 text-white border-blue-500/50 ring-2 ring-blue-500/20'
                  : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-slate-200/80 dark:border-slate-800'
              }`}
            >
              {/* Top Badge & Time */}
              <div className="flex items-center justify-between">
                <span
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                    isOpen
                      ? 'bg-emerald-500 text-white animate-pulse'
                      : isCurrentClass
                      ? 'bg-amber-500 text-slate-950 font-bold animate-pulse'
                      : isClosed
                      ? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                      : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                  }`}
                >
                  {isOpen
                    ? '• Attendance Open'
                    : isCurrentClass
                    ? '⚡ Current Lecture Slot'
                    : isClosed
                    ? '✓ Session Closed'
                    : 'Scheduled'}
                </span>

                <div
                  className={`flex items-center gap-1.5 text-xs font-mono font-bold ${
                    isOpen || isCurrentClass ? 'text-blue-300' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  {lec.startTime} - {lec.endTime}
                </div>
              </div>

              {/* Course Title */}
              <div>
                <span
                  className={`text-xs font-bold ${
                    isOpen || isCurrentClass ? 'text-blue-400' : 'text-blue-600 dark:text-blue-400'
                  }`}
                >
                  {lec.courseCode} • {lec.section} ({lec.program})
                </span>
                <h3 className="text-base font-extrabold tracking-tight mt-0.5">{lec.courseName}</h3>
              </div>

              {/* Venue & Enrolled info */}
              <div
                className={`p-3 rounded-xl grid grid-cols-2 gap-2 text-xs font-semibold ${
                  isOpen || isCurrentClass
                    ? 'bg-slate-900/80 text-slate-300 border border-slate-800'
                    : 'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center gap-1.5 truncate">
                  <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="truncate">
                    {lec.classroom} ({lec.building})
                  </span>
                </div>
                <div className="flex items-center gap-1.5 justify-end">
                  <Users className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>
                    {isOpen || isClosed
                      ? `${lec.presentCount}/${lec.totalStudents} Scanned`
                      : `${lec.totalStudents} Enrolled`}
                  </span>
                </div>
              </div>

              {/* Actions according to required workflow */}
              <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800/80">
                <button
                  onClick={handleViewRoster}
                  className={`text-xs font-bold flex items-center gap-1 cursor-pointer ${
                    isOpen || isCurrentClass
                      ? 'text-blue-300 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Roster</span>
                </button>

                <div className="flex items-center gap-2">
                  {/* Action Buttons for Attendance Open */}
                  {isOpen ? (
                    <>
                      <button
                        onClick={handleProjectQR}
                        className="flex items-center gap-1.5 px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-xs transition cursor-pointer"
                      >
                        <QrCode className="w-3.5 h-3.5" />
                        <span>Project Live QR</span>
                      </button>

                      <button
                        onClick={() => handleCloseAttendance(lec.sessionId)}
                        className="flex items-center gap-1.5 px-3 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold shadow-xs transition cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>Close</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleStartAttendance(lec)}
                        className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-xs transition cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>{isClosed ? 'Re-open Session' : 'Start Attendance'}</span>
                      </button>

                      {isClosed && (
                        <button
                          onClick={handleViewRoster}
                          className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                          <span>Roster</span>
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
