import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';
import {
  KeyRound,
  Mail,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  RefreshCw,
  Shield,
  Send,
} from 'lucide-react';
import { forgotPasswordSchema, ForgotPasswordFormData } from '../../lib/authSchemas';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { showToast } from '../ui/toast';

export const ForgotPasswordForm: React.FC = () => {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    // Dummy submit - no backend call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmittedEmail(data.email);
    showToast.success(
      'Reset Link Sent!',
      `We sent a password recovery link to ${data.email}`
    );
  };

  const handleResend = async () => {
    if (!submittedEmail) return;
    showToast.info('Resending...', 'Sending a new recovery email');
    await new Promise((resolve) => setTimeout(resolve, 800));
    showToast.success('Email Resent!', `Check your inbox at ${submittedEmail}`);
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
                Password Recovery
              </span>
            </div>
          </Link>

          <Badge variant="outline" className="border-blue-500/30 bg-blue-950/40 text-blue-400">
            Forgot Password UI
          </Badge>
        </div>

        {/* Content */}
        <div className="relative z-10 my-10 max-w-lg">
          <div className="w-14 h-14 rounded-2xl bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center mb-6">
            <KeyRound className="w-7 h-7" />
          </div>

          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Account Access <br />
            <span className="text-blue-500">Recovery</span>
          </h1>

          <p className="mt-4 text-slate-400 text-sm leading-relaxed">
            Don't worry! Enter your registered university email address and we'll send you an instant verification link to reset your security credentials.
          </p>

          <div className="mt-8 space-y-3">
            <div className="flex items-center gap-3 text-xs text-slate-300">
              <div className="w-6 h-6 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center font-bold">1</div>
              <span>Enter your registered university email address</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-300">
              <div className="w-6 h-6 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center font-bold">2</div>
              <span>Receive secure reset link in your inbox</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-300">
              <div className="w-6 h-6 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center font-bold">3</div>
              <span>Set a strong new password to regain portal access</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 text-xs text-slate-500 border-t border-slate-800/80 pt-6">
          <span>Need help? Contact university IT helpdesk support.</span>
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

          {!submittedEmail ? (
            <>
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
                  Forgot Password?
                </h2>
                <p className="text-slate-500 dark:text-slate-400 mt-1.5 text-sm">
                  No problem. Enter your email and we'll send you recovery instructions.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input
                  label="Registered Email Address"
                  type="email"
                  placeholder="e.g. student@suams.edu.pk"
                  leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
                  error={errors.email?.message}
                  helperText="Enter the email associated with your university portal"
                  {...register('email')}
                />

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full h-11 text-sm font-semibold shadow-md shadow-blue-500/20"
                  isLoading={isSubmitting}
                  rightIcon={<Send className="w-4 h-4" />}
                >
                  Send Recovery Link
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
                  Check Your Email
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  We've sent password reset instructions to:
                </p>
                <p className="font-mono text-sm font-semibold text-blue-600 dark:text-blue-400 mt-1">
                  {submittedEmail}
                </p>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Didn't receive the email? Check your spam folder or click below to request another.
              </p>

              <div className="pt-2 flex flex-col gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleResend}
                  leftIcon={<RefreshCw className="w-3.5 h-3.5 text-slate-500" />}
                >
                  Resend Email Link
                </Button>

                <Link to="/reset-password">
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    className="w-full"
                    rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                  >
                    Simulate Opening Reset Password Link
                  </Button>
                </Link>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-center">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Remembered your credentials?{' '}
              <Link to="/login" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
