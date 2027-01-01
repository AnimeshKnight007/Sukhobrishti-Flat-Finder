import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  Sofa,
  Users,
} from 'lucide-react';
import OwnerBadge from '../components/OwnerBadge';
import FlatCard from '../components/FlatCard';
import {
  buildCallUrl,
  buildWhatsAppUrl,
  DEFAULT_FALLBACK_IMAGE,
  formatDate,
  formatINR,
  formatPhoneDisplay,
  getOrdinal,
} from '../utils/format';

export default function FlatDetails({ flats }) {
  const { id } = useParams();
  const flat = flats.find((item) => item.id === id);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!flat) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-2xl font-bold text-stone-900">
          Listing not found
        </h1>
        <p className="mt-2 text-sm text-stone-500">
          This flat may have been rented out or removed from your local session.
        </p>
        <Link
          to="/browse"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-teal-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Browse Flats
        </Link>
      </div>
    );
  }

  const images =
    flat.images && flat.images.length > 0 ? flat.images : [DEFAULT_FALLBACK_IMAGE];
  const currentImage = images[activeIndex] || images[0];
  const tenantList = Array.isArray(flat.tenantTypes)
    ? flat.tenantTypes
    : [flat.tenantTypes];

  const similarFlats = flats
    .filter((f) => f.id !== flat.id && (f.bhk === flat.bhk || f.block === flat.block))
    .slice(0, 3);

  const specs = [
    { label: 'Block & Tower', value: `Block ${flat.block}` },
    { label: 'Configuration', value: flat.bhk },
    {
      label: 'Floor',
      value: `${getOrdinal(flat.floor)} of ${flat.totalFloors || 14} floors`,
      icon: Layers,
    },
    {
      label: 'Carpet Area',
      value: flat.areaSqft ? `${flat.areaSqft} sq.ft` : 'Not specified',
      icon: Maximize2,
    },
    { label: 'Furnishing', value: flat.furnishing, icon: Sofa },
    { label: 'Facing', value: flat.facing || 'East', icon: Compass },
    {
      label: 'Preferred Tenants',
      value: tenantList.join(', '),
      icon: Users,
    },
    {
      label: 'Available From',
      value: formatDate(flat.availableFrom),
      icon: Calendar,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Back button */}
      <Link
        to="/browse"
        className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-50"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to all listings
      </Link>

      {/* Main layout */}
      <div className="mt-5 grid gap-8 lg:grid-cols-12">
        {/* Left column: gallery + details */}
        <div className="lg:col-span-8">
          {/* Gallery */}
          <div className="overflow-hidden rounded-3xl border border-stone-200 bg-stone-100">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={currentImage}
                alt={`${flat.title} photo ${activeIndex + 1}`}
                onError={(e) => {
                  e.currentTarget.src = DEFAULT_FALLBACK_IMAGE;
                }}
                className="h-full w-full object-cover"
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
                    }
                    className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-stone-800 shadow-sm backdrop-blur-sm transition hover:bg-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
                    }
                    className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-stone-800 shadow-sm backdrop-blur-sm transition hover:bg-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <span className="absolute right-3 bottom-3 rounded-full bg-stone-900/70 px-2.5 py-1 text-xs font-medium text-white tabular-nums backdrop-blur-sm">
                    {activeIndex + 1} / {images.length}
                  </span>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto bg-white p-3">
                {images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                      idx === activeIndex
                        ? 'border-teal-700 ring-2 ring-teal-700/20'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      onError={(e) => {
                        e.currentTarget.src = DEFAULT_FALLBACK_IMAGE;
                      }}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title & Badges */}
          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-2">
              {flat.verifiedOwner !== false && (
                <OwnerBadge variant="prominent" label="Direct Owner · Zero Brokerage" />
              )}
              <span className="inline-flex items-center rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
                Block {flat.block} · {flat.bhk}
              </span>
              {flat.isNew && (
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                  Just Posted
                </span>
              )}
            </div>

            <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
              {flat.title}
            </h1>

            <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-stone-500">
              <MapPin className="h-4 w-4 text-teal-700" />
              Block {flat.block}, Shapoorji Pallonji Sukhobrishti, Action Area III, Newtown,
              Kolkata
            </p>
          </div>

          {/* Breakdown Card */}
          <section className="mt-6 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-stone-900">
              Property breakdown
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-stone-100 bg-[#FAFAF8] p-3"
                >
                  <p className="text-[11px] font-medium text-stone-500">{spec.label}</p>
                  <p className="mt-1 text-sm font-semibold text-stone-900">{spec.value}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Description */}
          <section className="mt-5 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-stone-900">
              About this flat
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-[15px]">
              {flat.description}
            </p>
          </section>

          {/* Amenities */}
          {flat.amenities && flat.amenities.length > 0 && (
            <section className="mt-5 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
              <h2 className="font-display text-base font-bold text-stone-900">
                Highlights &amp; amenities
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {flat.amenities.map((amenity) => (
                  <span
                    key={amenity}
                    className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-700"
                  >
                    <Check className="h-3.5 w-3.5 text-teal-700" />
                    {amenity}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right column: sticky pricing & owner contact card */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-4">
            <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-[0_14px_34px_-16px_rgba(17,94,89,0.18)] sm:p-6">
              <div>
                <p className="text-xs font-medium text-stone-500">Monthly Rent</p>
                <p className="mt-0.5 font-display text-3xl font-extrabold tracking-tight text-stone-900 tabular-nums">
                  {formatINR(flat.rent)}
                  <span className="text-sm font-medium text-stone-500"> / mo</span>
                </p>
              </div>

              <div className="mt-4 divide-y divide-stone-100 rounded-2xl border border-stone-100 bg-[#FAFAF8] px-4 py-1 text-sm">
                <div className="flex items-center justify-between py-2.5">
                  <span className="text-stone-500">Security Deposit</span>
                  <span className="font-semibold text-stone-900 tabular-nums">
                    {formatINR(flat.deposit)}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <span className="text-stone-500">Maintenance / mo</span>
                  <span className="font-semibold text-stone-900 tabular-nums">
                    {formatINR(flat.maintenance || 0)}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <span className="text-stone-500">Total Monthly</span>
                  <span className="font-bold text-teal-800 tabular-nums">
                    {formatINR(Number(flat.rent) + Number(flat.maintenance || 0))}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <span className="text-stone-500">Available From</span>
                  <span className="font-semibold text-stone-900">
                    {formatDate(flat.availableFrom)}
                  </span>
                </div>
              </div>

              {/* Owner Info */}
              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-stone-100 p-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-800 font-display text-base font-bold text-white">
                  {(flat.ownerName || 'O').charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-stone-900">
                    {flat.ownerName || 'Flat Owner'}
                  </p>
                  <p className="text-xs text-stone-500 tabular-nums">
                    {formatPhoneDisplay(flat.ownerPhone)}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppUrl(flat)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Owner
                </a>

                <a
                  href={buildCallUrl(flat.ownerPhone)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm font-semibold text-stone-800 transition-colors hover:border-teal-700 hover:bg-teal-50 hover:text-teal-900"
                >
                  <Phone className="h-4 w-4" />
                  Call Owner
                </a>
              </div>

              <p className="mt-3 text-center text-[11px] leading-relaxed text-stone-400">
                Posted {formatDate(flat.postedAt)} · Always inspect the flat in person before
                paying any token amount.
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* Similar Flats */}
      {similarFlats.length > 0 && (
        <section className="mt-14 border-t border-stone-200 pt-10">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-stone-900">
              Similar flats in Sukhobrishti
            </h2>
            <Link
              to="/browse"
              className="text-sm font-semibold text-teal-800 hover:text-teal-900"
            >
              See all
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {similarFlats.map((item) => (
              <FlatCard key={item.id} flat={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
