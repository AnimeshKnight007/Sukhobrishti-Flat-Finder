import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Home as HomeIcon, PlusCircle, RotateCcw, X } from 'lucide-react';
import FilterBar from '../components/FilterBar';
import FlatCard from '../components/FlatCard';
import { RENT_RANGES } from '../utils/format';

export default function BrowseFlats({ flats }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState('newest');
  const [dismissBanner, setDismissBanner] = useState(false);

  const postedId = searchParams.get('posted');

  const filters = {
    block: searchParams.get('block') || 'all',
    bhk: searchParams.get('bhk') || 'all',
    rentRange: searchParams.get('rent') || 'all',
    furnishing: searchParams.get('furnishing') || 'all',
    tenantType: searchParams.get('tenant') || 'all',
  };

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    const paramKey =
      key === 'rentRange' ? 'rent' : key === 'tenantType' ? 'tenant' : key;
    if (value === 'all' || !value) {
      next.delete(paramKey);
    } else {
      next.set(paramKey, value);
    }
    next.delete('posted');
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filteredFlats = useMemo(() => {
    const rangeObj =
      RENT_RANGES.find((r) => r.id === filters.rentRange) || RENT_RANGES[0];

    const list = flats.filter((flat) => {
      if (filters.block !== 'all' && flat.block !== filters.block) return false;
      if (filters.bhk !== 'all' && flat.bhk !== filters.bhk) return false;
      if (filters.furnishing !== 'all' && flat.furnishing !== filters.furnishing) {
        return false;
      }
      if (filters.tenantType !== 'all') {
        const types = Array.isArray(flat.tenantTypes)
          ? flat.tenantTypes
          : [flat.tenantTypes];
        if (!types.includes(filters.tenantType)) return false;
      }
      const rentVal = Number(flat.rent) || 0;
      if (rentVal < rangeObj.min || rentVal > rangeObj.max) return false;
      return true;
    });

    if (sortBy === 'rent-asc') {
      return [...list].sort((a, b) => Number(a.rent) - Number(b.rent));
    }
    if (sortBy === 'rent-desc') {
      return [...list].sort((a, b) => Number(b.rent) - Number(a.rent));
    }
    // newest first: prioritize just-posted items, then postedAt descending
    return [...list].sort((a, b) => {
      if (a.isNew && !b.isNew) return -1;
      if (!a.isNew && b.isNew) return 1;
      return String(b.postedAt || '').localeCompare(String(a.postedAt || ''));
    });
  }, [flats, filters, sortBy]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-wider text-teal-800 uppercase">
            Shapoorji Pallonji Sukhobrishti
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
            Browse available flats
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            Filter direct-owner listings across Blocks A to M in Action Area III, Newtown.
          </p>
        </div>

        <Link
          to="/post"
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-teal-800 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-900"
        >
          <PlusCircle className="h-4 w-4" />
          Post Your Flat
        </Link>
      </div>

      {/* Confirmation Banner after posting */}
      {postedId && !dismissBanner && (
        <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" />
            <p>
              <strong>Your flat is now live!</strong> It appears at the top of the listings
              below.{' '}
              <Link
                to={`/flats/${postedId}`}
                className="font-semibold underline decoration-emerald-600 underline-offset-2 hover:text-emerald-950"
              >
                View listing details
              </Link>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDismissBanner(true)}
            aria-label="Dismiss notification"
            className="rounded-lg p-1 text-emerald-700 hover:bg-emerald-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Filter Bar */}
      <div className="mt-6">
        <FilterBar
          filters={filters}
          onChange={updateFilter}
          onReset={resetFilters}
          sortBy={sortBy}
          onSortChange={setSortBy}
          resultCount={filteredFlats.length}
        />
      </div>

      {/* Results Grid */}
      {filteredFlats.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredFlats.map((flat) => (
            <FlatCard key={flat.id} flat={flat} />
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 bg-white px-6 py-16 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-100 text-stone-500">
            <HomeIcon className="h-6 w-6" />
          </span>
          <h2 className="mt-4 font-display text-lg font-bold text-stone-900">
            No matching flats found
          </h2>
          <p className="mt-1 max-w-md text-sm text-stone-500">
            Try loosening your block, rent range, or furnishing filter to see more direct-owner
            listings inside Sukhobrishti.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-teal-800 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-900"
          >
            <RotateCcw className="h-4 w-4" />
            Reset all filters
          </button>
        </div>
      )}
    </div>
  );
}
