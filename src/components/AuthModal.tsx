import { useEffect, useState, type FormEvent } from 'react';
import { X, AlertCircle } from 'lucide-react';
import {
  CustomerRegistrationInput,
  OwnerRegistrationInput,
  RegistrationResult,
  Role,
  SessionUser,
} from '../types/delivery';
import { DEMO_CREDENTIALS } from '../lib/deliveryStore';
import { RegistrationForm } from './RegistrationForm';

interface AuthModalProps {
  open: boolean;
  initialRole: Role;
  initialMode: 'login' | 'register';
  onClose: () => void;
  onLogin: (identifier: string, password: string, role: Role) => string | null;
  onRegisterCustomer: (input: CustomerRegistrationInput) => RegistrationResult;
  onRegisterOwner: (input: OwnerRegistrationInput) => RegistrationResult;
  onQuickEnterPortal: (user: SessionUser) => void;
}

const ROLES: Array<{ role: Role; label: string }> = [
  { role: 'CUSTOMER', label: 'Customer' },
  { role: 'OWNER', label: 'Restaurant' },
  { role: 'ADMIN', label: 'Admin' },
];

export function AuthModal({
  open,
  initialRole,
  initialMode,
  onClose,
  onLogin,
  onRegisterCustomer,
  onRegisterOwner,
  onQuickEnterPortal,
}: AuthModalProps) {
  const [role, setRole] = useState<Role>(initialRole);
  const [mode, setMode] = useState<'login' | 'register'>(
    initialRole === 'ADMIN' ? 'login' : initialMode
  );
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setRole(initialRole);
      setMode(initialRole === 'ADMIN' ? 'login' : initialMode);
      setError(null);
      setIdentifier('');
      setPassword('');
    }
  }, [open, initialRole, initialMode]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleRoleChange = (nextRole: Role) => {
    setRole(nextRole);
    if (nextRole === 'ADMIN') setMode('login');
    setError(null);
  };

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    const err = onLogin(identifier, password, role);
    if (err) {
      setError(err);
    }
  };

  const fillDemo = () => {
    setIdentifier(DEMO_CREDENTIALS[role].user);
    setPassword(DEMO_CREDENTIALS[role].pw);
    setError(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060a08]/65 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#d6ddd8] bg-white p-6 shadow-xl dark:border-[#283530] dark:bg-[#141a18]"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="auth-modal-title"
              className="font-display text-xl font-semibold text-[#141715] dark:text-[#edf2ef]"
            >
              {role === 'CUSTOMER'
                ? 'Customer ordering access'
                : role === 'OWNER'
                  ? 'Restaurant owner portal'
                  : 'Platform admin access'}
            </h2>
            <p className="mt-1 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
              Select your portal role to sign in or register an account.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="rounded-lg p-1.5 text-[#4e5953] transition-colors hover:bg-[#eef1ee] dark:text-[#9eb0a6] dark:hover:bg-[#1e2824]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-1 rounded-lg bg-[#eef1ee] p-1 dark:bg-[#18211e]">
          {ROLES.map((r) => (
            <button
              key={r.role}
              type="button"
              onClick={() => handleRoleChange(r.role)}
              className={`rounded-md py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                role === r.role
                  ? 'bg-white text-[#141715] shadow-xs dark:bg-[#0f6b4b] dark:text-white'
                  : 'text-[#4e5953] hover:text-[#141715] dark:text-[#9eb0a6] dark:hover:text-[#edf2ef]'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        {role !== 'ADMIN' && (
          <div className="mt-3 grid grid-cols-2 gap-1 rounded-lg border border-[#e2e6e1] p-1 dark:border-[#25302c]">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`rounded-md py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                mode === 'login'
                  ? 'bg-[#0f6b4b] text-white dark:bg-[#34d399] dark:text-[#091510]'
                  : 'text-[#4e5953] hover:text-[#141715] dark:text-[#9eb0a6] dark:hover:text-[#edf2ef]'
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError(null);
              }}
              className={`rounded-md py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                mode === 'register'
                  ? 'bg-[#0f6b4b] text-white dark:bg-[#34d399] dark:text-[#091510]'
                  : 'text-[#4e5953] hover:text-[#141715] dark:text-[#9eb0a6] dark:hover:text-[#edf2ef]'
              }`}
            >
              Create account
            </button>
          </div>
        )}

        {mode === 'register' && role !== 'ADMIN' ? (
          <div className="mt-5">
            <RegistrationForm
              initialType={role === 'OWNER' ? 'owner' : 'customer'}
              compact
              onRegisterCustomer={onRegisterCustomer}
              onRegisterOwner={onRegisterOwner}
              onEnterPortal={onQuickEnterPortal}
              onSwitchToLogin={() => setMode('login')}
            />
          </div>
        ) : (
          <form onSubmit={handleLoginSubmit} className="mt-5 grid gap-4">
            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg bg-[#fde8e6] px-3 py-2 text-xs font-medium text-[#a62619] dark:bg-[#3a1613] dark:text-[#ff948a]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="login-identifier"
                className="mb-1.5 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]"
              >
                {role === 'ADMIN' ? 'Admin ID or email' : 'Email address'}
              </label>
              <input
                id="login-identifier"
                type="text"
                required
                autoComplete="username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={DEMO_CREDENTIALS[role].user}
                className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] focus-visible:outline-2 focus-visible:outline-[#0f6b4b] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef] dark:focus-visible:outline-[#34d399]"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] focus-visible:outline-2 focus-visible:outline-[#0f6b4b] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef] dark:focus-visible:outline-[#34d399]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-[#0f6b4b] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0b543b] dark:bg-[#34d399] dark:text-[#091510] dark:hover:bg-[#4ade80]"
            >
              Sign in as {role === 'OWNER' ? 'restaurant owner' : role.toLowerCase()}
            </button>

            <button
              type="button"
              onClick={fillDemo}
              className="w-full rounded-lg border border-[#d6ddd8] px-4 py-2 text-sm font-medium text-[#141715] transition-colors hover:bg-[#f7f7f5] dark:border-[#283530] dark:text-[#edf2ef] dark:hover:bg-[#18211e]"
            >
              Fill demo {role === 'OWNER' ? 'owner' : role.toLowerCase()} credentials
            </button>

            <p className="text-xs text-[#4e5953] dark:text-[#9eb0a6]">
              All accounts, food listings, and orders synchronize with your CraveLane Supabase database.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
