import React, { useState, useEffect } from 'react';
import { QrCode, RefreshCw, Pause, Play, Maximize2, Minimize2, MapPin, ShieldCheck, Clock, Users, Activity, Lock, CheckCircle2 } from 'lucide-react';
import { api } from '../../../services/api';
import { showToast } from '../../ui/toast';
import { useUIStore } from '../../../store/useUIStore';

export const GenerateQRView: React.FC = () => {
  const [session, setSession] = useState<any>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [records, setRecords] = useState<any[]>([]);
  const setActiveTab = useUIStore((state) => state.setActiveTab);

  const fetchSessionAndQR = async () => {
    try {
      const res = await api.getActiveSession();
      if (res && res.session) {
        setSession(res.session);
        if (res.qrDataUrl) {
          setQrDataUrl(res.qrDataUrl);
        }
      }

      const freshQR = await api.generateFreshQR(res?.session?.id, res?.session?.courseId);
      if (freshQR.qrDataUrl) {
        setQrDataUrl(freshQR.qrDataUrl);
        setTimeLeft(30);
      }

      if (res?.session?.id) {
        const recRes = await api.getSessionRecords(res.session.id);
        if (recRes && recRes.records) {
          setRecords(recRes.records);
        }
      }
    } catch (err) {
      console.error('QR fetch error:', err);
    }
  };

  useEffect(() => {
    fetchSessionAndQR();
    const interval = setInterval(() => {
      if (session?.id) {
        api.getSessionRecords(session.id).then((r) => {
          if (r && r.records) setRecords(r.records);
        });
      }
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          fetchSessionAndQR();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused, session?.id]);

  const handleForceRefresh = () => {
    fetchSessionAndQR();
    showToast.success('Token Refreshed', 'New cryptographic 30s HMAC-SHA256 QR generated.');
  };

  const handleCloseSession = async () => {
    if (!session?.id) return;
    try {
      const res = await api.closeAttendanceSession(session.id);
      if (res.success) {
        showToast.info('Attendance Closed', `Session ${session.id} is now closed. Dynamic QR invalidated.`);
        setActiveTab('todays_classes');
      }
    } catch {
      showToast.error('Error', 'Failed to close session.');
    }
  };

  if (!session) {
    return (
      <div className="p-8 text-center text-slate-500">
        <Clock className="w-8 h-8 mx-auto text-blue-500 animate-spin mb-2" />
        <p className="text-sm font-semibold">Initializing Active Session & Dynamic QR...</p>
      </div>
    );
  }

  const isClosed = session.status === 'closed' || session.status === 'Attendance Closed';

  return (
    <div className={`space-y-6 ${isFullscreen ? 'fixed inset-0 z-50 bg-slate-950 p-8 overflow-y-auto flex flex-col justify-center items-center' : ''}`}>
      {/* Header Bar */}
      {!isFullscreen && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 rounded-md font-mono font-bold text-[11px]">
                Session ID: {session.id}
              </span>
              <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded-md font-bold text-[11px]">
                {session.section}
              </span>
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2 mt-1">
              <QrCode className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span>{session.courseName} ({session.courseCode})</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {!isClosed && (
              <>
                <button
                  onClick={() => setIsPaused(!isPaused)}
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-semibold transition cursor-pointer"
                >
                  {isPaused ? <Play className="w-4 h-4 text-emerald-500" /> : <Pause className="w-4 h-4 text-amber-500" />}
                  <span>{isPaused ? 'Resume' : 'Pause'}</span>
                </button>

                <button
                  onClick={handleForceRefresh}
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-xs transition cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Refresh</span>
                </button>
              </>
            )}

            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition cursor-pointer"
              title="Toggle Projector Fullscreen"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            {!isClosed && (
              <button
                onClick={handleCloseSession}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-xs transition cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>Close Session</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Display Box */}
      <div className={`grid grid-cols-1 ${isFullscreen ? 'max-w-2xl w-full' : 'lg:grid-cols-12'} gap-6 items-center`}>
        {/* Left Column - Large Projected QR */}
        <div className={`${isFullscreen ? 'w-full' : 'lg:col-span-7'} bg-slate-900 text-white p-8 rounded-3xl border border-slate-800 shadow-xl flex flex-col items-center justify-center space-y-6 text-center relative`}>
          {isFullscreen && (
            <button
              onClick={() => setIsFullscreen(false)}
              className="absolute top-4 right-4 p-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition cursor-pointer flex items-center gap-1 text-xs"
            >
              <Minimize2 className="w-4 h-4" /> Exit Fullscreen
            </button>
          )}

          <div className="space-y-1">
            <span className="px-3 py-1 bg-blue-500/20 text-blue-400 font-bold text-xs rounded-full inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              SUAMS DYNAMIC SESSION: {session.id}
            </span>
            <h3 className="text-2xl font-extrabold text-white mt-1">{session.courseName}</h3>
            <p className="text-xs text-slate-400 font-mono">
              Venue: {session.classroom || 'Lab-1'} • Section: {session.section}
            </p>
          </div>

          {/* QR Container */}
          <div className="relative p-6 bg-white rounded-3xl shadow-2xl border-4 border-blue-500/30">
            {isClosed ? (
              <div className="w-64 h-64 sm:w-72 sm:h-72 bg-slate-100 rounded-2xl flex flex-col items-center justify-center text-slate-800 p-4">
                <Lock className="w-12 h-12 text-rose-500 mb-2" />
                <span className="font-black text-sm text-slate-900">ATTENDANCE CLOSED</span>
                <p className="text-[11px] text-slate-500 mt-1">This session is no longer accepting scans.</p>
              </div>
            ) : qrDataUrl ? (
              <img src={qrDataUrl} alt="Dynamic Class QR" className="w-64 h-64 sm:w-72 sm:h-72 object-contain" />
            ) : (
              <div className="w-64 h-64 sm:w-72 sm:h-72 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400">
                Generating Token...
              </div>
            )}

            {isPaused && !isClosed && (
              <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-xs rounded-2xl flex flex-col items-center justify-center text-white">
                <Pause className="w-12 h-12 text-amber-400 mb-2" />
                <span className="font-bold text-base">QR Rotation Paused</span>
              </div>
            )}
          </div>

          {/* Countdown timer bar */}
          {!isClosed && (
            <div className="w-full max-w-sm space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                <span className="flex items-center gap-1 text-slate-400">
                  <Clock className="w-4 h-4 text-blue-400" /> Dynamic HMAC-SHA256 Token TTL:
                </span>
                <span className="font-mono text-blue-400 text-sm">{timeLeft}s / 30s</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden p-0.5 border border-slate-700">
                <div
                  className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full transition-all duration-1000 ease-linear"
                  style={{ width: `${(timeLeft / 30) * 100}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Section Match Enforced ({session.section})
            </span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" /> Cryptographically Signed Token
            </span>
          </div>
        </div>

        {/* Right Column - Attendance Summary in Non-Fullscreen */}
        {!isFullscreen && (
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-600 animate-pulse" />
                  <span>Live Stream Check-ins</span>
                </h3>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  {records.length} Scanned
                </span>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-500">Scan Progress</span>
                  <span className="text-blue-600 dark:text-blue-400">
                    {records.length} / {session.totalEnrolled || 45} Students
                  </span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-3 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (records.length / (session.totalEnrolled || 45)) * 100)}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2.5">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Real-Time Scan Log
                </span>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {records.length === 0 ? (
                    <div className="p-4 text-center text-xs text-slate-400">
                      Waiting for student QR scans...
                    </div>
                  ) : (
                    records.map((r) => (
                      <div
                        key={r.id}
                        className="p-3 bg-emerald-50/60 dark:bg-emerald-950/30 rounded-xl flex items-center justify-between text-xs border border-emerald-200/50 dark:border-emerald-900/30"
                      >
                        <div>
                          <span className="font-bold text-emerald-900 dark:text-emerald-200">{r.studentName}</span>
                          <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono">{r.rollNumber}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 block">{r.markedAt}</span>
                          <span className="text-[9px] text-slate-400 uppercase">{r.method}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
