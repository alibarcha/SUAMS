import React, { useState } from 'react';
import {
  Shield,
  User as UserIcon,
  GraduationCap,
  Building,
  ShieldCheck,
  Mail,
  Lock,
  QrCode,
  Wifi,
  Activity,
  ArrowRight,
  Eye,
  EyeOff,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';

interface LoginProps {
  onNavigateToRegister: () => void;
  onLoginSuccess: () => void;
}

export const Login: React.FC<LoginProps> = ({ onNavigateToRegister, onLoginSuccess }) => {
  const { login, loginAsDemo } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [email, setEmail] = useState('student@suams.edu.pk');
  const [password, setPassword] = useState('1234');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const success = await login(email, password, selectedRole);
    setLoading(false);
    if (success) {
      onLoginSuccess();
    } else {
      setError('Invalid credentials for selected role. Try clicking a demo account below!');
    }
  };

  const handleDemoSelect = (role: UserRole, demoEmail: string) => {
    setSelectedRole(role);
    setEmail(demoEmail);
    setPassword('1234');
    loginAsDemo(role);
    onLoginSuccess();
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 flex flex-col md:flex-row font-sans text-slate-800">
      {/* Left Dark Banner */}
      <div className="w-full md:w-1/2 bg-[#090f20] text-white p-8 md:p-12 flex flex-col justify-between border-r border-slate-800 relative overflow-hidden">
        {/* Subtle grid accent background */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#3b82f6 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />

        {/* Top Header */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-500/30">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">SUAMS</span>
          </div>

          <div className="inline-flex items-center gap-2 bg-slate-800/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-300 border border-slate-700/60">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            System Online v2.4
          </div>
        </div>

        {/* Middle Main Copy */}
        <div className="relative z-10 my-12 max-w-lg">
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Smart University <br />
            <span className="text-blue-500">Attendance</span> <br />
            Management
          </h1>
          <p className="mt-6 text-slate-400 text-base leading-relaxed">
            The centralized platform for academic monitoring in Pakistan. Secure, fast, and real-time with Dynamic QR Code verification.
          </p>

          {/* Feature Badges */}
          <div className="grid grid-cols-2 gap-3 mt-8">
            <div className="flex items-center gap-2.5 bg-slate-900/60 border border-slate-800 p-3 rounded-xl">
              <QrCode className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-medium text-slate-300">Dynamic QR Verification</span>
            </div>
            <div className="flex items-center gap-2.5 bg-slate-900/60 border border-slate-800 p-3 rounded-xl">
              <Wifi className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-medium text-slate-300">Real-time Sync</span>
            </div>
            <div className="flex items-center gap-2.5 bg-slate-900/60 border border-slate-800 p-3 rounded-xl">
              <Lock className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-medium text-slate-300">Secure JWT Auth</span>
            </div>
            <div className="flex items-center gap-2.5 bg-slate-900/60 border border-slate-800 p-3 rounded-xl">
              <Activity className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-medium text-slate-300">Live Data Analytics</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between text-xs text-slate-500 border-t border-slate-800/80 pt-6">
          <span>© 2026 SUAMS Pakistan. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a href="#privacy" className="hover:text-slate-300 transition">Privacy</a>
            <a href="#terms" className="hover:text-slate-300 transition">Terms</a>
          </div>
        </div>
      </div>

      {/* Right Form Container */}
      <div className="w-full md:w-1/2 bg-white p-8 md:p-14 flex flex-col justify-center max-w-2xl mx-auto">
        <div className="max-w-md w-full mx-auto space-y-6">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Sign in</h2>
            <p className="text-slate-500 mt-2 text-sm">Welcome back! Please enter your details.</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3.5 rounded-xl border border-red-200">
              {error}
            </div>
          )}

          {/* Access Role Selector Cards */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
              Access Role
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedRole('student');
                  setEmail('student@suams.edu.pk');
                }}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-medium transition relative ${
                  selectedRole === 'student'
                    ? 'border-blue-600 bg-blue-50/50 text-blue-700 shadow-sm'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {selectedRole === 'student' && (
                  <CheckCircle2 className="w-4 h-4 text-blue-600 absolute top-2 right-2" />
                )}
                <UserIcon className="w-5 h-5 mb-1 text-blue-600" />
                Student
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedRole('teacher');
                  setEmail('teacher@suams.edu.pk');
                }}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-medium transition relative ${
                  selectedRole === 'teacher'
                    ? 'border-blue-600 bg-blue-50/50 text-blue-700 shadow-sm'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {selectedRole === 'teacher' && (
                  <CheckCircle2 className="w-4 h-4 text-blue-600 absolute top-2 right-2" />
                )}
                <GraduationCap className="w-5 h-5 mb-1 text-slate-600" />
                Teacher
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedRole('dept_admin');
                  setEmail('admin@cs.suams.edu.pk');
                }}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-medium transition relative ${
                  selectedRole === 'dept_admin'
                    ? 'border-blue-600 bg-blue-50/50 text-blue-700 shadow-sm'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {selectedRole === 'dept_admin' && (
                  <CheckCircle2 className="w-4 h-4 text-blue-600 absolute top-2 right-2" />
                )}
                <Building className="w-5 h-5 mb-1 text-slate-600" />
                Dept Admin
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedRole('super_admin');
                  setEmail('super@suams.edu.pk');
                }}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-medium transition relative ${
                  selectedRole === 'super_admin'
                    ? 'border-blue-600 bg-blue-50/50 text-blue-700 shadow-sm'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {selectedRole === 'super_admin' && (
                  <CheckCircle2 className="w-4 h-4 text-blue-600 absolute top-2 right-2" />
                )}
                <ShieldCheck className="w-5 h-5 mb-1 text-slate-600" />
                Super Admin
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@university.edu.pk"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-slate-700">Password</label>
                <a href="#forgot" className="text-xs text-blue-600 hover:underline font-medium">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between py-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4"
                />
                <span className="text-xs text-slate-600">Remember me for 30 days</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition"
            >
              {loading ? 'Signing in...' : 'Sign In'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Demo Credentials Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2 text-xs">
            <div className="flex items-center gap-2 font-semibold text-slate-700 uppercase tracking-wider text-[11px]">
              <Shield className="w-3.5 h-3.5 text-blue-600" />
              Demo Credentials (One-Click Quick Login)
            </div>

            <div className="space-y-1.5 pt-1">
              <button
                type="button"
                onClick={() => handleDemoSelect('student', 'student@suams.edu.pk')}
                className="w-full flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition text-left"
              >
                <span className="font-medium text-slate-700 flex items-center gap-1.5">
                  <UserIcon className="w-3.5 h-3.5 text-blue-600" /> Student
                </span>
                <span className="font-mono text-[11px] text-slate-500">student@suams.edu.pk / 1234</span>
              </button>

              <button
                type="button"
                onClick={() => handleDemoSelect('teacher', 'teacher@suams.edu.pk')}
                className="w-full flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition text-left"
              >
                <span className="font-medium text-slate-700 flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-emerald-600" /> Teacher
                </span>
                <span className="font-mono text-[11px] text-slate-500">teacher@suams.edu.pk / 1234</span>
              </button>

              <button
                type="button"
                onClick={() => handleDemoSelect('dept_admin', 'admin@cs.suams.edu.pk')}
                className="w-full flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition text-left"
              >
                <span className="font-medium text-slate-700 flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-indigo-600" /> Dept Admin
                </span>
                <span className="font-mono text-[11px] text-slate-500">admin@cs.suams.edu.pk / 1234</span>
              </button>

              <button
                type="button"
                onClick={() => handleDemoSelect('super_admin', 'super@suams.edu.pk')}
                className="w-full flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition text-left"
              >
                <span className="font-medium text-slate-700 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-purple-600" /> Super Admin
                </span>
                <span className="font-mono text-[11px] text-slate-500">super@suams.edu.pk / 1234</span>
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-slate-500 pt-2">
            Don't have an account?{' '}
            <button
              onClick={onNavigateToRegister}
              className="text-blue-600 font-semibold hover:underline"
            >
              Create Account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
