import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Check,
  ImagePlus,
  Link2,
  PlusCircle,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import FlatCard from '../components/FlatCard';
import {
  AMENITY_OPTIONS,
  BHK_OPTIONS,
  BLOCKS,
  DEFAULT_FALLBACK_IMAGE,
  FURNISHING_OPTIONS,
  TENANT_OPTIONS,
} from '../utils/format';

const SAMPLE_PHOTOS = [
  { label: 'Modern Living', url: '/images/living-modern.jpg' },
  { label: 'Minimal Dining', url: '/images/living-minimal.jpg' },
  { label: 'Cozy Bedroom', url: '/images/bedroom-cozy.jpg' },
  { label: 'Spacious 3BHK', url: '/images/living-spacious.jpg' },
  { label: 'Unfurnished Room', url: '/images/unfurnished-bright.jpg' },
];

const inputClass =
  'w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15';

const labelClass = 'mb-1.5 block text-xs font-semibold text-stone-700';

export default function PostFlat({ onAddFlat }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    block: 'A',
    bhk: '2BHK',
    rent: '',
    deposit: '',
    maintenance: '1800',
    floor: '5',
    totalFloors: '14',
    areaSqft: '',
    facing: 'East',
    furnishing: 'Semi-furnished',
    tenantTypes: ['Family', 'Bachelor/IT'],
    availableFrom: new Date().toISOString().split('T')[0],
    title: '',
    description: '',
    ownerName: '',
    ownerPhone: '',
    amenities: ['Balcony', 'Lift', '24x7 Security'],
  });

  const [images, setImages] = useState([]);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [errors, setErrors] = useState({});

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const toggleTenantType = (type) => {
    setForm((prev) => {
      const exists = prev.tenantTypes.includes(type);
      const next = exists
        ? prev.tenantTypes.filter((t) => t !== type)
        : [...prev.tenantTypes, type];
      return { ...prev, tenantTypes: next };
    });
    if (errors.tenantTypes) {
      setErrors((prev) => ({ ...prev, tenantTypes: undefined }));
    }
  };

  const toggleAmenity = (amenity) => {
    setForm((prev) => {
      const exists = prev.amenities.includes(amenity);
      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter((a) => a !== amenity)
          : [...prev.amenities, amenity],
      };
    });
  };

  const handleAddImageUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    if (!/^https?:\/\/|^\/|^data:image\//i.test(trimmed)) {
      setErrors((prev) => ({
        ...prev,
        images: 'Please enter a valid image URL starting with https:// or http://',
      }));
      return;
    }
    setImages((prev) => [...prev, trimmed].slice(0, 4));
    setImageUrlInput('');
    setErrors((prev) => ({ ...prev, images: undefined }));
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    files.slice(0, 4 - images.length).forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setImages((prev) => [...prev, reader.result].slice(0, 4));
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
    setErrors((prev) => ({ ...prev, images: undefined }));
  };

  const toggleSamplePhoto = (url) => {
    setImages((prev) =>
      prev.includes(url) ? prev.filter((item) => item !== url) : [...prev, url].slice(0, 4)
    );
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.rent || Number(form.rent) < 1000) {
      nextErrors.rent = 'Enter a realistic monthly rent (at least ₹1,000).';
    }
    if (!form.deposit || Number(form.deposit) < 0) {
      nextErrors.deposit = 'Enter the security deposit amount.';
    }
    if (form.tenantTypes.length === 0) {
      nextErrors.tenantTypes = 'Select at least one preferred tenant type.';
    }
    if (!form.description.trim() || form.description.trim().length < 20) {
      nextErrors.description = 'Add a brief description (at least 20 characters).';
    }
    if (!form.ownerName.trim()) {
      nextErrors.ownerName = 'Enter owner name.';
    }
    const phoneDigits = form.ownerPhone.replace(/\D/g, '');
    if (phoneDigits.length !== 10) {
      nextErrors.ownerPhone = 'Enter a valid 10-digit Indian mobile number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const autoTitle =
      form.title.trim() ||
      `${form.furnishing} ${form.bhk} in Block ${form.block}`;

    const newFlat = {
      id: `sk-${form.block.toLowerCase()}-${Date.now()}`,
      title: autoTitle,
      block: form.block,
      bhk: form.bhk,
      rent: Number(form.rent),
      deposit: Number(form.deposit),
      maintenance: Number(form.maintenance) || 0,
      floor: Number(form.floor) || 1,
      totalFloors: Number(form.totalFloors) || 14,
      areaSqft: Number(form.areaSqft) || 0,
      facing: form.facing,
      furnishing: form.furnishing,
      tenantTypes: form.tenantTypes,
      availableFrom: form.availableFrom,
      postedAt: new Date().toISOString().split('T')[0],
      ownerName: form.ownerName.trim(),
      ownerPhone: form.ownerPhone.replace(/\D/g, '').slice(-10),
      verifiedOwner: true,
      isNew: true,
      amenities: form.amenities,
      description: form.description.trim(),
      images: images.length > 0 ? images : [DEFAULT_FALLBACK_IMAGE],
    };

    onAddFlat(newFlat);
    navigate(`/browse?posted=${encodeURIComponent(newFlat.id)}`);
  };

  const previewFlat = {
    id: 'preview',
    title:
      form.title.trim() ||
      `${form.furnishing} ${form.bhk} in Block ${form.block}`,
    block: form.block,
    bhk: form.bhk,
    rent: Number(form.rent) || 15000,
    maintenance: Number(form.maintenance) || 0,
    floor: Number(form.floor) || 5,
    areaSqft: Number(form.areaSqft) || 720,
    furnishing: form.furnishing,
    tenantTypes: form.tenantTypes.length ? form.tenantTypes : ['Family'],
    verifiedOwner: true,
    isNew: true,
    images: images.length > 0 ? images : [DEFAULT_FALLBACK_IMAGE],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          <ShieldCheck className="h-3.5 w-3.5" />
          Direct Owner Listing · Free
        </span>
        <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
          List your flat in Sukhobrishti
        </h1>
        <p className="mt-1.5 text-sm text-stone-500">
          Fill in the key details below. Your flat will appear instantly on the Browse page for
          this browser session.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7 lg:col-span-8"
        >
          {/* Section 1: Flat Basics */}
          <div>
            <h2 className="font-display text-base font-bold text-stone-900">
              1. Flat basics
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="block" className={labelClass}>
                  Block (A–M) *
                </label>
                <select
                  id="block"
                  value={form.block}
                  onChange={(e) => updateField('block', e.target.value)}
                  className={inputClass}
                >
                  {BLOCKS.map((b) => (
                    <option key={b} value={b}>
                      Block {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="bhk" className={labelClass}>
                  Configuration *
                </label>
                <select
                  id="bhk"
                  value={form.bhk}
                  onChange={(e) => updateField('bhk', e.target.value)}
                  className={inputClass}
                >
                  {BHK_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="furnishing" className={labelClass}>
                  Furnishing *
                </label>
                <select
                  id="furnishing"
                  value={form.furnishing}
                  onChange={(e) => updateField('furnishing', e.target.value)}
                  className={inputClass}
                >
                  {FURNISHING_OPTIONS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="floor" className={labelClass}>
                  Floor Number
                </label>
                <input
                  id="floor"
                  type="number"
                  min="0"
                  max="30"
                  value={form.floor}
                  onChange={(e) => updateField('floor', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="areaSqft" className={labelClass}>
                  Carpet Area (sq.ft)
                </label>
                <input
                  id="areaSqft"
                  type="number"
                  min="200"
                  placeholder="e.g., 735"
                  value={form.areaSqft}
                  onChange={(e) => updateField('areaSqft', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="facing" className={labelClass}>
                  Facing
                </label>
                <select
                  id="facing"
                  value={form.facing}
                  onChange={(e) => updateField('facing', e.target.value)}
                  className={inputClass}
                >
                  {['East', 'North-East', 'South-East', 'North', 'South', 'West', 'South-West'].map(
                    (dir) => (
                      <option key={dir} value={dir}>
                        {dir}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>
          </div>

          <hr className="border-stone-100" />

          {/* Section 2: Pricing & Availability */}
          <div>
            <h2 className="font-display text-base font-bold text-stone-900">
              2. Rent &amp; terms
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label htmlFor="rent" className={labelClass}>
                  Monthly Rent (₹) *
                </label>
                <input
                  id="rent"
                  type="number"
                  placeholder="15500"
                  value={form.rent}
                  onChange={(e) => updateField('rent', e.target.value)}
                  className={`${inputClass} tabular-nums ${
                    errors.rent ? 'border-rose-400 focus:border-rose-500' : ''
                  }`}
                />
                {errors.rent && (
                  <p className="mt-1 text-xs text-rose-600">{errors.rent}</p>
                )}
              </div>

              <div>
                <label htmlFor="deposit" className={labelClass}>
                  Security Deposit (₹) *
                </label>
                <input
                  id="deposit"
                  type="number"
                  placeholder="31000"
                  value={form.deposit}
                  onChange={(e) => updateField('deposit', e.target.value)}
                  className={`${inputClass} tabular-nums ${
                    errors.deposit ? 'border-rose-400 focus:border-rose-500' : ''
                  }`}
                />
                {errors.deposit && (
                  <p className="mt-1 text-xs text-rose-600">{errors.deposit}</p>
                )}
              </div>

              <div>
                <label htmlFor="maintenance" className={labelClass}>
                  Maintenance (₹/mo)
                </label>
                <input
                  id="maintenance"
                  type="number"
                  placeholder="1800"
                  value={form.maintenance}
                  onChange={(e) => updateField('maintenance', e.target.value)}
                  className={`${inputClass} tabular-nums`}
                />
              </div>

              <div>
                <label htmlFor="availableFrom" className={labelClass}>
                  Available From
                </label>
                <input
                  id="availableFrom"
                  type="date"
                  value={form.availableFrom}
                  onChange={(e) => updateField('availableFrom', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-4">
              <span className={labelClass}>Preferred Tenants *</span>
              <div className="flex flex-wrap gap-2">
                {TENANT_OPTIONS.map((type) => {
                  const active = form.tenantTypes.includes(type);
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => toggleTenantType(type)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-teal-800 bg-teal-800 text-white'
                          : 'border-stone-200 bg-white text-stone-700 hover:border-teal-700'
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                      {type}
                    </button>
                  );
                })}
              </div>
              {errors.tenantTypes && (
                <p className="mt-1.5 text-xs text-rose-600">{errors.tenantTypes}</p>
              )}
            </div>
          </div>

          <hr className="border-stone-100" />

          {/* Section 3: Description & Amenities */}
          <div>
            <h2 className="font-display text-base font-bold text-stone-900">
              3. Headline &amp; description
            </h2>
            <div className="mt-4 space-y-4">
              <div>
                <label htmlFor="title" className={labelClass}>
                  Listing Title (optional)
                </label>
                <input
                  id="title"
                  type="text"
                  placeholder="e.g., Breezy East-Facing 2BHK Near Gate 1"
                  value={form.title}
                  onChange={(e) => updateField('title', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="description" className={labelClass}>
                  Description *
                </label>
                <textarea
                  id="description"
                  rows={4}
                  placeholder="Share highlights like sunlight, balcony view, fittings, parking, distance from Gate 1/2 or SP Plaza..."
                  value={form.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  className={`${inputClass} ${
                    errors.description ? 'border-rose-400 focus:border-rose-500' : ''
                  }`}
                />
                {errors.description && (
                  <p className="mt-1 text-xs text-rose-600">{errors.description}</p>
                )}
              </div>

              <div>
                <span className={labelClass}>Amenities (optional)</span>
                <div className="flex flex-wrap gap-2">
                  {AMENITY_OPTIONS.map((item) => {
                    const selected = form.amenities.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleAmenity(item)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                          selected
                            ? 'border-teal-200 bg-teal-50 text-teal-900'
                            : 'border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <hr className="border-stone-100" />

          {/* Section 4: Photos */}
          <div>
            <h2 className="font-display text-base font-bold text-stone-900">
              4. Photos (up to 4)
            </h2>
            <p className="mt-0.5 text-xs text-stone-500">
              Upload photos from your device, paste an image URL, or pick a quick sample.
            </p>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-teal-700/50 bg-teal-50/60 px-4 py-2.5 text-sm font-semibold text-teal-900 transition hover:bg-teal-50">
                <ImagePlus className="h-4 w-4" />
                Upload photo
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              <div className="flex flex-1 gap-2">
                <div className="relative flex-1">
                  <Link2 className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400" />
                  <input
                    type="url"
                    placeholder="Paste image URL (https://...)"
                    value={imageUrlInput}
                    onChange={(e) => setImageUrlInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddImageUrl();
                      }
                    }}
                    className={`${inputClass} pl-9`}
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddImageUrl}
                  className="shrink-0 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs font-semibold text-stone-800 hover:bg-stone-100"
                >
                  Add
                </button>
              </div>
            </div>

            {errors.images && (
              <p className="mt-1.5 text-xs text-rose-600">{errors.images}</p>
            )}

            {/* Quick sample thumbnails */}
            <div className="mt-3">
              <p className="mb-1.5 text-[11px] font-medium text-stone-400">
                Or click a sample interior photo:
              </p>
              <div className="flex flex-wrap gap-2">
                {SAMPLE_PHOTOS.map((sample) => {
                  const chosen = images.includes(sample.url);
                  return (
                    <button
                      key={sample.url}
                      type="button"
                      onClick={() => toggleSamplePhoto(sample.url)}
                      className={`rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                        chosen
                          ? 'border-teal-800 bg-teal-800 text-white'
                          : 'border-stone-200 bg-white text-stone-600 hover:border-teal-700'
                      }`}
                    >
                      {sample.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Uploaded preview thumbnails */}
            {images.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {images.map((src, idx) => (
                  <div
                    key={`${src.slice(0, 24)}-${idx}`}
                    className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-stone-200 bg-stone-100"
                  >
                    <img
                      src={src}
                      alt={`Upload preview ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      aria-label="Remove photo"
                      onClick={() => setImages((prev) => prev.filter((_, i) => i !== idx))}
                      className="absolute top-1.5 right-1.5 rounded-full bg-stone-900/75 p-1.5 text-white transition hover:bg-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                    {idx === 0 && (
                      <span className="absolute bottom-1.5 left-1.5 rounded bg-stone-900/70 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                        Cover
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <hr className="border-stone-100" />

          {/* Section 5: Owner Contact */}
          <div>
            <h2 className="font-display text-base font-bold text-stone-900">
              5. Owner contact details
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="ownerName" className={labelClass}>
                  Full Name *
                </label>
                <input
                  id="ownerName"
                  type="text"
                  placeholder="e.g., Sayan Bhattacharya"
                  value={form.ownerName}
                  onChange={(e) => updateField('ownerName', e.target.value)}
                  className={`${inputClass} ${
                    errors.ownerName ? 'border-rose-400 focus:border-rose-500' : ''
                  }`}
                />
                {errors.ownerName && (
                  <p className="mt-1 text-xs text-rose-600">{errors.ownerName}</p>
                )}
              </div>

              <div>
                <label htmlFor="ownerPhone" className={labelClass}>
                  WhatsApp / Mobile Number *
                </label>
                <input
                  id="ownerPhone"
                  type="tel"
                  inputMode="numeric"
                  placeholder="10-digit mobile number"
                  value={form.ownerPhone}
                  onChange={(e) => updateField('ownerPhone', e.target.value)}
                  className={`${inputClass} tabular-nums ${
                    errors.ownerPhone ? 'border-rose-400 focus:border-rose-500' : ''
                  }`}
                />
                {errors.ownerPhone && (
                  <p className="mt-1 text-xs text-rose-600">{errors.ownerPhone}</p>
                )}
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-stone-100 pt-5 sm:flex-row sm:items-center">
            <p className="text-xs text-stone-400">
              Listings are stored in your browser&apos;s local state (demo mode).
            </p>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-800 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-900"
            >
              <PlusCircle className="h-4 w-4" />
              Publish Flat Listing
            </button>
          </div>
        </form>

        {/* Live Preview Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24">
            <p className="mb-3 text-xs font-semibold tracking-wider text-stone-500 uppercase">
              Live Card Preview
            </p>
            <div className="pointer-events-none">
              <FlatCard flat={previewFlat} />
            </div>
            <div className="mt-4 rounded-2xl border border-stone-200 bg-white p-4 text-xs leading-relaxed text-stone-500">
              <p className="font-semibold text-stone-800">Tips for faster responses</p>
              <ul className="mt-2 list-disc space-y-1 pl-4">
                <li>Mention distance from Gate 1, Gate 2, or SP Plaza.</li>
                <li>Add bright daylight photos of the living room and balcony.</li>
                <li>Include maintenance charges clearly to avoid back-and-forth.</li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
