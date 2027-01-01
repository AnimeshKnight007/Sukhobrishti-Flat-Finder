import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Building2, Menu, PlusCircle, Search, X } from 'lucide-react';

const navLinkClass = ({ isActive }) =>
  `inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-teal-50 text-teal-900'
      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
  }`;

export default function Navbar({ totalFlats }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAFAF8]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 text-stone-900"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-800 text-white shadow-sm">
            <Building2 className="h-5 w-5" />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-[15px] font-bold tracking-tight text-stone-900 sm:text-base">
              Sukhobrishti
            </span>
            <span className="text-[11px] font-medium text-stone-500">
              Flat Finder · Newtown
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/browse" className={navLinkClass}>
            <Search className="h-3.5 w-3.5" />
            Browse Flats
            {typeof totalFlats === 'number' && (
              <span className="ml-0.5 rounded-full bg-stone-200/80 px-1.5 py-0.5 text-[10px] font-semibold text-stone-700 tabular-nums">
                {totalFlats}
              </span>
            )}
          </NavLink>
          <Link
            to="/post"
            className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-teal-800 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-900"
          >
            <PlusCircle className="h-4 w-4" />
            List Your Flat
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 transition-colors hover:bg-stone-50 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-3 shadow-lg md:hidden">
          <div className="flex flex-col gap-1">
            <NavLink
              to="/"
              end
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-4 py-2.5 text-sm font-medium ${
                  isActive ? 'bg-teal-50 text-teal-900' : 'text-stone-700 hover:bg-stone-50'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/browse"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium ${
                  isActive ? 'bg-teal-50 text-teal-900' : 'text-stone-700 hover:bg-stone-50'
                }`
              }
            >
              <span className="inline-flex items-center gap-2">
                <Search className="h-4 w-4" />
                Browse Flats
              </span>
              {typeof totalFlats === 'number' && (
                <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs font-semibold text-stone-700 tabular-nums">
                  {totalFlats}
                </span>
              )}
            </NavLink>
            <Link
              to="/post"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-teal-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-900"
            >
              <PlusCircle className="h-4 w-4" />
              List Your Flat
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
