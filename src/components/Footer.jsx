import { Link } from 'react-router-dom';
import { Building2, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-800 text-white">
                <Building2 className="h-4 w-4" />
              </span>
              <span className="font-display text-base font-bold text-stone-900">
                Sukhobrishti Flat Finder
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-stone-500">
              A hyper-local, zero-brokerage rental directory built exclusively for residents and
              prospective tenants of Shapoorji Pallonji Sukhobrishti.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-stone-500">
              <MapPin className="h-3.5 w-3.5 text-teal-700" />
              Action Area III, Newtown, Kolkata 700135
            </p>
          </div>

          <div className="flex flex-wrap gap-10 text-sm">
            <div>
              <h3 className="font-display text-xs font-semibold tracking-wider text-stone-400 uppercase">
                Explore
              </h3>
              <ul className="mt-3 space-y-2 text-stone-600">
                <li>
                  <Link to="/" className="transition-colors hover:text-teal-800">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/browse" className="transition-colors hover:text-teal-800">
                    Browse All Flats
                  </Link>
                </li>
                <li>
                  <Link to="/browse?bhk=1BHK" className="transition-colors hover:text-teal-800">
                    1BHK Flats
                  </Link>
                </li>
                <li>
                  <Link to="/browse?bhk=2BHK" className="transition-colors hover:text-teal-800">
                    2BHK Flats
                  </Link>
                </li>
                <li>
                  <Link to="/browse?bhk=3BHK" className="transition-colors hover:text-teal-800">
                    3BHK Flats
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold tracking-wider text-stone-400 uppercase">
                Owners
              </h3>
              <ul className="mt-3 space-y-2 text-stone-600">
                <li>
                  <Link to="/post" className="transition-colors hover:text-teal-800">
                    Post Your Flat Free
                  </Link>
                </li>
                <li>
                  <Link
                    to="/browse?furnishing=Fully+furnished"
                    className="transition-colors hover:text-teal-800"
                  >
                    Furnished Homes
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-stone-100 pt-6 text-xs text-stone-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Sukhobrishti Flat Finder. Community demo build.</p>
          <p>Sample listings and demo contact numbers are displayed for preview.</p>
        </div>
      </div>
    </footer>
  );
}
