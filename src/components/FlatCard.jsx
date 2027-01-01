import { Link } from 'react-router-dom';
import { ArrowUpRight, Layers, Maximize2, Sofa, Users } from 'lucide-react';
import OwnerBadge from './OwnerBadge';
import { DEFAULT_FALLBACK_IMAGE, formatINR, getOrdinal } from '../utils/format';

export default function FlatCard({ flat }) {
  const coverImage = flat.images?.[0] || DEFAULT_FALLBACK_IMAGE;

  return (
    <Link
      to={`/flats/${flat.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-700/30 hover:shadow-[0_12px_32px_-12px_rgba(17,94,89,0.16)]"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
        <img
          src={coverImage}
          alt={`${flat.bhk} flat in Block ${flat.block}`}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = DEFAULT_FALLBACK_IMAGE;
          }}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-stone-950/55 via-stone-950/15 to-transparent" />

        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          {flat.verifiedOwner !== false && <OwnerBadge />}
          {flat.isNew && (
            <span className="rounded-full bg-amber-500 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
              Just Posted
            </span>
          )}
        </div>

        <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between text-white">
          <span className="inline-flex items-center rounded-lg bg-stone-900/70 px-2.5 py-1 text-xs font-semibold backdrop-blur-sm">
            Block {flat.block} · {flat.bhk}
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-stone-800 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-display text-xl font-bold tracking-tight text-stone-900 tabular-nums">
            {formatINR(flat.rent)}
            <span className="text-xs font-medium text-stone-500"> / mo</span>
          </p>
          <span className="text-xs font-medium text-stone-500 tabular-nums">
            +{formatINR(flat.maintenance || 0)} maint.
          </span>
        </div>

        <h3 className="mt-1.5 line-clamp-1 font-display text-[15px] font-semibold text-stone-800 transition-colors group-hover:text-teal-800">
          {flat.title}
        </h3>

        {/* Subtle meta line */}
        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-500">
          <span className="inline-flex items-center gap-1">
            <Layers className="h-3.5 w-3.5 text-stone-400" />
            {getOrdinal(flat.floor)} floor
          </span>
          {flat.areaSqft > 0 && (
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Maximize2 className="h-3.5 w-3.5 text-stone-400" />
              {flat.areaSqft} sq.ft
            </span>
          )}
        </div>

        {/* Tags */}
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-3.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2.5 py-1 text-[11px] font-medium text-stone-700">
            <Sofa className="h-3 w-3 text-stone-500" />
            {flat.furnishing}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-medium text-teal-800">
            <Users className="h-3 w-3 text-teal-700" />
            {Array.isArray(flat.tenantTypes) ? flat.tenantTypes.join(', ') : flat.tenantTypes}
          </span>
        </div>
      </div>
    </Link>
  );
}
