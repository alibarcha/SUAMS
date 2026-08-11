import React from 'react';
import { WifiOff, ScanLine, History, RefreshCw, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { showToast } from '../ui/toast';

interface OfflinePageProps {
  onRetryConnection?: () => void;
  onNavigateToScan?: () => void;
}

export const OfflinePage: React.FC<OfflinePageProps> = ({ onRetryConnection, onNavigateToScan }) => {
  const { offlineQueue } = useAuth();

  const handleRetry = () => {
    if (navigator.onLine) {
      showToast.success('Connection Re-established', 'Syncing queued offline scans now...');
      if (onRetryConnection) onRetryConnection();
    } else {
      showToast.error('Still Offline', 'No active internet connection detected. Continuing in offline mode.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Offline Alert Banner */}
      <div className="bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-slate-900 border border-amber-500/30 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500/20 text-amber-500 rounded-2xl shrink-0">
              <WifiOff className="w-8 h-8" />
            </div>
            <div>
              <span className="px-2.5 py-0.5 bg-amber-500/20 text-amber-400 text-[10px] font-extrabold uppercase rounded-full tracking-wider">
                Full Offline PWA Capability Enabled
              </span>
              <h2 className="text-xl font-extrabold text-white mt-1">
                You Are Currently Offline
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                SUAMS Progressive Web App works seamlessly without internet. All attendance scans are cryptographically verified and saved to local indexed memory.
              </p>
            </div>
          </div>

          <button
            onClick={handleRetry}
            className="flex items-center justify-center gap-2 px-5 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold rounded-2xl text-xs transition shadow-lg shrink-0 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Check Connection</span>
          </button>
        </div>
      </div>

      {/* Offline Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Action 1: QR Offline Scanner */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center">
              <ScanLine className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">
              Offline Dynamic QR Scan
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Scan instructor QR codes or enter manual lecture tokens while offline. Your attendance will automatically sync as soon as network connects.
            </p>
          </div>

          <button
            onClick={onNavigateToScan}
            className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs rounded-2xl transition shadow-xs cursor-pointer flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4" />
            <span>Launch Offline Scanner</span>
          </button>
        </div>

        {/* Action 2: Offline Pending Queue */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center">
              <History className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">
              Queued Offline Records ({offlineQueue.length})
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Currently holding <span className="font-bold text-emerald-600 dark:text-emerald-400">{offlineQueue.length} attendance scan(s)</span> in secure local storage.
            </p>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl text-[11px] font-mono text-slate-600 dark:text-slate-300 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Encrypted with SHA-256 HMAC Local Security</span>
          </div>
        </div>
      </div>
    </div>
  );
};
