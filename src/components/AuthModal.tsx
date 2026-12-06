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
    setIdentifier('');
    setPassword('');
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1510]/70 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E3DED3] bg-white p-6 shadow-2xl dark:border-[#263B2D] dark:bg-[#142119]"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="auth-modal-title"
              className="font-display text-xl font-bold text-[#18261B] dark:text-[#F4F5EF]"
            >
              {role === 'CUSTOMER'
                ? 'Customer ordering access'
                : role === 'OWNER'
                  ? 'Restaurant owner portal'
                  : 'Platform admin access'}
            </h2>
            <p className="mt-1 text-xs text-[#4F6253] dark:text-[#A7B8AA]">
              Select your portal role to sign in or register an account.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="rounded-lg p-1.5 text-[#4F6253] transition-colors hover:bg-[#ECF4EE] dark:text-[#A7B8AA] dark:hover:bg-[#192A20]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-[#F3EFE7] p-1 dark:bg-[#0D1510]">
          {ROLES.map((r) => (
            <button
              key={r.role}
              type="button"
              onClick={() => handleRoleChange(r.role)}
              className={`rounded-lg py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                role === r.role
                  ? 'bg-white text-[#18261B] shadow-xs dark:bg-[#1E6B3A] dark:text-white'
                  : 'text-[#4F6253] hover:text-[#18261B] dark:text-[#A7B8AA] dark:hover:text-[#F4F5EF]'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        {role !== 'ADMIN' && (
          <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl border border-[#E3DED3] p-1 dark:border-[#263B2D]">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`rounded-lg py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                mode === 'login'
                  ? 'bg-[#C2410C] text-white dark:bg-[#F97316] dark:text-[#0D1510]'
                  : 'text-[#4F6253] hover:text-[#18261B] dark:text-[#A7B8AA] dark:hover:text-[#F4F5EF]'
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
              className={`rounded-lg py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                mode === 'register'
                  ? 'bg-[#C2410C] text-white dark:bg-[#F97316] dark:text-[#0D1510]'
                  : 'text-[#4F6253] hover:text-[#18261B] dark:text-[#A7B8AA] dark:hover:text-[#F4F5EF]'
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
                className="flex items-start gap-2 rounded-lg bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#B91C1C] dark:bg-[#3A1613] dark:text-[#FCA5A5]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="login-identifier"
                className="mb-1.5 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]"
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
                className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF] dark:focus-visible:outline-[#F97316]"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]"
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
                className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF] dark:focus-visible:outline-[#F97316]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-[#C2410C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412] dark:bg-[#F97316] dark:text-[#0D1510] dark:hover:bg-[#FB923C]"
            >
              Sign in as {role === 'OWNER' ? 'restaurant owner' : role.toLowerCase()}
            </button>

            <button
              type="button"
              onClick={fillDemo}
              className="w-full rounded-lg border border-[#E3DED3] px-4 py-2 text-sm font-medium text-[#18261B] transition-colors hover:bg-[#ECF4EE] dark:border-[#263B2D] dark:text-[#F4F5EF] dark:hover:bg-[#192A20]"
            >
              Fill demo {role === 'OWNER' ? 'owner' : role.toLowerCase()} credentials
            </button>

            <p className="text-xs text-[#617364] dark:text-[#A7B8AA]">
              All accounts, food listings, and orders synchronize with your Savora Supabase database.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
