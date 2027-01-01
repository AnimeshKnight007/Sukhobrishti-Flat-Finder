import { useState } from 'react';
import { ArrowUpDown, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import {
  BHK_OPTIONS,
  BLOCKS,
  FURNISHING_OPTIONS,
  RENT_RANGES,
  TENANT_OPTIONS,
} from '../utils/format';

const selectClass =
  'h-[42px] w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm font-medium text-stone-800 whitespace-nowrap transition-colors focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15';

export default function FilterBar({
  filters,
  onChange,
  onReset,
  sortBy,
  onSortChange,
  resultCount,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeChips = [];
  if (filters.block !== 'all') {
    activeChips.push({ key: 'block', label: `Block ${filters.block}` });
  }
  if (filters.bhk !== 'all') {
    activeChips.push({ key: 'bhk', label: filters.bhk });
  }
  if (filters.rentRange !== 'all') {
    const matched = RENT_RANGES.find((r) => r.id === filters.rentRange);
    if (matched) activeChips.push({ key: 'rentRange', label: matched.label });
  }
  if (filters.furnishing !== 'all') {
    activeChips.push({ key: 'furnishing', label: filters.furnishing });
  }
  if (filters.tenantType !== 'all') {
    activeChips.push({ key: 'tenantType', label: filters.tenantType });
  }

  return (
    <section className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-sm sm:p-5">
      {/* Mobile toggle row */}
      <div className="flex items-center justify-between gap-3 md:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm font-semibold text-stone-800"
        >
          <SlidersHorizontal className="h-4 w-4 text-teal-800" />
          Filters
          {activeChips.length > 0 && (
            <span className="rounded-full bg-teal-800 px-1.5 py-0.5 text-[11px] font-semibold text-white tabular-nums">
              {activeChips.length}
            </span>
          )}
        </button>

        <div className="relative flex-1">
          <select
            aria-label="Sort flats"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className={selectClass}
          >
            <option value="newest">Newest first</option>
            <option value="rent-asc">Rent: Low to High</option>
            <option value="rent-desc">Rent: High to Low</option>
          </select>
        </div>
      </div>

      {/* Filter fields */}
      <div
        className={`${
          mobileOpen ? 'mt-4 grid' : 'hidden'
        } grid-cols-1 gap-3 sm:grid-cols-2 md:mt-0 md:grid md:grid-cols-3 lg:grid-cols-5`}
      >
        <div>
          <label className="mb-1.5 block text-[11px] font-semibold tracking-wide text-stone-500 uppercase">
            Block
          </label>
          <select
            value={filters.block}
            onChange={(e) => onChange('block', e.target.value)}
            className={selectClass}
          >
            <option value="all">All Blocks</option>
            {BLOCKS.map((b) => (
              <option key={b} value={b}>
                Block {b}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-[11px] font-semibold tracking-wide text-stone-500 uppercase">
            BHK
          </label>
          <select
            value={filters.bhk}
            onChange={(e) => onChange('bhk', e.target.value)}
            className={selectClass}
          >
            <option value="all">All BHK types</option>
            {BHK_OPTIONS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-[11px] font-semibold tracking-wide text-stone-500 uppercase">
            Monthly Rent
          </label>
          <select
            value={filters.rentRange}
            onChange={(e) => onChange('rentRange', e.target.value)}
            className={selectClass}
          >
            {RENT_RANGES.map((range) => (
              <option key={range.id} value={range.id}>
                {range.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-[11px] font-semibold tracking-wide text-stone-500 uppercase">
            Furnishing
          </label>
          <select
            value={filters.furnishing}
            onChange={(e) => onChange('furnishing', e.target.value)}
            className={selectClass}
          >
            <option value="all">Any furnishing</option>
            {FURNISHING_OPTIONS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-[11px] font-semibold tracking-wide text-stone-500 uppercase">
            Tenant Preference
          </label>
          <select
            value={filters.tenantType}
            onChange={(e) => onChange('tenantType', e.target.value)}
            className={selectClass}
          >
            <option value="all">All tenants</option>
            {TENANT_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Bottom status / active chips / desktop sort */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-stone-600 tabular-nums">
            <strong className="font-semibold text-stone-900">{resultCount}</strong>{' '}
            {resultCount === 1 ? 'flat' : 'flats'} found
          </span>

          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => onChange(chip.key, 'all')}
              className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-800 transition-colors hover:bg-teal-100"
            >
              {chip.label}
              <X className="h-3 w-3" />
            </button>
          ))}

          {activeChips.length > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-800"
            >
              <RotateCcw className="h-3 w-3" />
              Clear all
            </button>
          )}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <ArrowUpDown className="h-3.5 w-3.5 text-stone-400" />
          <label htmlFor="desktop-sort" className="text-xs font-medium text-stone-500">
            Sort
          </label>
          <select
            id="desktop-sort"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs font-semibold text-stone-700 focus:border-teal-700 focus:outline-none"
          >
            <option value="newest">Newest first</option>
            <option value="rent-asc">Rent: Low to High</option>
            <option value="rent-desc">Rent: High to Low</option>
          </select>
        </div>
      </div>
    </section>
  );
}
