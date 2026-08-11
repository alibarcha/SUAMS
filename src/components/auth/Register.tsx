import React from 'react';
import {
  Shield,
  ShieldAlert,
  ArrowLeft,
  Building2,
  Users,
  Lock,
  CheckCircle2,
  FileCheck2
} from 'lucide-react';

interface RegisterProps {
  onNavigateToLogin: () => void;
  onRegisterSuccess?: () => void;
}

export const Register: React.FC<RegisterProps> = ({ onNavigateToLogin }) => {
  return (
    <div className="min-h-screen w-full bg-slate-900 flex flex-col md:flex-row font-sans text-slate-800">
      {/* Left Dark Banner */}
      <div className="w-full md:w-1/2 bg-[#090f20] text-white p-8 md:p-12 lg:p-16 flex flex-col justify-between border-r border-slate-800 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#3b82f6 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-500/30">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-white">SUAMS</span>
              <span className="block text-[10px] font-semibold text-blue-400 uppercase tracking-widest">
                Enterprise ERP Security
              </span>
            </div>
          </div>
        </div>

        <div className="relative z-10 my-12 max-w-lg space-y-4">
          <div className="inline-flex items-center gap-2 bg-amber-950/80 border border-amber-800/60 px-3.5 py-1.5 rounded-full text-xs font-semibold text-amber-300">
            <ShieldAlert className="w-4 h-4 text-amber-400" />
            Enterprise Access Policy Standard
          </div>

          <h1 className="text-3xl lg:text-4xl font-black tracking-tight text-white leading-tight">
            Administrator-Controlled <br />
            <span className="text-blue-500">User Provisioning</span>
          </h1>

          <p className="text-slate-400 text-sm leading-relaxed">
            In compliance with University ERP security guidelines, public self-registration is strictly disabled.
            All Student, Teacher, and Department Administrator credentials must be issued by authorized administrators.
          </p>

          <div className="grid grid-cols-1 gap-3 pt-4">
            <div className="flex items-start gap-3 bg-slate-900/80 border border-slate-800 p-3.5 rounded-xl">
              <Building2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white">Super Admin Control</h4>
                <p className="text-[11px] text-slate-400">Provisions Department Admins, Departments, Programs, and Semesters.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-slate-900/80 border border-slate-800 p-3.5 rounded-xl">
              <Users className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white">Department Admin Control</h4>
                <p className="text-[11px] text-slate-400">Provisions Teachers & Students, bulk CSV imports, and resets credentials.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-500 pt-6 border-t border-slate-800">
          © 2026 SUAMS University. All Rights Reserved.
        </div>
      </div>

      {/* Right Information Card */}
      <div className="w-full md:w-1/2 bg-white dark:bg-slate-900 p-8 md:p-12 lg:p-16 flex flex-col justify-center items-center text-center">
        <div className="max-w-md w-full space-y-6">
          <div className="w-16 h-16 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/80 rounded-2xl flex items-center justify-center mx-auto text-amber-600 dark:text-amber-400 shadow-md">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              Public Registration Disabled
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              University policy mandates that all user accounts are provisioned exclusively by administrators. Self-registration forms are disabled in production.
            </p>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl text-left text-xs space-y-2.5 text-slate-700 dark:text-slate-300">
            <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-blue-600" />
              Need an Account?
            </div>
            <ul className="space-y-1.5 pl-6 list-disc text-slate-600 dark:text-slate-400 text-[11px]">
              <li><strong>Students:</strong> Contact your Department Administrator to receive your Registration Number & Temporary Password.</li>
              <li><strong>Faculty / Teachers:</strong> Request account creation from your Department Head.</li>
              <li><strong>First Login:</strong> You will be prompted to change your temporary password upon your first sign-in.</li>
            </ul>
          </div>

          <div className="pt-2">
            <button
              onClick={onNavigateToLogin}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Portal Sign In</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
