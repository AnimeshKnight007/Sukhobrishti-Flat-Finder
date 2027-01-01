import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  MapPin,
  MessageCircle,
  PlusCircle,
  Search,
  ShieldCheck,
} from 'lucide-react';
import FlatCard from '../components/FlatCard';
import { BHK_OPTIONS, BLOCKS } from '../utils/format';

export default function Home({ flats }) {
  const featured = flats.slice(0, 3);
  const lowestRent = flats.length
    ? Math.min(...flats.map((f) => Number(f.rent) || Infinity))
    : 8500;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* Hero Section */}
      <section className="pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
              <MapPin className="h-3.5 w-3.5" />
              Shapoorji Pallonji Sukhobrishti · Newtown, Kolkata
            </span>

            <h1 className="mt-5 font-display text-3xl leading-[1.12] font-extrabold tracking-tight text-stone-900 sm:text-5xl">
              Direct-owner flats inside{' '}
              <span className="text-teal-800">Sukhobrishti</span>, zero brokerage.
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-stone-600 sm:text-[17px]">
              Skip broker calls and outdated posts. Browse verified-style rentals across Blocks A
              to M or list your vacant flat in under two minutes.
            </p>

            {/* Two Primary Cards / Buttons */}
            <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
              <Link
                to="/browse"
                className="group flex flex-col justify-between rounded-2xl bg-teal-800 p-5 text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-900 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                    <Search className="h-5 w-5" />
                  </span>
                  <ArrowRight className="h-5 w-5 text-teal-200 transition-transform group-hover:translate-x-1" />
                </div>
                <div className="mt-5">
                  <p className="font-display text-lg font-bold">Find a Flat</p>
                  <p className="mt-0.5 text-xs text-teal-100 tabular-nums">
                    {flats.length} active listings · From ₹
                    {lowestRent.toLocaleString('en-IN')}/mo
                  </p>
                </div>
              </Link>

              <Link
                to="/post"
                className="group flex flex-col justify-between rounded-2xl border-2 border-stone-200 bg-white p-5 text-stone-900 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-700 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-800">
                    <PlusCircle className="h-5 w-5" />
                  </span>
                  <ArrowRight className="h-5 w-5 text-stone-400 transition-all group-hover:translate-x-1 group-hover:text-teal-800" />
                </div>
                <div className="mt-5">
                  <p className="font-display text-lg font-bold">List Your Flat</p>
                  <p className="mt-0.5 text-xs text-stone-500">
                    Free for owners · Instant listing
                  </p>
                </div>
              </Link>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-stone-200 bg-stone-100 shadow-[0_20px_50px_-20px_rgba(17,94,89,0.2)]">
              <img
                src="/images/hero-complex.jpg"
                alt="Shapoorji Pallonji Sukhobrishti residential complex in Newtown, Kolkata"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 rounded-2xl bg-white/95 p-3.5 shadow-sm backdrop-blur-md">
                <div>
                  <p className="font-display text-sm font-bold text-stone-900">
                    Action Area III, Newtown
                  </p>
                  <p className="text-xs text-stone-500">
                    Near Ecospace, Candor TechSpace &amp; Eco Park
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                  Blocks A–M
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Browse by Block & BHK */}
      <section className="rounded-2xl border border-stone-200/90 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-base font-bold text-stone-900">
              Jump straight to a Block or BHK
            </h2>
            <p className="text-xs text-stone-500">
              Filter listings by your preferred tower inside Sukhobrishti.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {BHK_OPTIONS.map((bhk) => (
              <Link
                key={bhk}
                to={`/browse?bhk=${encodeURIComponent(bhk)}`}
                className="rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-800 hover:text-white"
              >
                {bhk}
              </Link>
            ))}
          </div>
        </div>

        <div className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
          {BLOCKS.map((block) => {
            const count = flats.filter((f) => f.block === block).length;
            return (
              <Link
                key={block}
                to={`/browse?block=${block}`}
                className="flex shrink-0 items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-xs font-semibold text-stone-800 transition-colors hover:border-teal-700 hover:bg-white hover:text-teal-800"
              >
                Block {block}
                <span className="rounded-full bg-stone-200/80 px-1.5 py-0.5 text-[10px] text-stone-600 tabular-nums">
                  {count}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured / Recent Listings */}
      <section className="py-12 sm:py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-stone-900">
              Recently listed flats
            </h2>
            <p className="mt-1 text-sm text-stone-500">
              Fresh direct-owner homes ready to move in or schedule a visit.
            </p>
          </div>
          <Link
            to="/browse"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-teal-800 transition-colors hover:text-teal-900"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((flat) => (
            <FlatCard key={flat.id} flat={flat} />
          ))}
        </div>
      </section>

      {/* Why Sukhobrishti Flat Finder */}
      <section className="grid gap-4 pb-6 sm:grid-cols-3">
        <div className="rounded-2xl border border-stone-200/80 bg-white p-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <h3 className="mt-3.5 font-display text-base font-bold text-stone-900">
            Zero brokerage
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-stone-500">
            Every listing highlights a direct owner contact so you keep your full month&apos;s
            rent.
          </p>
        </div>

        <div className="rounded-2xl border border-stone-200/80 bg-white p-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-800">
            <Building2 className="h-5 w-5" />
          </span>
          <h3 className="mt-3.5 font-display text-base font-bold text-stone-900">
            Built for Blocks A–M
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-stone-500">
            Filter specifically by tower, furnishing, rent range, and bachelor/IT, student, or
            family preference.
          </p>
        </div>

        <div className="rounded-2xl border border-stone-200/80 bg-white p-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
            <MessageCircle className="h-5 w-5" />
          </span>
          <h3 className="mt-3.5 font-display text-base font-bold text-stone-900">
            Instant WhatsApp &amp; Call
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-stone-500">
            Reach flat owners directly with one tap and a pre-filled message referencing the
            exact flat.
          </p>
        </div>
      </section>
    </div>
  );
}
