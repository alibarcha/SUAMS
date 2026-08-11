import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import {
  Shield,
  Lock,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Eye,
  EyeOff,
  Check,
  X,
  KeyRound,
} from 'lucide-react';
import { resetPasswordSchema, ResetPasswordFormData } from '../../lib/authSchemas';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { showToast } from '../ui/toast';

export const ResetPasswordForm: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const passwordValue = watch('password', '');

  // Password Strength Checklist
  const requirements = [
    { label: 'At least 8 characters long', met: passwordValue.length >= 8 },
    { label: 'At least one uppercase letter (A-Z)', met: /[A-Z]/.test(passwordValue) },
    { label: 'At least one number (0-9)', met: /[0-9]/.test(passwordValue) },
    { label: 'At least one special character (!@#$%)', met: /[^A-Za-z0-9]/.test(passwordValue) },
  ];

  const metCount = requirements.filter((r) => r.met).length;

  const getStrengthBar = () => {
    if (metCount === 0) return { width: '0%', color: 'bg-slate-200' };
    if (metCount === 1) return { width: '25%', color: 'bg-red-500' };
    if (metCount === 2) return { width: '50%', color: 'bg-amber-500' };
    if (metCount === 3) return { width: '75%', color: 'bg-blue-500' };
    return { width: '100%', color: 'bg-emerald-500' };
  };

  const strength = getStrengthBar();

  const onSubmit = async (data: ResetPasswordFormData) => {
    // Dummy submit - no backend call
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsCompleted(true);
    showToast.success('Password Updated!', 'Your password has been successfully reset');
  };

  return (
    <div className="min-h-screen w-full bg-slate-900 flex flex-col md:flex-row font-sans text-slate-800">
      {/* Left Panel */}
      <div className="w-full md:w-1/2 bg-[#090f20] text-white p-8 md:p-12 lg:p-16 flex flex-col justify-between border-r border-slate-800 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#3b82f6 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />

        {/* Brand */}
        <div className="relative z-10 flex items-center justify-between">
          <Link to="/login" className="flex items-center gap-3">
            <div className="bg-blue-600 p-2.5 rounded-2xl shadow-lg shadow-blue-500/30">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-white">SUAMS</span>
              <span className="block text-[10px] font-semibold text-blue-400 uppercase tracking-widest">
                Security Center
              </span>
            </div>
          </Link>

          <Badge variant="outline" className="border-purple-500/30 bg-purple-950/40 text-purple-300">
            Reset Password UI
          </Badge>
        </div>

        {/* Content */}
        <div className="relative z-10 my-10 max-w-lg">
          <div className="w-14 h-14 rounded-2xl bg-purple-600/20 border border-purple-500/30 text-purple-400 flex items-center justify-center mb-6">
            <KeyRound className="w-7 h-7" />
          </div>

          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Create New <br />
            <span className="text-purple-400">Password</span>
          </h1>

          <p className="mt-4 text-slate-400 text-sm leading-relaxed">
            Ensure your university account remains secure by choosing a strong password meeting all complexity criteria.
          </p>

          <div className="mt-8 bg-slate-950/60 border border-slate-800 rounded-2xl p-4 space-y-3">
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Security Best Practices
            </p>
            <ul className="text-xs text-slate-400 space-y-2">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Do not reuse passwords from other personal accounts
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Avoid using common dictionary words or family names
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Store credentials securely or use a password manager
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 text-xs text-slate-500 border-t border-slate-800/80 pt-6">
          <span>Protected by Zod Schema Validation & Strict Sanitization.</span>
        </div>
      </div>

      {/* Right Form Card */}
      <div className="w-full md:w-1/2 bg-white dark:bg-slate-900 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
        <div className="max-w-md w-full mx-auto space-y-6">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Sign In
          </Link>

          {!isCompleted ? (
            <>
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
                  Reset Password
                </h2>
                <p className="text-slate-500 dark:text-slate-400 mt-1.5 text-sm">
                  Please enter and confirm your new account password.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* New Password */}
                <div className="space-y-1">
                  <Input
                    label="New Password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter new password"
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

                  {/* Password Strength Meter */}
                  {passwordValue.length > 0 && (
                    <div className="space-y-2 pt-2">
                      <div className="flex justify-between items-center text-[11px] font-semibold">
                        <span className="text-slate-500">Password Strength:</span>
                        <span
                          className={
                            metCount <= 1
                              ? 'text-red-500'
                              : metCount <= 2
                              ? 'text-amber-500'
                              : metCount <= 3
                              ? 'text-blue-500'
                              : 'text-emerald-500'
                          }
                        >
                          {metCount <= 1
                            ? 'Weak'
                            : metCount <= 2
                            ? 'Fair'
                            : metCount <= 3
                            ? 'Good'
                            : 'Strong'}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${strength.color}`}
                          style={{ width: strength.width }}
                        />
                      </div>

                      {/* Criteria Checklist */}
                      <div className="grid grid-cols-1 gap-1 pt-1 text-[11px]">
                        {requirements.map((req, idx) => (
                          <div
                            key={idx}
                            className={`flex items-center gap-1.5 ${
                              req.met
                                ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                                : 'text-slate-400'
                            }`}
                          >
                            {req.met ? (
                              <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                            ) : (
                              <X className="w-3 h-3 text-slate-300 dark:text-slate-600 shrink-0" />
                            )}
                            <span>{req.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <Input
                  label="Confirm New Password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Re-enter new password"
                  leftIcon={<Lock className="w-4 h-4 text-slate-400" />}
                  rightIcon={
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="cursor-pointer hover:text-slate-600"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  }
                  error={errors.confirmPassword?.message}
                  {...register('confirmPassword')}
                />

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full h-11 text-sm font-semibold shadow-md shadow-blue-500/20"
                  isLoading={isSubmitting}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Confirm & Reset Password
                </Button>
              </form>
            </>
          ) : (
            <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 rounded-2xl p-6 text-center space-y-4 animate-in fade-in duration-300">
              <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle className="w-6 h-6" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Password Reset Successfully!
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Your credentials have been updated. You can now log into your portal with your new password.
                </p>
              </div>

              <div className="pt-2">
                <Button
                  type="button"
                  variant="primary"
                  className="w-full"
                  onClick={() => navigate('/login')}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Proceed to Sign In
                </Button>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-center">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Need further assistance?{' '}
              <Link to="/login" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                Return to Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
