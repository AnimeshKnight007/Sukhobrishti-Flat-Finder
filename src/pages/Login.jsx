import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  LogOut,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
  UserPlus,
} from 'lucide-react';

const PASSWORD_RULES = [
  {
    id: 'length',
    label: 'At least 8 characters',
    shortLabel: '8+ characters',
    test: (value) => value.length >= 8,
  },
  {
    id: 'uppercase',
    label: 'At least 1 uppercase letter (A-Z)',
    shortLabel: 'an uppercase letter (A-Z)',
    test: (value) => /[A-Z]/.test(value),
  },
  {
    id: 'lowercase',
    label: 'At least 1 lowercase letter (a-z)',
    shortLabel: 'a lowercase letter (a-z)',
    test: (value) => /[a-z]/.test(value),
  },
  {
    id: 'number',
    label: 'At least 1 number (0-9)',
    shortLabel: 'a number (0-9)',
    test: (value) => /\d/.test(value),
  },
  {
    id: 'special',
    label: 'At least 1 special character (!@#$%^&*, etc.)',
    shortLabel: 'a special character',
    test: (value) => /[^A-Za-z0-9\s]/.test(value),
  },
];

function validateIdentifier(rawValue) {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return {
      valid: false,
      error: 'Please enter your email address or 10-digit phone number.',
    };
  }

  // Treat input containing letters or '@' as an email address
  if (/[a-zA-Z@]/.test(trimmed)) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(trimmed)) {
      return {
        valid: false,
        error: 'Please enter a valid email address (e.g., name@example.com).',
      };
    }
    return {
      valid: true,
      type: 'email',
      normalized: trimmed.toLowerCase(),
    };
  }

  // Otherwise validate as a 10-digit phone number (supporting +91 / 0 prefixes and separators)
  let digits = trimmed.replace(/[\s\-()]/g, '');
  if (digits.startsWith('+91') && digits.length === 13) {
    digits = digits.slice(3);
  } else if (digits.startsWith('91') && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith('0') && digits.length === 11) {
    digits = digits.slice(1);
  }

  if (!/^\d{10}$/.test(digits)) {
    return {
      valid: false,
      error: 'Please enter a valid email address or 10-digit phone number.',
    };
  }

  return {
    valid: true,
    type: 'phone',
    normalized: digits,
  };
}

function validatePassword(value, isSignup = false) {
  if (!value) {
    return 'Please enter your password.';
  }
  if (isSignup) {
    const unmet = PASSWORD_RULES.filter((rule) => !rule.test(value));
    if (unmet.length > 0) {
      return `Password is missing: ${unmet.map((rule) => rule.shortLabel).join(', ')}.`;
    }
    return '';
  }
  if (value.length < 6) {
    return 'Password must be at least 6 characters long.';
  }
  return '';
}

function validateFullName(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Please enter your full name.';
  }
  if (trimmed.length < 2) {
    return 'Full name must be at least 2 characters long.';
  }
  return '';
}

function deriveDisplayName(identifier, type) {
  if (type === 'phone') {
    return `Resident (${identifier.slice(-4)})`;
  }
  const localPart = identifier.split('@')[0] || 'Resident';
  const formatted = localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
  return formatted || 'Resident';
}

