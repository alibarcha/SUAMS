import React, { useState } from 'react';
import { ScanLine, Camera, CheckCircle2, AlertTriangle, WifiOff, MapPin, ShieldCheck, Zap, RefreshCw } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { api } from '../../../services/api';
import { showToast } from '../../ui/toast';

export const ScanQRView: React.FC = () => {
  const { user, isOffline, addOfflineScan } = useAuth();
  const [scanning, setScanning] = useState(false);
  const [manualCode, setManualCode] = useState('');
  const [scanResult, setScanResult] = useState<{ success: boolean; message: string; course?: string; time?: string } | null>(null);

  const handleScanNow = async (tokenToUse?: string) => {
    setScanning(true);
    setScanResult(null);

    const token = tokenToUse || manualCode || 'suams_dynamic_qr_active_token';

    setTimeout(async () => {
      setScanning(false);

      if (isOffline) {
        addOfflineScan({
          qrToken: token,
          studentId: user?.id || 'u-student-1',
        });
        const res = {
          success: true,
          message: 'Scan saved offline! Will auto-sync when connection restores.',
          course: 'CS301 - Data Structures & Algorithms',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setScanResult(res);
        showToast.info('Offline Scan Saved', res.message);
        return;
      }

      try {
        const res = await api.markAttendance({
          qrToken: token,
          studentId: user?.id || 'u-student-1',
        });

        if (res.success) {
          const successObj = {
            success: true,
            message: res.message || 'Attendance marked successfully!',
            course: 'CS301 - Data Structures & Algorithms',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          };
          setScanResult(successObj);
          showToast.success('Attendance Marked', successObj.message);
        } else {
          setScanResult({
            success: false,
            message: res.message || 'Invalid or expired QR code.',
          });
          showToast.error('Scan Failed', res.message);
        }
      } catch (err) {
        setScanResult({
          success: false,
          message: 'Failed to communicate with attendance server.',
        });
        showToast.error('Network Error', 'Could not verify token.');
      }
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <ScanLine className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span>Instant QR Attendance Scanner</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Point your mobile/web camera at the instructor's dynamic screen or enter the passcode.
          </p>
        </div>

        {isOffline ? (
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-900/50 text-amber-800 dark:text-amber-300 rounded-xl text-xs font-bold">
            <WifiOff className="w-4 h-4 text-amber-600" />
            <span>Offline Local Mode</span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900/50 text-emerald-800 dark:text-emerald-300 rounded-xl text-xs font-bold">
            <Zap className="w-4 h-4 text-emerald-600 animate-pulse" />
            <span>Server Connected (Real-Time)</span>
          </div>
        )}
      </div>

      {/* Main Scanner Visual Box */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Camera Simulation Viewfinder */}
        <div className="md:col-span-7 bg-slate-950 text-white rounded-3xl p-6 border border-slate-800 shadow-xl flex flex-col items-center justify-center min-h-[380px] relative overflow-hidden text-center space-y-5">
          {/* Geofence and Anti-Proxy Overlay */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-bold text-slate-300">
            <span className="flex items-center gap-1 bg-slate-900/90 px-3 py-1 rounded-full border border-slate-800">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" /> GPS Verified (CS Lab 01)
            </span>
            <span className="flex items-center gap-1 bg-slate-900/90 px-3 py-1 rounded-full border border-slate-800">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" /> HMAC Guard
            </span>
          </div>

          {/* Scanner Reticle / Viewport */}
          <div className="relative w-56 h-56 border-2 border-dashed border-blue-500/60 rounded-3xl flex flex-col items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
            {/* Animated Laser Bar when scanning */}
            {scanning && (
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 shadow-[0_0_15px_#3b82f6] animate-bounce" />
            )}

            <Camera className={`w-12 h-12 ${scanning ? 'text-blue-400 animate-pulse' : 'text-slate-600'}`} />
            <span className="text-xs text-slate-400 font-semibold mt-2">
              {scanning ? 'Verifying Dynamic Signature...' : 'Align QR inside reticle'}
            </span>
          </div>

          <button
            onClick={() => handleScanNow()}
            disabled={scanning}
            className="w-full max-w-xs py-3 px-6 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs rounded-2xl shadow-lg transition transform active:scale-95 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
          >
            {scanning ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Processing Token...</span>
              </>
            ) : (
              <>
                <ScanLine className="w-4 h-4" />
                <span>Simulate Camera Scan</span>
              </>
            )}
          </button>
        </div>

        {/* Right Manual Override & Scan Feedback */}
        <div className="md:col-span-5 space-y-5">
          {/* Manual Entry Passcode */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-3">
            <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">
              Manual Token Passcode
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              If camera access is unavailable, enter the 6-character code projected on screen.
            </p>

            <div className="space-y-2">
              <input
                type="text"
                value={manualCode}
                onChange={(e) => setManualCode(e.target.value.toUpperCase())}
                placeholder="e.g. CS-9821"
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono font-bold text-slate-900 dark:text-slate-100 tracking-wider focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />

              <button
                onClick={() => handleScanNow(manualCode)}
                disabled={!manualCode || scanning}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-bold rounded-xl transition disabled:opacity-50 cursor-pointer"
              >
                Submit Manual Code
              </button>
            </div>
          </div>

          {/* Feedback Card */}
          {scanResult && (
            <div
              className={`p-5 rounded-3xl border shadow-xs space-y-2 ${
                scanResult.success
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/50 text-emerald-900 dark:text-emerald-100'
                  : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900/50 text-rose-900 dark:text-rose-100'
              }`}
            >
              <div className="flex items-center gap-2">
                {scanResult.success ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
                )}
                <h4 className="font-extrabold text-sm">
                  {scanResult.success ? 'Scan Verified & Marked' : 'Verification Failed'}
                </h4>
              </div>

              <p className="text-xs font-medium leading-relaxed">{scanResult.message}</p>

              {scanResult.course && (
                <div className="pt-2 border-t border-emerald-200/60 dark:border-emerald-900/40 flex items-center justify-between text-[11px] font-mono">
                  <span className="font-bold">{scanResult.course}</span>
                  <span>{scanResult.time}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
