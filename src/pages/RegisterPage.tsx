import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, Building2 } from 'lucide-react';
import { Button } from '../components/ui/button';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-slate-900 flex items-center justify-center p-6 font-sans">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-2xl text-center space-y-6">
        <div className="w-16 h-16 bg-amber-100 dark:bg-amber-950/80 border border-amber-300 dark:border-amber-800 rounded-2xl flex items-center justify-center mx-auto text-amber-600 dark:text-amber-400">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            Public Self-Registration Disabled
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Per university governance standards, public account registration is restricted. All student, faculty, and administrator accounts must be provisioned directly by Department Administrators.
          </p>
        </div>

        <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700/80 text-left space-y-2 text-xs">
          <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
            <Building2 className="w-4 h-4 text-blue-600" />
            <span>How to obtain account credentials:</span>
          </div>
          <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400 pl-1">
            <li><strong>Students:</strong> Contact your Department Admin or Academic Coordinator.</li>
            <li><strong>Teachers:</strong> Issued by Department Chair during faculty onboarding.</li>
          </ul>
        </div>

        <Button
          onClick={() => navigate('/login')}
          variant="primary"
          className="w-full h-11 text-xs font-bold"
          leftIcon={<ArrowLeft className="w-4 h-4" />}
        >
          Return to Portal Login
        </Button>
      </div>
    </div>
  );
};

export default RegisterPage;