export default function Login({ user, onLogin, onLogout, initialMode = 'login' }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryMode = searchParams.get('mode');
  const resolvedInitialMode =
    queryMode === 'signup' || initialMode === 'signup' ? 'signup' : 'login';

  const [mode, setMode] = useState(resolvedInitialMode);
  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [lastAction, setLastAction] = useState(null);

  useEffect(() => {
    if (queryMode === 'signup') {
      setMode('signup');
    } else if (queryMode === 'login') {
      setMode('login');
    }
  }, [queryMode]);

  const handleModeSwitch = (nextMode) => {
    setMode(nextMode);
    setErrors({});
    setSubmitted(false);
    setShowPassword(false);
    if (nextMode === 'signup') {
      setSearchParams({ mode: 'signup' }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const handleFullNameChange = (e) => {
    const nextValue = e.target.value;
    setFullName(nextValue);
    if (submitted || errors.fullName) {
      setErrors((prev) => ({
        ...prev,
        fullName: validateFullName(nextValue),
      }));
    }
  };

  const handleIdentifierChange = (e) => {
    const nextValue = e.target.value;
    setIdentifier(nextValue);
    if (submitted || errors.identifier) {
      const check = validateIdentifier(nextValue);
      setErrors((prev) => ({
        ...prev,
        identifier: check.valid ? '' : check.error,
      }));
    }
  };

  const handlePasswordChange = (e) => {
    const nextValue = e.target.value;
    setPassword(nextValue);
    if (submitted || errors.password) {
      setErrors((prev) => ({
        ...prev,
        password: validatePassword(nextValue, mode === 'signup'),
      }));
    }
  };

  const handleFillDemo = () => {
    setIdentifier('ananya.sen@example.com');
    setPassword('Demo@1234');
    if (mode === 'signup') {
      setFullName('Ananya Sen');
    }
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    const identifierCheck = validateIdentifier(identifier);
    const passwordError = validatePassword(password, mode === 'signup');
    const fullNameError = mode === 'signup' ? validateFullName(fullName) : '';

    const nextErrors = {
      ...(fullNameError ? { fullName: fullNameError } : {}),
      ...(!identifierCheck.valid ? { identifier: identifierCheck.error } : {}),
      ...(passwordError ? { password: passwordError } : {}),
    };

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const displayName =
      mode === 'signup'
        ? fullName.trim()
        : deriveDisplayName(identifierCheck.normalized, identifierCheck.type);

    setLastAction(mode);
    onLogin({
      name: displayName,
      identifier: identifierCheck.normalized,
      identifierType: identifierCheck.type,
      signedInAt: new Date().toISOString(),
    });
    setPassword('');
    setShowPassword(false);
  };

  const isSignup = mode === 'signup';
  const metRulesCount = PASSWORD_RULES.filter((rule) => rule.test(password)).length;
  const allPasswordRulesMet = metRulesCount === PASSWORD_RULES.length;
  const passwordDescribedBy =
    [isSignup ? 'auth-password-rules' : null, errors.password ? 'auth-password-error' : null]
      .filter(Boolean)
      .join(' ') || undefined;

  return (
    <section className="mx-auto w-full max-w-md px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-5">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-700 shadow-2xs transition-colors hover:border-teal-700/40 hover:bg-teal-50 hover:text-teal-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>
      </div>

      {user ? (
        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                Demo Session Active
              </span>
              <h1 className="mt-1 font-display text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">
                {lastAction === 'signup' ? 'Account Created!' : 'Welcome Back!'}
              </h1>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-stone-600">
            {lastAction === 'signup'
              ? 'Your demo Sukhobrishti profile is ready. You can now explore direct-owner listings or post your flat.'
              : 'You are signed in to your demo Sukhobrishti Flat Finder session.'}
          </p>

          <div className="mt-5 rounded-2xl border border-stone-200/90 bg-[#FAFAF8] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-800 text-sm font-bold text-white">
                {(user.name || 'S').charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-stone-900">{user.name}</p>
                <p className="truncate text-xs text-stone-500">{user.identifier}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              to="/"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-800 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-900"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Go Back Home</span>
            </Link>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to="/browse"
                className="inline-flex items-center justify-center rounded-full border border-stone-200 bg-white px-4 py-2.5 text-xs font-semibold text-stone-700 transition-colors hover:border-teal-700 hover:text-teal-900"
              >
                Browse Flats
              </Link>
              <Link
                to="/post"
                className="inline-flex items-center justify-center rounded-full border border-stone-200 bg-white px-4 py-2.5 text-xs font-semibold text-stone-700 transition-colors hover:border-teal-700 hover:text-teal-900"
              >
                List Your Flat
              </Link>
            </div>

            <button
              type="button"
              onClick={() => {
                setLastAction(null);
                onLogout();
              }}
              className="mt-1 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Log out &amp; switch account</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          {/* Card Header */}
          <div className="mb-6 flex items-start justify-between gap-3">
            <div>
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-800 text-white shadow-sm">
                  <Building2 className="h-4 w-4" />
                </span>
                <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-900">
                  Flat Finder Account
                </span>
              </div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-stone-900">
                {isSignup ? 'Create your account' : 'Welcome back'}
              </h1>
              <p className="mt-1 text-sm text-stone-600">
                {isSignup
                  ? 'Sign up to save favourite flats and contact owners directly.'
                  : 'Log in with your email or phone number to continue.'}
              </p>
            </div>
          </div>

          {/* Login / Sign Up Switcher */}
          <div
            role="tablist"
            aria-label="Authentication mode"
            className="mb-6 grid grid-cols-2 rounded-full border border-stone-200/80 bg-[#f3f2ee] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!isSignup}
              onClick={() => handleModeSwitch('login')}
              className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full py-2 text-sm transition-all ${
                !isSignup
                  ? 'bg-white font-semibold text-stone-900 shadow-xs'
                  : 'font-medium text-stone-600 hover:text-stone-900'
              }`}
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Login</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isSignup}
              onClick={() => handleModeSwitch('signup')}
              className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full py-2 text-sm transition-all ${
                isSignup
                  ? 'bg-white font-semibold text-stone-900 shadow-xs'
                  : 'font-medium text-stone-600 hover:text-stone-900'
              }`}
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Sign Up</span>
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {isSignup && (
              <div>
                <label
                  htmlFor="auth-fullname"
                  className="mb-1.5 block text-sm font-medium text-stone-800"
                >
                  Full Name
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400" />
                  <input
                    id="auth-fullname"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={handleFullNameChange}
                    placeholder="e.g., Ananya Sen"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'auth-fullname-error' : undefined}
                    className={`w-full rounded-xl border py-2.5 pr-3.5 pl-10 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:outline-none focus:ring-2 ${
                      errors.fullName
                        ? 'border-rose-400 bg-rose-50/30 focus:border-rose-600 focus:ring-rose-600/15'
                        : 'border-stone-200 bg-white focus:border-teal-700 focus:ring-teal-700/15'
                    }`}
                  />
                </div>
                {errors.fullName && (
                  <p
                    id="auth-fullname-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>
            )}

            <div>
              <label
                htmlFor="auth-identifier"
                className="mb-1.5 block text-sm font-medium text-stone-800"
              >
                Email or Phone Number
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  id="auth-identifier"
                  name="identifier"
                  type="text"
                  autoComplete="username"
                  value={identifier}
                  onChange={handleIdentifierChange}
                  placeholder="name@example.com or 9876543210"
                  aria-invalid={Boolean(errors.identifier)}
                  aria-describedby={errors.identifier ? 'auth-identifier-error' : undefined}
                  className={`w-full rounded-xl border py-2.5 pr-3.5 pl-10 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:outline-none focus:ring-2 ${
                    errors.identifier
                      ? 'border-rose-400 bg-rose-50/30 focus:border-rose-600 focus:ring-rose-600/15'
                      : 'border-stone-200 bg-white focus:border-teal-700 focus:ring-teal-700/15'
                  }`}
                />
              </div>
              {errors.identifier && (
                <p
                  id="auth-identifier-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.identifier}</span>
                </p>
              )}
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="auth-password"
                  className="block text-sm font-medium text-stone-800"
                >
                  Password
                </label>
                <span className="text-[11px] text-stone-500">
                  {isSignup ? '8+ chars, strong password' : 'Min. 6 characters'}
                </span>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  id="auth-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={handlePasswordChange}
                  placeholder="Enter your password"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={passwordDescribedBy}
                  className={`w-full rounded-xl border py-2.5 pr-11 pl-10 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:outline-none focus:ring-2 ${
                    errors.password
                      ? 'border-rose-400 bg-rose-50/30 focus:border-rose-600 focus:ring-rose-600/15'
                      : 'border-stone-200 bg-white focus:border-teal-700 focus:ring-teal-700/15'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-800"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p
                  id="auth-password-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.password}</span>
                </p>
              )}
              {isSignup && (
                <div
                  id="auth-password-rules"
                  className="mt-2.5 rounded-xl border border-stone-200/80 bg-[#FAFAF8] p-3"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-stone-700">
                      Password requirements
                    </span>
                    <span
                      className={`text-[11px] font-semibold ${
                        allPasswordRulesMet ? 'text-emerald-700' : 'text-stone-500'
                      }`}
                    >
                      {metRulesCount}/{PASSWORD_RULES.length} met
                    </span>
                  </div>
                  <ul className="space-y-1.5">
                    {PASSWORD_RULES.map((rule) => {
                      const passed = rule.test(password);
                      return (
                        <li
                          key={rule.id}
                          className={`flex items-center gap-2 text-xs transition-colors ${
                            passed ? 'font-medium text-emerald-700' : 'text-stone-500'
                          }`}
                        >
                          {passed ? (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          ) : (
                            <Circle className="h-3.5 w-3.5 shrink-0 text-stone-300" />
                          )}
                          <span>{rule.label}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-teal-800 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-900"
            >
              {isSignup ? <UserPlus className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
              <span>{isSignup ? 'Create Demo Account' : 'Login'}</span>
            </button>
          </form>

          {/* One-click demo credentials helper */}
          <div className="mt-5 flex items-center justify-between gap-2 rounded-2xl border border-dashed border-stone-200 bg-[#FAFAF8] px-3.5 py-2.5">
            <div className="flex items-center gap-2 text-xs text-stone-600">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-teal-700" />
              <span>Quick test with sample details</span>
            </div>
            <button
              type="button"
              onClick={handleFillDemo}
              className="shrink-0 cursor-pointer rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-semibold text-teal-800 transition-colors hover:border-teal-700/40 hover:bg-teal-50"
            >
              Fill Demo
            </button>
          </div>

          {/* Switch Mode Link */}
          <p className="mt-5 text-center text-sm text-stone-600">
            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              type="button"
              onClick={() => handleModeSwitch(isSignup ? 'login' : 'signup')}
              className="cursor-pointer font-semibold text-teal-800 underline-offset-4 hover:underline"
            >
              {isSignup ? 'Log in' : 'Sign up'}
            </button>
          </p>

          {/* Demo Disclaimer */}
          <div className="mt-5 flex items-center justify-center gap-1.5 border-t border-stone-100 pt-4 text-[11px] text-stone-500">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-teal-700" />
            <span>Frontend demo mode — no real server or credentials stored.</span>
          </div>
        </div>
      )}
    </section>
  );
}