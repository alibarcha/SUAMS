import React, { useState } from 'react';
import { Settings, Shield, Bell, MapPin, QrCode, Save, RefreshCw } from 'lucide-react';
import { showToast } from '../../ui/toast';

export const SettingsView: React.FC = () => {
  const [minAttendance, setMinAttendance] = useState('75');
  const [geofenceRadius, setGeofenceRadius] = useState('100');
  const [qrRefreshRate, setQrRefreshRate] = useState('5');
  const [allowManualOverride, setAllowManualOverride] = useState(true);
  const [requireBiometric, setRequireBiometric] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast.success('Settings Saved', 'System attendance parameters updated.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Settings className="w-5 h-5 text-slate-700 dark:text-slate-300" />
            <span>System Settings & Governance</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Configure attendance thresholds, geofence radius limits, dynamic QR code rotation, and security policies.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-xs transition cursor-pointer shrink-0"
        >
          <Save className="w-4 h-4" />
          <span>Save Configuration</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Attendance Rules */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4">
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-sm">
            <Shield className="w-4 h-4 text-blue-600" />
            <span>Attendance Eligibility & Rules</span>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Minimum Attendance Percentage Required (%)
              </label>
              <input
                type="number"
                value={minAttendance}
                onChange={(e) => setMinAttendance(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
              />
              <p className="text-[10px] text-slate-400 mt-1">Students below this threshold are marked exam ineligible.</p>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <div>
                <span className="block text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Allow Teacher Manual Override
                </span>
                <span className="text-[10px] text-slate-400">Instructors can manually update attendance status in emergency cases</span>
              </div>
              <input
                type="checkbox"
                checked={allowManualOverride}
                onChange={(e) => setAllowManualOverride(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
            </div>
          </div>
        </div>

        {/* Security & Verification */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4">
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-sm">
            <MapPin className="w-4 h-4 text-emerald-600" />
            <span>Geofence & Anti-Proxy Security</span>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Classroom Geofence Radius (Meters)
              </label>
              <input
                type="number"
                value={geofenceRadius}
                onChange={(e) => setGeofenceRadius(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Dynamic QR Code Interval (Seconds)
              </label>
              <input
                type="number"
                value={qrRefreshRate}
                onChange={(e) => setQrRefreshRate(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
              />
            </div>

            <div className="pt-2 flex items-center justify-between">
              <div>
                <span className="block text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Enforce Device Biometric Prompt
                </span>
                <span className="text-[10px] text-slate-400">Require FaceID/TouchID on mobile scan</span>
              </div>
              <input
                type="checkbox"
                checked={requireBiometric}
                onChange={(e) => setRequireBiometric(e.target.checked)}
                className="w-4 h-4 text-emerald-600 rounded"
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
