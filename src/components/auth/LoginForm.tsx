import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import {
  Shield,
  User as UserIcon,
  GraduationCap,
  Building,
  ShieldCheck,
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  CheckCircle2,
  Sparkles,
  QrCode,
  Wifi,
  Activity,
} from 'lucide-react';
import { loginSchema, LoginFormData } from '../../lib/authSchemas';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { showToast } from '../ui/toast';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';

export const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const { login, loginAsDemo } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [loginError, setLoginError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '2022-KIU-BS2281',
      password: 'Password123!',
      role: 'student',
      rememberMe: true,
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoginError(null);
    const res = await login(data.email, data.password, selectedRole);
    if (res.success) {
      showToast.success('Signed in successfully!', `Welcome back, ${res.user?.name || data.email}`);
      navigate('/dashboard');
    } else {
      setLoginError(res.message || 'Invalid credentials. Contact your Department Administrator.');
      showToast.error('Authentication Failed', res.message || 'Access Denied.');
    }
  };

  const handleFillDemo = (role: UserRole, demoIdentifier: string, pass = 'Password123!') => {
    setSelectedRole(role);
    setValue('role', role);
    setValue('email', demoIdentifier);
    setValue('password', pass);
    showToast.info('Credentials Loaded', `Selected role: ${role.replace('_', ' ').toUpperCase()}`);
  };

  return (
    <div className="min-h-screen w-full bg-slate-900 flex flex-col md:flex-row font-sans text-slate-800">
      {/* Left Panel - Branding & Highlights */}
      <div className="w-full md:w-1/2 bg-[#090f20] text-white p-8 md:p-12 lg:p-16 flex flex-col justify-between border-r border-slate-800 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#3b82f6 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />

        {/* Brand Header */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2.5 rounded-2xl shadow-lg shadow-blue-500/30">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-white">SUAMS</span>
              <span className="block text-[10px] font-semibold text-blue-400 uppercase tracking-widest">
                Portal Auth UI
              </span>
            </div>
          </div>

          <Badge variant="outline" className="border-emerald-500/30 bg-emerald-950/40 text-emerald-400 flex gap-1.5 items-center">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Form Validation UI Mode
          </Badge>
        </div>

        {/* Banner Content */}
        <div className="relative z-10 my-10 max-w-lg">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-800/60 text-xs font-semibold text-blue-300 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Smart University Attendance System</span>
          </div>

          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Seamless & Secure <br />
            <span className="text-blue-500">Authentication</span> <br />
            Experience
          </h1>

          <p className="mt-4 text-slate-400 text-sm leading-relaxed">
            Standardized single sign-on experience powered by React Hook Form & Zod runtime validation rules.
          </p>

          {/* Key Feature Chips */}
          <div className="grid grid-cols-2 gap-3 mt-8">
            <div className="flex items-center gap-2.5 bg-slate-900/80 border border-slate-800 p-3 rounded-2xl">
              <QrCode className="w-4 h-4 text-blue-400 shrink-0" />
              <span className="text-xs font-medium text-slate-300">Dynamic QR Tokens</span>
            </div>
            <div className="flex items-center gap-2.5 bg-slate-900/80 border border-slate-800 p-3 rounded-2xl">
              <Wifi className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-xs font-medium text-slate-300">Offline Sync Queue</span>
            </div>
            <div className="flex items-center gap-2.5 bg-slate-900/80 border border-slate-800 p-3 rounded-2xl">
              <Lock className="w-4 h-4 text-purple-400 shrink-0" />
              <span className="text-xs font-medium text-slate-300">Zod Schema Guard</span>
            </div>
            <div className="flex items-center gap-2.5 bg-slate-900/80 border border-slate-800 p-3 rounded-2xl">
              <Activity className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="text-xs font-medium text-slate-300">Instant UI Feedback</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between text-xs text-slate-500 border-t border-slate-800/80 pt-6">
          <span>© 2026 SUAMS University. Dummy Auth UI.</span>
          <div className="flex items-center gap-4">
            <Link to="/forgot-password" className="hover:text-slate-300 transition">Forgot Password</Link>
            <Link to="/reset-password" className="hover:text-slate-300 transition">Reset Password</Link>
          </div>
        </div>
      </div>

      {/* Right Form Card */}
      <div className="w-full md:w-1/2 bg-white dark:bg-slate-900 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
        <div className="max-w-md w-full mx-auto space-y-6">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
              Sign In
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1.5 text-sm">
              Enter your university credentials to access your dashboard.
            </p>
          </div>

          {/* Role Picker */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Select Access Role
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleFillDemo('student', '2022-KIU-BS2281', 'Password123!')}
                className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-medium transition cursor-pointer ${
                  selectedRole === 'student'
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 ring-1 ring-blue-600'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <UserIcon className="w-4 h-4 text-blue-600 shrink-0" />
                <span className="font-semibold">Student</span>
                {selectedRole === 'student' && <CheckCircle2 className="w-3.5 h-3.5 ml-auto text-blue-600" />}
              </button>

              <button
                type="button"
                onClick={() => handleFillDemo('teacher', 'ahmad.khan@kiu.edu.pk', 'Password123!')}
                className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-medium transition cursor-pointer ${
                  selectedRole === 'teacher'
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 ring-1 ring-blue-600'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <GraduationCap className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-semibold">Teacher</span>
                {selectedRole === 'teacher' && <CheckCircle2 className="w-3.5 h-3.5 ml-auto text-blue-600" />}
              </button>

              <button
                type="button"
                onClick={() => handleFillDemo('dept_admin', 'deptadmin.cs@kiu.edu.pk', 'Password123!')}
                className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-medium transition cursor-pointer ${
                  selectedRole === 'dept_admin'
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 ring-1 ring-blue-600'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Building className="w-4 h-4 text-indigo-600 shrink-0" />
                <span className="font-semibold">Dept Admin</span>
                {selectedRole === 'dept_admin' && <CheckCircle2 className="w-3.5 h-3.5 ml-auto text-blue-600" />}
              </button>

              <button
                type="button"
                onClick={() => handleFillDemo('super_admin', 'admin@kiu.edu.pk', 'Admin@123')}
                className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-medium transition cursor-pointer ${
                  selectedRole === 'super_admin'
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 ring-1 ring-blue-600'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-purple-600 shrink-0" />
                <span className="font-semibold">Super Admin</span>
                {selectedRole === 'super_admin' && <CheckCircle2 className="w-3.5 h-3.5 ml-auto text-blue-600" />}
              </button>
            </div>
          </div>

          {loginError && (
            <div className="p-3.5 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs rounded-xl font-medium animate-fade-in flex items-start gap-2">
              <span className="font-bold shrink-0">Security Alert:</span>
              <span>{loginError}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label={selectedRole === 'student' ? 'Registration Number' : 'University Email'}
              type="text"
              placeholder={
                selectedRole === 'student'
                  ? 'e.g. 2022-KIU-BS2281'
                  : selectedRole === 'teacher'
                  ? 'e.g. ahmad.khan@kiu.edu.pk'
                  : 'e.g. admin@kiu.edu.pk'
              }
              leftIcon={
                selectedRole === 'student' ? (
                  <UserIcon className="w-4 h-4 text-slate-400" />
                ) : (
                  <Mail className="w-4 h-4 text-slate-400" />
                )
              }
              error={errors.email?.message}
              {...register('email')}
            />

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                leftIcon={<Lock className="w-4 h-4 text-slate-400" />}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="cursor-pointer hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }
                error={errors.password?.message}
                {...register('password')}
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4"
                  {...register('rememberMe')}
                />
                <span className="text-xs text-slate-600 dark:text-slate-400">
                  Remember me on this device
                </span>
              </label>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full h-11 text-sm font-semibold shadow-md shadow-blue-500/20"
              isLoading={isSubmitting}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Sign In to Portal
            </Button>
          </form>

          {/* Quick Links */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-center space-y-3">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Need to test another auth flow?{' '}
            </p>
            <div className="flex justify-center gap-4 text-xs font-semibold">
              <Link to="/forgot-password" className="text-blue-600 hover:underline">
                Forgot Password Page →
              </Link>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <Link to="/reset-password" className="text-blue-600 hover:underline">
                Reset Password Page →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
