import React, { useState } from 'react';
import { Smartphone, Monitor, Download, X, CheckCircle2, ShieldCheck, Zap, Sparkles, Share, PlusSquare } from 'lucide-react';
import { usePWA } from '../../hooks/usePWA';

interface PWAInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({ isOpen, onClose }) => {
  const { isInstallable, promptInstall } = usePWA();
  const [activeTab, setActiveTab] = useState<'benefits' | 'ios'>('benefits');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative space-y-5">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shrink-0">
            <Download className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <span className="px-2.5 py-0.5 bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-extrabold uppercase rounded-full">
              Standalone App
            </span>
            <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 mt-0.5">
              Install SUAMS Application
            </h3>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-2 gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-bold">
          <button
            onClick={() => setActiveTab('benefits')}
            className={`py-2 rounded-lg transition cursor-pointer ${
              activeTab === 'benefits'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Direct Install
          </button>
          <button
            onClick={() => setActiveTab('ios')}
            className={`py-2 rounded-lg transition cursor-pointer ${
              activeTab === 'ios'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            iOS / Safari Guide
          </button>
        </div>

        {/* Tab 1: Direct Benefits & Install Trigger */}
        {activeTab === 'benefits' ? (
          <div className="space-y-4">
            <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-start gap-2.5 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 dark:text-slate-100 block">Offline Dynamic Scanning</span>
                  <span>Mark attendance even in weak signal areas or offline.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
                <Zap className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 dark:text-slate-100 block">Instant Desktop & Mobile Launch</span>
                  <span>Launches in full-screen window from your Home Screen or Dock without browser tabs.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
                <ShieldCheck className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 dark:text-slate-100 block">Encrypted Local Sync</span>
                  <span>Auto-synchronizes queued records as soon as internet connection resumes.</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                promptInstall();
                onClose();
              }}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs rounded-2xl shadow-lg transition transform active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>{isInstallable ? 'Install Now (One Click)' : 'Add to Device'}</span>
            </button>
          </div>
        ) : (
          /* Tab 2: iOS Instructions */
          <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
            <p className="font-medium text-slate-700 dark:text-slate-200">
              To install SUAMS on iPhone or iPad:
            </p>

            <div className="space-y-2 font-mono text-[11px]">
              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center gap-3">
                <Share className="w-5 h-5 text-blue-500 shrink-0" />
                <span>1. Tap the <strong>Share</strong> button in Safari toolbar.</span>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center gap-3">
                <PlusSquare className="w-5 h-5 text-blue-500 shrink-0" />
                <span>2. Scroll down & select <strong>Add to Home Screen</strong>.</span>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>3. Tap <strong>Add</strong> to launch SUAMS as a standalone app!</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition cursor-pointer"
            >
              Got it!
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
