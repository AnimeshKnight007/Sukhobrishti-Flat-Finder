import { Link, useLocation } from 'react-router-dom';
import { LogIn, LogOut, User } from 'lucide-react';

export default function TopAuthBar({ user, onLogout }) {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <div className="border-b border-stone-200/80 bg-[#f3f2ee] text-stone-700">
      <div className="mx-auto flex min-h-10 max-w-6xl items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2 w-2 shrink-0 rounded-full bg-teal-700" aria-hidden="true" />
          <p className="truncate text-[11px] font-medium text-stone-600 sm:text-xs">
            <span className="sm:hidden">Newtown · Direct Owner Rentals</span>
            <span className="hidden sm:inline">
              Direct Owner Rentals · Sukhobrishti, Newtown (Zero Brokerage)
            </span>
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {user ? (
            <>
              <Link
                to="/login"
                className="inline-flex max-w-[155px] items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-900 transition-colors hover:bg-teal-100 sm:max-w-[240px]"
                title={user.identifier}
              >
                <User className="h-3.5 w-3.5 shrink-0 text-teal-700" />
                <span className="truncate">{user.name || user.identifier}</span>
              </Link>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-semibold text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-50 hover:text-stone-900"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Log out</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login?mode=signup"
                className="hidden rounded-full px-2.5 py-1 text-xs font-medium text-stone-600 transition-colors hover:bg-stone-200/60 hover:text-stone-900 sm:inline-flex"
              >
                Sign up
              </Link>
              <Link
                to="/login"
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold transition-colors ${
                  isLoginPage
                    ? 'border-teal-800 bg-teal-800 text-white shadow-xs'
                    : 'border-stone-200 bg-white text-stone-800 shadow-2xs hover:border-teal-700/40 hover:bg-teal-50 hover:text-teal-900'
                }`}
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Login</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
